'use client';

import {
  AppBackupSchema,
  applyBackupPayloadToLocal,
  exportAppBackup,
} from '@/lib/backup';
import { setServerTtsAvailable } from '@/lib/audio';

export interface CloudSyncConfig {
  enabled: boolean;
  syncKey: string;
  serverUrl: string;
  lastSyncedAt: number | null;
  lastError: string | null;
}

export interface ServerCapabilities {
  available: boolean;
  tts: boolean;
  webPush: boolean;
  stt: boolean;
  aiEvaluate: boolean;
  vapidPublicKey: string | null;
}

let cachedCapabilities: ServerCapabilities | null = null;
let cachedCapabilitiesBase: string | null = null;

export type CloudSyncStatus =
  | 'disabled'
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'offline'
  | 'error';

export interface CloudSyncStateSnapshot {
  status: CloudSyncStatus;
  lastSyncedAt: number | null;
  lastError: string | null;
  hasPendingChanges: boolean;
}

let syncInFlight = false;
let debounceTimer: number | null = null;
let hasPendingChanges = false;
let pendingOnAfterSync: (() => Promise<void> | void) | null = null;
const statusListeners = new Set<(snap: CloudSyncStateSnapshot) => void>();

export function getCachedServerCapabilities(): ServerCapabilities | null {
  if (cachedCapabilities === null) return null;
  if (cachedCapabilitiesBase !== resolveApiBase()) {
    return null;
  }
  return cachedCapabilities;
}

export function resetCachedServerCapabilities(): void {
  cachedCapabilities = null;
  cachedCapabilitiesBase = null;
  setServerTtsAvailable(false, '');
}

const CLOUD_SYNC_STORAGE_KEY = 'polish_cloud_sync_v1';

export function getDefaultCloudSyncConfig(): CloudSyncConfig {
  return {
    enabled: false,
    syncKey: '',
    serverUrl: '',
    lastSyncedAt: null,
    lastError: null,
  };
}

export function loadCloudSyncConfig(): CloudSyncConfig {
  if (typeof window === 'undefined') return getDefaultCloudSyncConfig();
  try {
    const raw = localStorage.getItem(CLOUD_SYNC_STORAGE_KEY);
    if (!raw) return getDefaultCloudSyncConfig();
    const parsed = JSON.parse(raw) as Partial<CloudSyncConfig>;
    return {
      enabled: Boolean(parsed.enabled),
      syncKey: typeof parsed.syncKey === 'string' ? parsed.syncKey : '',
      serverUrl: typeof parsed.serverUrl === 'string' ? parsed.serverUrl : '',
      lastSyncedAt:
        typeof parsed.lastSyncedAt === 'number' ? parsed.lastSyncedAt : null,
      lastError:
        typeof parsed.lastError === 'string' ? parsed.lastError : null,
    };
  } catch {
    return getDefaultCloudSyncConfig();
  }
}

export function saveCloudSyncConfig(config: CloudSyncConfig): void {
  if (typeof window === 'undefined') return;
  if (
    cachedCapabilitiesBase !== null &&
    cachedCapabilitiesBase !== resolveApiBase(config.serverUrl)
  ) {
    resetCachedServerCapabilities();
  }
  try {
    localStorage.setItem(CLOUD_SYNC_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
  notifySyncStatusListeners();
}

export function getCloudSyncSnapshot(): CloudSyncStateSnapshot {
  const cfg = loadCloudSyncConfig();
  if (!cfg.enabled || cfg.syncKey.trim().length < 8) {
    return {
      status: 'disabled',
      lastSyncedAt: cfg.lastSyncedAt,
      lastError: null,
      hasPendingChanges: false,
    };
  }
  const isOffline =
    typeof navigator !== 'undefined' && navigator.onLine === false;
  let status: CloudSyncStatus = 'idle';
  if (syncInFlight) {
    status = 'syncing';
  } else if (isOffline) {
    status = 'offline';
  } else if (cfg.lastError) {
    status = 'error';
  } else if (cfg.lastSyncedAt) {
    status = 'synced';
  }
  return {
    status,
    lastSyncedAt: cfg.lastSyncedAt,
    lastError: cfg.lastError,
    hasPendingChanges,
  };
}

function notifySyncStatusListeners(): void {
  if (statusListeners.size === 0) return;
  const snap = getCloudSyncSnapshot();
  for (const listener of statusListeners) {
    listener(snap);
  }
}

export function subscribeCloudSyncStatus(
  listener: (snap: CloudSyncStateSnapshot) => void
): () => void {
  statusListeners.add(listener);
  return () => {
    statusListeners.delete(listener);
  };
}

export function resolveApiBase(serverUrl?: string): string {
  const custom = (serverUrl ?? loadCloudSyncConfig().serverUrl).trim();
  if (custom) {
    return custom.replace(/\/+$/, '');
  }
  return process.env.NEXT_PUBLIC_BASE_PATH || '';
}

const SYNC_KEY_ALPHABET = '0123456789abcdefghjkmnpqrstvwxyz';

export function generateSyncKey(): string {
  const bytes = new Uint8Array(15); // 120 bits of entropy -> 24 Base32 chars
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let chars = '';
  for (let i = 0; i < bytes.length; i += 5) {
    const b0 = bytes[i];
    const b1 = bytes[i + 1];
    const b2 = bytes[i + 2];
    const b3 = bytes[i + 3];
    const b4 = bytes[i + 4];
    chars +=
      SYNC_KEY_ALPHABET[b0 >> 3] +
      SYNC_KEY_ALPHABET[((b0 & 0x07) << 2) | (b1 >> 6)] +
      SYNC_KEY_ALPHABET[(b1 >> 1) & 0x1f] +
      SYNC_KEY_ALPHABET[((b1 & 0x01) << 4) | (b2 >> 4)] +
      SYNC_KEY_ALPHABET[((b2 & 0x0f) << 1) | (b3 >> 7)] +
      SYNC_KEY_ALPHABET[(b3 >> 2) & 0x1f] +
      SYNC_KEY_ALPHABET[((b3 & 0x03) << 3) | (b4 >> 5)] +
      SYNC_KEY_ALPHABET[b4 & 0x1f];
  }
  return `pl-${chars.slice(0, 6)}-${chars.slice(6, 12)}-${chars.slice(12, 18)}-${chars.slice(18, 24)}`;
}

export async function probeServerCapabilities(
  serverUrl?: string
): Promise<ServerCapabilities> {
  const emptyCaps: ServerCapabilities = {
    available: false,
    tts: false,
    webPush: false,
    stt: false,
    aiEvaluate: false,
    vapidPublicKey: null,
  };

  if (typeof window === 'undefined') {
    return emptyCaps;
  }

  const effectiveUrl = serverUrl ?? loadCloudSyncConfig().serverUrl;
  const apiBase = resolveApiBase(effectiveUrl);
  const isActiveBase = serverUrl === undefined || apiBase === resolveApiBase();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(`${apiBase}/api/health`, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) {
      if (isActiveBase) {
        setServerTtsAvailable(false, apiBase);
        cachedCapabilities = emptyCaps;
        cachedCapabilitiesBase = apiBase;
      }
      return emptyCaps;
    }
    const data = (await res.json()) as {
      ok?: boolean;
      tts?: boolean;
      webPush?: boolean;
      stt?: boolean;
      aiEvaluate?: boolean;
      vapidPublicKey?: string | null;
    };
    const caps: ServerCapabilities = {
      available: Boolean(data.ok),
      tts: Boolean(data.tts),
      webPush: Boolean(data.webPush),
      stt: Boolean(data.stt),
      aiEvaluate: Boolean(data.aiEvaluate),
      vapidPublicKey:
        typeof data.vapidPublicKey === 'string' ? data.vapidPublicKey : null,
    };
    if (isActiveBase) {
      setServerTtsAvailable(caps.tts, apiBase);
      cachedCapabilities = caps;
      cachedCapabilitiesBase = apiBase;
    }
    return caps;
  } catch {
    if (isActiveBase) {
      setServerTtsAvailable(false, apiBase);
      cachedCapabilities = emptyCaps;
      cachedCapabilitiesBase = apiBase;
    }
    return emptyCaps;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function syncNowWithServer(
  overrideConfig?: Partial<CloudSyncConfig>
): Promise<{ ok: boolean; syncedAt?: number; error?: string }> {
  if (typeof window === 'undefined') {
    return { ok: false, error: 'Недоступно вне браузера' };
  }

  const current = loadCloudSyncConfig();
  const effective: CloudSyncConfig = overrideConfig
    ? { ...current, ...overrideConfig }
    : current;

  if (overrideConfig) {
    saveCloudSyncConfig(effective);
  }

  const syncKey = effective.syncKey.trim();
  if (syncKey.length < 8) {
    const error = 'Код синхронизации должен содержать минимум 8 символов.';
    saveCloudSyncConfig({ ...effective, lastError: error });
    return { ok: false, error };
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    notifySyncStatusListeners();
    return {
      ok: false,
      error: 'Нет подключения к сети. Синхронизация выполнится автоматически позже.',
    };
  }

  if (syncInFlight) {
    return { ok: false, error: 'Синхронизация уже выполняется...' };
  }

  syncInFlight = true;
  notifySyncStatusListeners();
  try {
    const apiBase = resolveApiBase(effective.serverUrl);
    const localPayload = await exportAppBackup();

    const res = await fetch(`${apiBase}/api/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${syncKey}`,
      },
      body: JSON.stringify({ payload: localPayload }),
    });

    if (!res.ok) {
      let msg = `Ошибка сервера (${res.status})`;
      try {
        const errBody = (await res.json()) as { error?: string };
        if (errBody?.error) msg = errBody.error;
      } catch {
        // Ignore JSON parse errors
      }
      saveCloudSyncConfig({ ...effective, lastError: msg });
      return { ok: false, error: msg };
    }

    const data = (await res.json()) as { merged?: unknown };
    const parsed = AppBackupSchema.safeParse(data.merged);
    if (!parsed.success) {
      const msg = 'Сервер вернул некорректный формат данных.';
      saveCloudSyncConfig({ ...effective, lastError: msg });
      return { ok: false, error: msg };
    }

    await applyBackupPayloadToLocal(parsed.data);
    const syncedAt = Date.now();
    hasPendingChanges = false;
    saveCloudSyncConfig({
      ...effective,
      lastSyncedAt: syncedAt,
      lastError: null,
    });
    return { ok: true, syncedAt };
  } catch (err) {
    const msg =
      err instanceof Error
        ? `Не удалось связаться с сервером: ${err.message}`
        : 'Не удалось связаться с сервером синхронизации.';
    saveCloudSyncConfig({ ...effective, lastError: msg });
    return { ok: false, error: msg };
  } finally {
    syncInFlight = false;
    notifySyncStatusListeners();
  }
}

export function scheduleDebouncedCloudSync(
  onAfterSync?: () => Promise<void> | void
): void {
  if (typeof window === 'undefined') return;
  const config = loadCloudSyncConfig();
  if (!config.enabled || config.syncKey.trim().length < 8) return;

  hasPendingChanges = true;
  pendingOnAfterSync = onAfterSync ?? null;
  notifySyncStatusListeners();

  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
  }
  debounceTimer = window.setTimeout(async () => {
    debounceTimer = null;
    const res = await syncNowWithServer();
    if (res.ok && onAfterSync) {
      await onAfterSync();
    }
  }, 2500);
}

export async function flushPendingCloudSync(): Promise<void> {
  if (typeof window === 'undefined') return;
  if (debounceTimer === null) return;
  window.clearTimeout(debounceTimer);
  debounceTimer = null;
  const afterSync = pendingOnAfterSync;
  const res = await syncNowWithServer();
  if (res.ok && afterSync) {
    await afterSync();
  }
}

export function registerCloudSyncLifecycleHooks(
  onAfterSync?: () => Promise<void> | void
): () => void {
  if (typeof window === 'undefined') return () => {};

  const onVisibilityChange = () => {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
      void flushPendingCloudSync();
    }
  };
  const onPageHide = () => {
    void flushPendingCloudSync();
  };
  const onOffline = () => {
    notifySyncStatusListeners();
  };
  const onOnline = () => {
    notifySyncStatusListeners();
    const cfg = loadCloudSyncConfig();
    if (!cfg.enabled || cfg.syncKey.trim().length < 8) return;
    if (debounceTimer !== null) {
      void flushPendingCloudSync();
      return;
    }
    if (hasPendingChanges || Boolean(cfg.lastError)) {
      void syncNowWithServer().then((res) => {
        if (res.ok) {
          const cb = onAfterSync ?? pendingOnAfterSync;
          if (cb) return cb();
        }
      });
    }
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibilityChange);
  }
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('offline', onOffline);
  window.addEventListener('online', onOnline);

  return () => {
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    }
    window.removeEventListener('pagehide', onPageHide);
    window.removeEventListener('offline', onOffline);
    window.removeEventListener('online', onOnline);
  };
}
