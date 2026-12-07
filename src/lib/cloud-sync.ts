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

export function getCachedServerCapabilities(): ServerCapabilities | null {
  return cachedCapabilities;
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
  try {
    localStorage.setItem(CLOUD_SYNC_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function resolveApiBase(serverUrl?: string): string {
  const custom = (serverUrl ?? loadCloudSyncConfig().serverUrl).trim();
  if (custom) {
    return custom.replace(/\/+$/, '');
  }
  return process.env.NEXT_PUBLIC_BASE_PATH || '';
}

export function generateSyncKey(): string {
  const bytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `pl-${hex.slice(0, 4)}-${hex.slice(4, 8)}-${hex.slice(8, 12)}`;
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
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(`${apiBase}/api/health`, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) {
      if (!effectiveUrl.trim()) {
        setServerTtsAvailable(false);
        cachedCapabilities = emptyCaps;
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
    if (!effectiveUrl.trim()) {
      setServerTtsAvailable(caps.tts);
      cachedCapabilities = caps;
    }
    return caps;
  } catch {
    if (!effectiveUrl.trim()) {
      setServerTtsAvailable(false);
      cachedCapabilities = emptyCaps;
    }
    return emptyCaps;
  } finally {
    window.clearTimeout(timer);
  }
}

let syncInFlight = false;
let debounceTimer: number | null = null;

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

  if (syncInFlight) {
    return { ok: false, error: 'Синхронизация уже выполняется...' };
  }

  syncInFlight = true;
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
  }
}

export function scheduleDebouncedCloudSync(
  onAfterSync?: () => Promise<void> | void
): void {
  if (typeof window === 'undefined') return;
  const config = loadCloudSyncConfig();
  if (!config.enabled || config.syncKey.trim().length < 8) return;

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
