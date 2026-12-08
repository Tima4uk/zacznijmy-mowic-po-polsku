import { z } from 'zod';
import {
  db,
  CompletedItemRecord,
  InterferenceErrorLog,
  CustomWordRecord,
  ExerciseStatRecord,
} from '@/lib/db';
import { SrsCardState } from '@/lib/srs';
import {
  NotificationSettings,
  getDefaultNotificationSettings,
  getTodayIsoDate,
  loadNotificationSettings,
  saveNotificationSettings,
} from '@/lib/notifications';
import {
  InterferenceTagSchema,
  UserProfileSchema,
} from '@/lib/schema';
import { UserProfile } from '@/types/profile';

const CompletedItemBackupSchema = z.object({
  profileId: z.string().min(1),
  itemId: z.string().min(1),
  moduleId: z.string().min(1),
  itemType: z.enum(['lesson', 'quest', 'test']),
  scorePercent: z.number().min(0).max(100),
  completedAt: z.number().nonnegative(),
});

const SrsCardBackupSchema = z.object({
  profileId: z.string().min(1),
  vocabId: z.string().min(1),
  moduleId: z.string().min(1),
  stage: z.enum(['recognition', 'production']),
  intervalDays: z.number().nonnegative(),
  easeFactor: z.number().positive(),
  repetitions: z.number().int().nonnegative(),
  dueTimestamp: z.number().nonnegative(),
  lastReviewedAt: z.number().nonnegative().optional(),
  lapses: z.number().int().nonnegative(),
});

const InterferenceLogBackupSchema = z.object({
  id: z.number().int().positive().optional(),
  profileId: z.string().min(1),
  tag: InterferenceTagSchema,
  exerciseId: z.string().min(1),
  userInput: z.string(),
  timestamp: z.number().nonnegative(),
});

const CustomWordBackupSchema = z.object({
  id: z.string().min(1),
  profileId: z.string().min(1),
  pl: z.string().min(1),
  ru: z.string().min(1),
  pronunciationHint: z.string().optional(),
  governmentHint: z.string().optional(),
  examplePl: z.string().optional(),
  exampleRu: z.string().optional(),
  srsPromptSentence: z.string().optional(),
  srsAcceptedAnswers: z.array(z.string()).optional(),
  createdAt: z.number().nonnegative(),
});

const DailyProgressBackupSchema = z.object({
  exercisesDone: z.number().int().nonnegative(),
  goal: z.number().int().positive(),
});

const ExerciseStatBackupSchema = z.object({
  profileId: z.string().min(1),
  exerciseId: z.string().min(1),
  moduleId: z.string().min(1),
  skill: z.enum([
    'listening',
    'reading',
    'grammar',
    'writing',
    'speaking',
    'vocabulary',
  ]),
  grammarTag: z.string().min(1),
  attempts: z.number().int().nonnegative(),
  firstTryCorrect: z.number().int().nonnegative(),
  wrongCount: z.number().int().nonnegative(),
  lastAttemptAt: z.number().nonnegative(),
  lastWrongAt: z.number().nonnegative().optional(),
  needsReview: z.boolean(),
});

const NotificationSettingsBackupSchema = z.object({
  enabled: z.boolean(),
  reminderTime: z.string(),
  dailyGoalExercises: z.number().int().positive(),
  lastNotifiedDate: z.string(),
  todayDate: z.string(),
  todayExercisesDone: z.number().int().nonnegative(),
  dailyHistory: z.record(z.string(), DailyProgressBackupSchema),
  lastActivityDate: z.string(),
  dismissedBannerDate: z.string(),
});

export const AppBackupSchema = z.object({
  version: z.literal(1),
  exportedAt: z.string().min(1),
  activeProfileId: z.string().nullable(),
  profiles: z.array(UserProfileSchema).min(1),
  completedItems: z.array(CompletedItemBackupSchema),
  srsCards: z.array(SrsCardBackupSchema),
  interferenceLogs: z.array(InterferenceLogBackupSchema),
  customWords: z.array(CustomWordBackupSchema),
  exerciseStats: z.array(ExerciseStatBackupSchema).optional(),
  notificationSettingsByProfile: z.record(
    z.string(),
    NotificationSettingsBackupSchema
  ),
  selectedModuleByProfile: z.record(z.string(), z.string()).optional(),
  deletedProfileIds: z.record(z.string(), z.number()).optional(),
  deletedCustomWordIds: z.record(z.string(), z.number()).optional(),
});

export type AppBackupPayload = z.infer<typeof AppBackupSchema>;

export interface BackupSummary {
  profilesCount: number;
  completedCount: number;
  srsCount: number;
  customWordsCount: number;
}

const ACTIVE_PROFILE_KEY = 'active_polish_profile_id';
const SELECTED_MODULE_PREFIX = 'selected_polish_module_';
const NOTIF_SETTINGS_PREFIX = 'polish_notif_settings_';
const DELETED_PROFILES_KEY = 'polish_deleted_profiles_v1';
const DELETED_CUSTOM_WORDS_KEY = 'polish_deleted_custom_words_v1';

function readTombstoneMap(storageKey: string): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isFinite(v)) {
        out[k] = v;
      }
    }
    return out;
  } catch {
    return {};
  }
}

function writeTombstoneMap(storageKey: string, map: Record<string, number>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordDeletedProfileTombstone(
  profileId: string,
  ts = Date.now()
): void {
  const map = readTombstoneMap(DELETED_PROFILES_KEY);
  map[profileId] = Math.max(map[profileId] ?? 0, ts);
  writeTombstoneMap(DELETED_PROFILES_KEY, map);
}

export function recordDeletedCustomWordTombstone(
  wordId: string,
  ts = Date.now()
): void {
  const map = readTombstoneMap(DELETED_CUSTOM_WORDS_KEY);
  map[wordId] = Math.max(map[wordId] ?? 0, ts);
  writeTombstoneMap(DELETED_CUSTOM_WORDS_KEY, map);
}

export async function exportAppBackup(): Promise<AppBackupPayload> {
  if (!db) {
    throw new Error('База данных браузера недоступна');
  }

  const [
    profiles,
    completedItems,
    srsCards,
    interferenceLogs,
    customWords,
    exerciseStats,
  ] = await Promise.all([
    db.profiles.toArray(),
    db.completedItems.toArray(),
    db.srsCards.toArray(),
    db.interferenceLogs.toArray(),
    db.customWords.toArray(),
    db.exerciseStats.toArray(),
  ]);

  const notificationSettingsByProfile: Record<string, NotificationSettings> = {};
  const selectedModuleByProfile: Record<string, string> = {};
  const today = getTodayIsoDate();

  for (const profile of profiles) {
    notificationSettingsByProfile[profile.id] = loadNotificationSettings(
      profile.id,
      today
    );
    if (typeof window !== 'undefined') {
      try {
        const modId = localStorage.getItem(
          `${SELECTED_MODULE_PREFIX}${profile.id}`
        );
        if (modId) {
          selectedModuleByProfile[profile.id] = modId;
        }
      } catch {
        // Ignore storage read errors
      }
    }
  }

  let activeProfileId: string | null = profiles[0]?.id ?? null;
  if (typeof window !== 'undefined') {
    try {
      activeProfileId =
        localStorage.getItem(ACTIVE_PROFILE_KEY) ?? activeProfileId;
    } catch {
      // Ignore storage read errors
    }
  }

  const deletedProfileIds = readTombstoneMap(DELETED_PROFILES_KEY);
  const deletedCustomWordIds = readTombstoneMap(DELETED_CUSTOM_WORDS_KEY);

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    activeProfileId,
    profiles,
    completedItems,
    srsCards,
    interferenceLogs,
    customWords,
    exerciseStats,
    notificationSettingsByProfile,
    selectedModuleByProfile,
    deletedProfileIds,
    deletedCustomWordIds,
  };
}

export async function downloadAppBackup(): Promise<BackupSummary> {
  const payload = await exportAppBackup();
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `zacznijmy-mowic-po-polsku-backup-${getTodayIsoDate()}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return {
    profilesCount: payload.profiles.length,
    completedCount: payload.completedItems.length,
    srsCount: payload.srsCards.length,
    customWordsCount: payload.customWords.length,
  };
}

export function parseAndValidateBackup(rawJson: string): AppBackupPayload {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('Файл не является корректным JSON.');
  }

  const result = AppBackupSchema.safeParse(parsed);
  if (!result.success) {
    throw new Error(
      'Файл не соответствует формату резервной копии Zacznijmy mówić po polsku (v1).'
    );
  }
  return result.data;
}

export async function applyBackupPayloadToLocal(
  data: AppBackupPayload
): Promise<BackupSummary> {
  if (!db) {
    throw new Error('База данных браузера недоступна');
  }

  await db.transaction(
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

      if (data.profiles.length > 0) {
        await db!.profiles.bulkPut(data.profiles as UserProfile[]);
      }
      if (data.completedItems.length > 0) {
        await db!.completedItems.bulkPut(
          data.completedItems as CompletedItemRecord[]
        );
      }
      if (data.srsCards.length > 0) {
        await db!.srsCards.bulkPut(data.srsCards as SrsCardState[]);
      }
      if (data.interferenceLogs.length > 0) {
        await db!.interferenceLogs.bulkPut(
          data.interferenceLogs as InterferenceErrorLog[]
        );
      }
      if (data.customWords.length > 0) {
        await db!.customWords.bulkPut(data.customWords as CustomWordRecord[]);
      }
      if (data.exerciseStats && data.exerciseStats.length > 0) {
        await db!.exerciseStats.bulkPut(
          data.exerciseStats as ExerciseStatRecord[]
        );
      }
    }
  );

  if (typeof window !== 'undefined') {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (
          key &&
          (key.startsWith(NOTIF_SETTINGS_PREFIX) ||
            key.startsWith(SELECTED_MODULE_PREFIX))
        ) {
          keysToRemove.push(key);
        }
      }
      for (const k of keysToRemove) {
        localStorage.removeItem(k);
      }

      for (const profile of data.profiles) {
        const notif =
          data.notificationSettingsByProfile[profile.id] ??
          getDefaultNotificationSettings();
        saveNotificationSettings(profile.id, notif);

        const modId = data.selectedModuleByProfile?.[profile.id];
        if (modId) {
          localStorage.setItem(`${SELECTED_MODULE_PREFIX}${profile.id}`, modId);
        }
      }

      if (data.deletedProfileIds) {
        writeTombstoneMap(DELETED_PROFILES_KEY, data.deletedProfileIds);
      }
      if (data.deletedCustomWordIds) {
        writeTombstoneMap(DELETED_CUSTOM_WORDS_KEY, data.deletedCustomWordIds);
      }

      const validActiveId =
        data.activeProfileId &&
        data.profiles.some((p) => p.id === data.activeProfileId)
          ? data.activeProfileId
          : data.profiles[0]?.id;

      if (validActiveId) {
        localStorage.setItem(ACTIVE_PROFILE_KEY, validActiveId);
      }
    } catch {
      // Ignore storage write errors
    }
  }

  return {
    profilesCount: data.profiles.length,
    completedCount: data.completedItems.length,
    srsCount: data.srsCards.length,
    customWordsCount: data.customWords.length,
  };
}

export async function importAppBackup(rawJson: string): Promise<BackupSummary> {
  const data = parseAndValidateBackup(rawJson);
  return applyBackupPayloadToLocal(data);
}
