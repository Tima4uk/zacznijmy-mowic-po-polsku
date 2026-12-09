import 'fake-indexeddb/auto';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { origWindow, origLocalStorage, origNavigator, origFetch, installBrowserMocks } =
  vi.hoisted(() => {
    const oWin = (globalThis as { window?: unknown }).window;
    const oLs = (globalThis as { localStorage?: unknown }).localStorage;
    const oNav = globalThis.navigator;
    const oFetch = globalThis.fetch;

    const install = () => {
      const store = new Map<string, string>();
      const mockStorage: Storage = {
        get length() {
          return store.size;
        },
        clear() {
          store.clear();
        },
        getItem(key: string) {
          return store.get(key) ?? null;
        },
        key(index: number) {
          return Array.from(store.keys())[index] ?? null;
        },
        removeItem(key: string) {
          store.delete(key);
        },
        setItem(key: string, value: string) {
          store.set(key, value);
        },
      };

      Object.defineProperty(globalThis, 'window', {
        value: globalThis,
        configurable: true,
        writable: true,
      });
      Object.defineProperty(globalThis, 'localStorage', {
        value: mockStorage,
        configurable: true,
        writable: true,
      });
      return store;
    };

    install();
    return {
      origWindow: oWin,
      origLocalStorage: oLs,
      origNavigator: oNav,
      origFetch: oFetch,
      installBrowserMocks: install,
    };
  });

import {
  flushPendingCloudSync,
  generateSyncKey,
  getCachedServerCapabilities,
  getCloudSyncSnapshot,
  probeServerCapabilities,
  resetCachedServerCapabilities,
  saveCloudSyncConfig,
  scheduleDebouncedCloudSync,
  subscribeCloudSyncStatus,
} from '../cloud-sync';
import { isServerTtsAvailable, resolveServerTtsUrl } from '../audio';

describe('cloud-sync client & server TTS resolution', () => {
  beforeEach(() => {
    installBrowserMocks();
    resetCachedServerCapabilities();
    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: true },
      configurable: true,
      writable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    globalThis.fetch = origFetch;
  });

  afterAll(() => {
    Object.defineProperty(globalThis, 'navigator', {
      value: origNavigator,
      configurable: true,
      writable: true,
    });
    if (origWindow !== undefined) {
      Object.defineProperty(globalThis, 'window', {
        value: origWindow,
        configurable: true,
        writable: true,
      });
    } else {
      delete (globalThis as { window?: unknown }).window;
    }
    if (origLocalStorage !== undefined) {
      Object.defineProperty(globalThis, 'localStorage', {
        value: origLocalStorage,
        configurable: true,
        writable: true,
      });
    } else {
      delete (globalThis as { localStorage?: unknown }).localStorage;
    }
  });

  it('generates unique 120-bit Crockford Base32 sync keys without ambiguous letters', () => {
    const k1 = generateSyncKey();
    const k2 = generateSyncKey();
    expect(k1).toMatch(/^pl-[0-9a-z]{6}-[0-9a-z]{6}-[0-9a-z]{6}-[0-9a-z]{6}$/);
    expect(k1.slice(3)).not.toMatch(/[ilou]/);
    expect(k1).not.toBe(k2);
  });

  it('caches capabilities and resolves full server TTS URL when custom serverUrl is set', async () => {
    saveCloudSyncConfig({
      enabled: true,
      syncKey: 'pl-123456-abcdef-ghjkmn-pqrstv',
      serverUrl: 'https://polski.example.org/',
      lastSyncedAt: null,
      lastError: null,
    });

    const mockFetch = vi.fn(async (url: string | URL | Request) => {
      expect(String(url)).toBe('https://polski.example.org/api/health');
      return new Response(
        JSON.stringify({
          ok: true,
          tts: true,
          webPush: true,
          stt: true,
          aiEvaluate: true,
          vapidPublicKey: 'vapid-test',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });
    globalThis.fetch = mockFetch as typeof fetch;

    const caps = await probeServerCapabilities();
    expect(caps.available).toBe(true);
    expect(caps.tts).toBe(true);
    expect(caps.aiEvaluate).toBe(true);
    expect(getCachedServerCapabilities()).toEqual(caps);
    expect(isServerTtsAvailable()).toBe(true);
    expect(resolveServerTtsUrl('cześć', 'male')).toBe(
      'https://polski.example.org/api/tts?text=cze%C5%9B%C4%87&voice=male'
    );

    // Changing serverUrl invalidates cached capabilities
    saveCloudSyncConfig({
      enabled: true,
      syncKey: 'pl-123456-abcdef-ghjkmn-pqrstv',
      serverUrl: 'https://other.example.org',
      lastSyncedAt: null,
      lastError: null,
    });
    expect(getCachedServerCapabilities()).toBeNull();
    expect(isServerTtsAvailable()).toBe(false);
  });

  it('emits reactive status transitions and flushes pending debounced sync immediately', async () => {
    const syncKey = 'pl-123456-abcdef-ghjkmn-pqrstv';
    saveCloudSyncConfig({
      enabled: true,
      syncKey,
      serverUrl: 'https://polski.example.org',
      lastSyncedAt: null,
      lastError: null,
    });

    const { db } = await import('../db');
    await db!.open();
    await db!.profiles.put({
      id: 'prof-1',
      name: 'Тимур',
      avatar: '🦉',
      color: 'indigo',
      createdAt: 1000,
      streakDays: 1,
      lastActiveDate: '2026-12-01',
      totalExercisesSolved: 1,
      correctFirstTryCount: 1,
    });

    const { exportAppBackup } = await import('../backup');
    const snapshot = await exportAppBackup();

    globalThis.fetch = vi.fn(async (url: string | URL | Request) => {
      expect(String(url)).toBe('https://polski.example.org/api/sync');
      return new Response(JSON.stringify({ merged: snapshot, serverTime: 12345 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }) as typeof fetch;

    const statuses: string[] = [];
    const unsub = subscribeCloudSyncStatus((snap) => {
      statuses.push(snap.status);
    });

    const afterSync = vi.fn();
    scheduleDebouncedCloudSync(afterSync);
    expect(getCloudSyncSnapshot().hasPendingChanges).toBe(true);

    await flushPendingCloudSync();
    unsub();

    expect(afterSync).toHaveBeenCalledTimes(1);
    expect(statuses).toContain('syncing');
    expect(statuses[statuses.length - 1]).toBe('synced');
    expect(getCloudSyncSnapshot().status).toBe('synced');
    expect(getCloudSyncSnapshot().hasPendingChanges).toBe(false);
  });
});
