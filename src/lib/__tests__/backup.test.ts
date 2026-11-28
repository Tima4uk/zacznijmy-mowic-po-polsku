import 'fake-indexeddb/auto';
import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { getDefaultNotificationSettings, saveNotificationSettings, loadNotificationSettings } from '../notifications';

function installMemoryLocalStorage() {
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
}

async function clearBackupTables() {
  const { db } = await import('../db');
  await db!.open();
  await db!.transaction(
    'rw',
    [
      'profiles',
      'completedItems',
      'srsCards',
      'interferenceLogs',
      'customWords',
      'exerciseStats',
    ],
    async () => {
      await Promise.all([
        db!.profiles.clear(),
        db!.completedItems.clear(),
        db!.srsCards.clear(),
        db!.interferenceLogs.clear(),
        db!.customWords.clear(),
        db!.exerciseStats.clear(),
      ]);
    }
  );
}

describe('JSON Backup Export / Import', () => {
  beforeAll(() => {
    installMemoryLocalStorage();
  });

  beforeEach(async () => {
    localStorage.clear();
    await clearBackupTables();
  });

  it('exports all IndexedDB tables & localStorage settings and restores them cleanly', async () => {
    const { db, DEFAULT_PROFILE_ID } = await import('../db');
    const { exportAppBackup, importAppBackup } = await import('../backup');
    await db!.profiles.put({
      id: DEFAULT_PROFILE_ID,
      name: 'Павел',
      avatar: '🦉',
      color: 'indigo',
      createdAt: 1700000000000,
      streakDays: 7,
      lastActiveDate: '2026-11-26',
      totalExercisesSolved: 25,
      correctFirstTryCount: 22,
    });
    await db!.completedItems.put({
      profileId: DEFAULT_PROFILE_ID,
      itemId: 'les-a0-01-1',
      moduleId: 'mod-a0-01',
      itemType: 'lesson',
      scorePercent: 95,
      completedAt: 1700000100000,
    });
    await db!.srsCards.put({
      profileId: DEFAULT_PROFILE_ID,
      vocabId: 'voc-byc',
      moduleId: 'mod-a0-01',
      stage: 'production',
      intervalDays: 14,
      easeFactor: 2.6,
      repetitions: 4,
      dueTimestamp: 1800000000000,
      lapses: 0,
    });
    await db!.customWords.put({
      id: 'cw-123',
      profileId: DEFAULT_PROFILE_ID,
      pl: 'zaświadczenie',
      ru: 'справка',
      createdAt: 1700000200000,
    });
    await db!.exerciseStats.put({
      profileId: DEFAULT_PROFILE_ID,
      exerciseId: 'ex-a0-01-1-1',
      moduleId: 'mod-a0-01',
      skill: 'grammar',
      grammarTag: 'Verb: być',
      attempts: 2,
      firstTryCorrect: 1,
      wrongCount: 1,
      lastAttemptAt: 1700000300000,
      lastWrongAt: 1700000250000,
      needsReview: false,
    });

    const notif = {
      ...getDefaultNotificationSettings('2026-11-26'),
      enabled: true,
      dailyGoalExercises: 15,
      todayExercisesDone: 6,
    };
    saveNotificationSettings(DEFAULT_PROFILE_ID, notif);
    localStorage.setItem(`selected_polish_module_${DEFAULT_PROFILE_ID}`, 'mod-a1-02');
    localStorage.setItem('active_polish_profile_id', DEFAULT_PROFILE_ID);

    const exported = await exportAppBackup();
    expect(exported.version).toBe(1);
    expect(exported.profiles).toHaveLength(1);
    expect(exported.completedItems).toHaveLength(1);
    expect(exported.srsCards).toHaveLength(1);
    expect(exported.customWords).toHaveLength(1);
    expect(exported.exerciseStats).toHaveLength(1);

    // Wipe DB & localStorage
    await clearBackupTables();
    localStorage.clear();

    const summary = await importAppBackup(JSON.stringify(exported));
    expect(summary).toEqual({
      profilesCount: 1,
      completedCount: 1,
      srsCount: 1,
      customWordsCount: 1,
    });

    const restoredProfiles = await db!.profiles.toArray();
    expect(restoredProfiles[0].name).toBe('Павел');
    expect(await db!.completedItems.toArray()).toHaveLength(1);
    expect(await db!.srsCards.toArray()).toHaveLength(1);
    expect(await db!.customWords.toArray()).toHaveLength(1);
    const restoredStats = await db!.exerciseStats.toArray();
    expect(restoredStats).toHaveLength(1);
    expect(restoredStats[0].exerciseId).toBe('ex-a0-01-1-1');
    expect(loadNotificationSettings(DEFAULT_PROFILE_ID, '2026-11-26').dailyGoalExercises).toBe(15);
    expect(localStorage.getItem(`selected_polish_module_${DEFAULT_PROFILE_ID}`)).toBe('mod-a1-02');

    // Backward compatibility: legacy v1 payload without exerciseStats must still import cleanly
    const legacyPayload: Record<string, unknown> = { ...exported };
    delete legacyPayload.exerciseStats;
    const legacySummary = await importAppBackup(JSON.stringify(legacyPayload));
    expect(legacySummary.profilesCount).toBe(1);
    expect(await db!.exerciseStats.toArray()).toHaveLength(0);
  });

  it('rejects invalid JSON or bad schema without wiping existing DB data', async () => {
    const { db, DEFAULT_PROFILE_ID } = await import('../db');
    const { importAppBackup } = await import('../backup');
    await db!.profiles.put({
      id: DEFAULT_PROFILE_ID,
      name: 'Сохранить Меня',
      avatar: '🦊',
      color: 'emerald',
      createdAt: 1700000000000,
      streakDays: 1,
      lastActiveDate: '2026-11-26',
      totalExercisesSolved: 1,
      correctFirstTryCount: 1,
    });

    await expect(importAppBackup('{broken json')).rejects.toThrow();
    await expect(
      importAppBackup(
        JSON.stringify({ version: 2, profiles: [] })
      )
    ).rejects.toThrow();

    // Existing profile must remain untouched
    const existing = await db!.profiles.toArray();
    expect(existing).toHaveLength(1);
    expect(existing[0].name).toBe('Сохранить Меня');
  });
});
