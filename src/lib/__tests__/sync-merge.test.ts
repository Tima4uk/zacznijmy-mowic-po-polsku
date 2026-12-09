import { describe, it, expect } from 'vitest';
import { mergeSyncPayloads } from '../sync-merge';
import { AppBackupPayload } from '../backup';
import { getDefaultNotificationSettings } from '../notifications';

function makeBasePayload(overrides: Partial<AppBackupPayload> = {}): AppBackupPayload {
  return {
    version: 1,
    exportedAt: '2026-12-01T10:00:00.000Z',
    activeProfileId: 'prof-1',
    profiles: [
      {
        id: 'prof-1',
        name: 'Тимур',
        avatar: '🦉',
        color: 'indigo',
        createdAt: 1000,
        streakDays: 3,
        lastActiveDate: '2026-12-01',
        totalExercisesSolved: 10,
        correctFirstTryCount: 8,
      },
    ],
    completedItems: [],
    srsCards: [],
    interferenceLogs: [],
    customWords: [],
    exerciseStats: [],
    notificationSettingsByProfile: {
      'prof-1': getDefaultNotificationSettings('2026-12-01'),
    },
    selectedModuleByProfile: { 'prof-1': 'mod-a0-01' },
    deletedProfileIds: {},
    deletedCustomWordIds: {},
    ...overrides,
  };
}

describe('mergeSyncPayloads', () => {
  it('merges lessons, SRS reviews, custom words, and daily history across phone and laptop without loss', () => {
    const phone = makeBasePayload({
      exportedAt: '2026-12-01T12:00:00.000Z',
      profiles: [
        {
          id: 'prof-1',
          name: 'Тимур (Телефон)',
          avatar: '🦉',
          color: 'indigo',
          createdAt: 1000,
          streakDays: 5,
          lastActiveDate: '2026-12-01',
          totalExercisesSolved: 24,
          correctFirstTryCount: 20,
        },
      ],
      completedItems: [
        {
          profileId: 'prof-1',
          itemId: 'les-a0-01-1',
          moduleId: 'mod-a0-01',
          itemType: 'lesson',
          scorePercent: 85,
          completedAt: 2000,
        },
        {
          profileId: 'prof-1',
          itemId: 'les-a0-01-2',
          moduleId: 'mod-a0-01',
          itemType: 'lesson',
          scorePercent: 90,
          completedAt: 3000,
        },
      ],
      srsCards: [
        {
          profileId: 'prof-1',
          vocabId: 'voc-byc',
          moduleId: 'mod-a0-01',
          stage: 'production',
          intervalDays: 10,
          easeFactor: 2.5,
          repetitions: 3,
          dueTimestamp: 500000,
          lastReviewedAt: 5000,
          lapses: 0,
        },
      ],
      customWords: [
        {
          id: 'cw-phone',
          profileId: 'prof-1',
          pl: 'zaświadczenie',
          ru: 'справка',
          createdAt: 4000,
        },
      ],
      notificationSettingsByProfile: {
        'prof-1': {
          ...getDefaultNotificationSettings('2026-12-01'),
          todayExercisesDone: 7,
          dailyGoalExercises: 10,
          lastActivityDate: '2026-12-01',
          dailyHistory: {
            '2026-11-30': { exercisesDone: 10, goal: 10 },
            '2026-12-01': { exercisesDone: 7, goal: 10 },
          },
        },
      },
    });

    const laptop = makeBasePayload({
      exportedAt: '2026-12-01T11:00:00.000Z',
      profiles: [
        {
          id: 'prof-1',
          name: 'Тимур (ПК)',
          avatar: '🦊',
          color: 'emerald',
          createdAt: 1000,
          streakDays: 4,
          lastActiveDate: '2026-11-30',
          totalExercisesSolved: 18,
          correctFirstTryCount: 16,
        },
      ],
      completedItems: [
        {
          profileId: 'prof-1',
          itemId: 'les-a0-01-1',
          moduleId: 'mod-a0-01',
          itemType: 'lesson',
          scorePercent: 100, // Better score on laptop!
          completedAt: 1500,
        },
        {
          profileId: 'prof-1',
          itemId: 'les-a1-01-1',
          moduleId: 'mod-a1-01',
          itemType: 'lesson',
          scorePercent: 95,
          completedAt: 2500,
        },
      ],
      srsCards: [
        {
          profileId: 'prof-1',
          vocabId: 'voc-byc',
          moduleId: 'mod-a0-01',
          stage: 'recognition',
          intervalDays: 1,
          easeFactor: 2.5,
          repetitions: 1,
          dueTimestamp: 100000,
          lastReviewedAt: 2000, // Older review than phone
          lapses: 0,
        },
        {
          profileId: 'prof-1',
          vocabId: 'voc-sklep',
          moduleId: 'mod-a0-01',
          stage: 'production',
          intervalDays: 14,
          easeFactor: 2.6,
          repetitions: 4,
          dueTimestamp: 900000,
          lastReviewedAt: 6000,
          lapses: 0,
        },
      ],
      customWords: [
        {
          id: 'cw-laptop',
          profileId: 'prof-1',
          pl: 'meldunek',
          ru: 'прописка',
          createdAt: 3500,
        },
      ],
      notificationSettingsByProfile: {
        'prof-1': {
          ...getDefaultNotificationSettings('2026-12-01'),
          todayExercisesDone: 4,
          dailyGoalExercises: 10,
          lastActivityDate: '2026-11-30',
          dailyHistory: {
            '2026-11-29': { exercisesDone: 12, goal: 10 },
          },
        },
      },
    });

    const merged = mergeSyncPayloads(
      phone,
      laptop,
      new Date(2026, 11, 1, 12, 30)
    );

    expect(merged.profiles).toHaveLength(1);
    expect(merged.profiles[0].name).toBe('Тимур (Телефон)');
    expect(merged.profiles[0].streakDays).toBe(5);
    expect(merged.profiles[0].totalExercisesSolved).toBe(24);

    // Keeps all 3 lessons and max score 100% on les-a0-01-1
    expect(merged.completedItems).toHaveLength(3);
    expect(
      merged.completedItems.find((i) => i.itemId === 'les-a0-01-1')?.scorePercent
    ).toBe(100);

    // Keeps newest SRS review per card
    expect(merged.srsCards).toHaveLength(2);
    expect(
      merged.srsCards.find((c) => c.vocabId === 'voc-byc')?.intervalDays
    ).toBe(10);
    expect(
      merged.srsCards.find((c) => c.vocabId === 'voc-sklep')?.intervalDays
    ).toBe(14);

    // Keeps custom words from both devices
    expect(merged.customWords.map((w) => w.id).sort()).toEqual([
      'cw-laptop',
      'cw-phone',
    ]);

    // Merges 3 days of dailyHistory
    const notif = merged.notificationSettingsByProfile['prof-1'];
    expect(notif.todayExercisesDone).toBe(7);
    expect(notif.dailyHistory['2026-11-29']?.exercisesDone).toBe(12);
    expect(notif.dailyHistory['2026-11-30']?.exercisesDone).toBe(10);
  });

  it('respects deletion tombstones for profiles and custom words while keeping at least 1 profile', () => {
    const local = makeBasePayload({
      exportedAt: '2026-12-01T12:00:00.000Z',
      profiles: [
        {
          id: 'prof-1',
          name: 'Основной',
          avatar: '🦉',
          color: 'indigo',
          createdAt: 1000,
          streakDays: 1,
          lastActiveDate: '2026-12-01',
          totalExercisesSolved: 1,
          correctFirstTryCount: 1,
        },
      ],
      deletedProfileIds: { 'prof-2': 5000 },
      deletedCustomWordIds: { 'cw-old': 5000 },
    });

    const remote = makeBasePayload({
      exportedAt: '2026-12-01T10:00:00.000Z',
      profiles: [
        {
          id: 'prof-1',
          name: 'Основной',
          avatar: '🦉',
          color: 'indigo',
          createdAt: 1000,
          streakDays: 1,
          lastActiveDate: '2026-12-01',
          totalExercisesSolved: 1,
          correctFirstTryCount: 1,
        },
        {
          id: 'prof-2',
          name: 'Удалённый профиль',
          avatar: '🐱',
          color: 'rose',
          createdAt: 2000,
          streakDays: 0,
          lastActiveDate: '2026-11-29',
          totalExercisesSolved: 0,
          correctFirstTryCount: 0,
        },
      ],
      customWords: [
        {
          id: 'cw-old',
          profileId: 'prof-1',
          pl: 'stary',
          ru: 'старый',
          createdAt: 2000,
        },
      ],
    });

    const merged = mergeSyncPayloads(
      local,
      remote,
      new Date(2026, 11, 1, 12, 5)
    );
    expect(merged.profiles.map((p) => p.id)).toEqual(['prof-1']);
    expect(merged.customWords).toHaveLength(0);
  });

  it('reconciles offline solved exercise counts across two devices without loss and drops ai-drill-* stats', () => {
    const phone = makeBasePayload({
      exportedAt: '2026-12-01T12:00:00.000Z',
      profiles: [
        {
          id: 'prof-1',
          name: 'Тимур',
          avatar: '🦉',
          color: 'indigo',
          createdAt: 1000,
          streakDays: 3,
          lastActiveDate: '2026-12-01',
          totalExercisesSolved: 2,
          correctFirstTryCount: 2,
        },
      ],
      exerciseStats: [
        {
          profileId: 'prof-1',
          exerciseId: 'ex-a1',
          moduleId: 'mod-a1-01',
          skill: 'grammar',
          grammarTag: 'Narzędnik',
          attempts: 1,
          firstTryCorrect: 1,
          wrongCount: 0,
          lastAttemptAt: 10_000,
          needsReview: false,
        },
        {
          profileId: 'prof-1',
          exerciseId: 'ex-a2',
          moduleId: 'mod-a1-01',
          skill: 'reading',
          grammarTag: 'Czytanie',
          attempts: 1,
          firstTryCorrect: 1,
          wrongCount: 0,
          lastAttemptAt: 11_000,
          needsReview: false,
        },
        {
          profileId: 'prof-1',
          exerciseId: 'ai-drill-1700000000-0',
          moduleId: 'ai-drill',
          skill: 'grammar',
          grammarTag: 'AI',
          attempts: 1,
          firstTryCorrect: 0,
          wrongCount: 1,
          lastAttemptAt: 12_000,
          lastWrongAt: 12_000,
          needsReview: true,
        },
      ],
    });

    const tablet = makeBasePayload({
      exportedAt: '2026-12-01T12:05:00.000Z',
      profiles: [
        {
          id: 'prof-1',
          name: 'Тимур',
          avatar: '🦉',
          color: 'indigo',
          createdAt: 1000,
          streakDays: 3,
          lastActiveDate: '2026-12-01',
          totalExercisesSolved: 2,
          correctFirstTryCount: 1,
        },
      ],
      exerciseStats: [
        {
          profileId: 'prof-1',
          exerciseId: 'ex-b1',
          moduleId: 'mod-a1-02',
          skill: 'grammar',
          grammarTag: 'Biernik',
          attempts: 1,
          firstTryCorrect: 1,
          wrongCount: 0,
          lastAttemptAt: 13_000,
          needsReview: false,
        },
        {
          profileId: 'prof-1',
          exerciseId: 'ex-b2',
          moduleId: 'mod-a1-02',
          skill: 'writing',
          grammarTag: 'Pisanie',
          attempts: 1,
          firstTryCorrect: 0,
          wrongCount: 1,
          lastAttemptAt: 14_000,
          lastWrongAt: 14_000,
          needsReview: true,
        },
      ],
    });

    const merged = mergeSyncPayloads(
      phone,
      tablet,
      new Date(2026, 11, 1, 12, 10)
    );
    expect(merged.exerciseStats.map((s) => s.exerciseId).sort()).toEqual([
      'ex-a1',
      'ex-a2',
      'ex-b1',
      'ex-b2',
    ]);
    expect(merged.profiles[0].totalExercisesSolved).toBe(4);
    expect(merged.profiles[0].correctFirstTryCount).toBe(3);

    // Idempotent re-merge
    const reMerged = mergeSyncPayloads(
      merged,
      tablet,
      new Date(2026, 11, 1, 12, 11)
    );
    expect(reMerged.profiles[0].totalExercisesSolved).toBe(4);
    expect(reMerged.profiles[0].correctFirstTryCount).toBe(3);
  });
});
