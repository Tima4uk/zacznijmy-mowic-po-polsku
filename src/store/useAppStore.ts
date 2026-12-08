'use client';

import { create } from 'zustand';
import {
  db,
  CompletedItemRecord,
  InterferenceErrorLog,
  CustomWordRecord,
  ExerciseStatRecord,
  DEFAULT_PROFILE_ID,
} from '@/lib/db';
import { createInitialSrsCard, scheduleNextReview, SrsCardState, SrsRating } from '@/lib/srs';
import { findExerciseById } from '@/lib/adaptive';
import {
  recordDeletedCustomWordTombstone,
  recordDeletedProfileTombstone,
} from '@/lib/backup';
import { markProfilePickedThisSession } from '@/lib/profile-preferences';
import {
  loadCloudSyncConfig,
  probeServerCapabilities,
  scheduleDebouncedCloudSync,
  syncNowWithServer,
} from '@/lib/cloud-sync';
import {
  NotificationSettings,
  getDefaultNotificationSettings,
  getTodayIsoDate,
  loadNotificationSettings,
  saveNotificationSettings,
  deleteNotificationSettings,
  normalizeSettingsForToday,
  computeStreakOnOpen,
  computeStreakOnExercise,
  pruneDailyHistory,
} from '@/lib/notifications';
import { ALL_MODULES } from '@/content/modules';
import { getAllPackWords } from '@/content/vocab-packs';
import { InterferenceTag, SkillType } from '@/types/curriculum';
import { UserProfile, NewProfileInput } from '@/types/profile';

export type VocabDrillMode = 'dictation' | 'spelling' | 'context';

export interface AttemptExerciseMeta {
  exerciseId: string;
  moduleId?: string;
  skill: SkillType;
  grammarTag: string;
}

export type ActiveView =
  | { mode: 'dashboard' }
  | { mode: 'lesson'; lessonId: string }
  | { mode: 'quest' }
  | { mode: 'final_test' }
  | { mode: 'weak_spots' }
  | { mode: 'speaking_exam'; taskId: string }
  | { mode: 'writing_exam'; taskId: string }
  | { mode: 'ai_roleplay'; scenarioId?: string }
  | { mode: 'srs_session'; drillMode?: VocabDrillMode; packId?: string };

interface AppState {
  isHydrated: boolean;
  selectedModuleId: string;
  activeView: ActiveView;

  // Профили пользователей
  profiles: UserProfile[];
  currentProfile: UserProfile | null;
  isProfileModalOpen: boolean;

  completedItems: Record<string, CompletedItemRecord>;
  srsCards: Record<string, SrsCardState>;
  customWords: CustomWordRecord[];
  interferenceLogs: InterferenceErrorLog[];
  exerciseStats: Record<string, ExerciseStatRecord>;
  streakDays: number;
  totalExercisesSolved: number;
  correctFirstTryCount: number;
  notificationSettings: NotificationSettings;

  hydrateFromDb: () => Promise<void>;
  refreshActiveProfileInPlace: () => Promise<void>;
  selectModule: (moduleId: string) => void;
  setView: (view: ActiveView) => void;
  setProfileModalOpen: (isOpen: boolean) => void;
  updateNotificationSettings: (updates: Partial<NotificationSettings>) => void;

  createProfile: (input: NewProfileInput) => Promise<string>;
  switchProfile: (profileId: string) => Promise<void>;
  updateProfile: (profileId: string, updates: Partial<NewProfileInput>) => Promise<void>;
  deleteProfile: (profileId: string) => Promise<void>;

  addCustomWord: (input: {
    pl: string;
    ru: string;
    pronunciationHint?: string;
    governmentHint?: string;
    examplePl?: string;
    exampleRu?: string;
    srsPromptSentence?: string;
    srsAcceptedAnswers?: string[];
  }) => Promise<void>;
  deleteCustomWord: (wordId: string) => Promise<void>;

  markItemCompleted: (
    itemId: string,
    itemType: 'lesson' | 'quest' | 'test',
    scorePercent: number
  ) => Promise<void>;
  recordAttempt: (
    isCorrectFirstTry: boolean,
    meta?: AttemptExerciseMeta
  ) => Promise<void>;
  logInterferenceError: (
    tag: InterferenceTag,
    exerciseId: string,
    userInput: string
  ) => Promise<void>;
  reviewSrsCard: (vocabId: string, rating: SrsRating) => Promise<void>;
}

const STORAGE_ACTIVE_PROFILE_KEY = 'active_polish_profile_id';
const STORAGE_SELECTED_MODULE_PREFIX = 'selected_polish_module_';

function getSavedModuleId(profileId: string): string {
  const defaultId = ALL_MODULES[0]?.id ?? 'mod-a0-01';
  if (typeof window === 'undefined') return defaultId;
  try {
    const saved = localStorage.getItem(`${STORAGE_SELECTED_MODULE_PREFIX}${profileId}`);
    if (saved && ALL_MODULES.some((m) => m.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return defaultId;
}

function saveSelectedModuleId(profileId: string, moduleId: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`${STORAGE_SELECTED_MODULE_PREFIX}${profileId}`, moduleId);
  } catch {
    // Ignore storage quota errors
  }
}

function resolveModuleIdForItem(itemId: string, fallbackModuleId: string): string {
  for (const mod of ALL_MODULES) {
    if (
      mod.quest.id === itemId ||
      mod.finalTest.id === itemId ||
      mod.lessons.some((l) => l.id === itemId)
    ) {
      return mod.id;
    }
  }
  return fallbackModuleId;
}

async function loadProfileSnapshotFromDb(targetInput: UserProfile) {
  let target = targetInput;
  const today = getTodayIsoDate();
  const profileNotifSettings = loadNotificationSettings(target.id, today);
  const streakDays = computeStreakOnOpen({
    storedStreakDays: target.streakDays,
    lastActivityDate: profileNotifSettings.lastActivityDate,
    profileLastActiveDate: target.lastActiveDate,
    totalExercisesSolved: target.totalExercisesSolved,
    todayIso: today,
  });
  if (streakDays !== target.streakDays) {
    target = { ...target, streakDays };
    if (db) {
      await db.profiles.put(target);
    }
  }

  const completedMap: Record<string, CompletedItemRecord> = {};
  const srsMap: Record<string, SrsCardState> = {};
  const statsMap: Record<string, ExerciseStatRecord> = {};
  let logs: InterferenceErrorLog[] = [];
  let customWordsList: CustomWordRecord[] = [];

  if (db) {
    const [completedList, existingCards, logsList, userWords, statsList] =
      await Promise.all([
        db.completedItems.where('profileId').equals(target.id).toArray(),
        db.srsCards.where('profileId').equals(target.id).toArray(),
        db.interferenceLogs
          .where('profileId')
          .equals(target.id)
          .reverse()
          .limit(50)
          .toArray(),
        db.customWords.where('profileId').equals(target.id).reverse().toArray(),
        db.exerciseStats.where('profileId').equals(target.id).toArray(),
      ]);

    for (const item of completedList) {
      completedMap[item.itemId] = item;
    }
    for (const card of existingCards) {
      srsMap[card.vocabId] = card;
    }
    for (const stat of statsList) {
      statsMap[stat.exerciseId] = stat;
    }
    logs = logsList;
    customWordsList = userWords;

    // Инициализируем карточки SRS в памяти (в IndexedDB сохраняются лениво при первом повторении)
    for (const mod of ALL_MODULES) {
      for (const vocab of mod.vocabulary) {
        if (!srsMap[vocab.id]) {
          srsMap[vocab.id] = createInitialSrsCard(vocab.id, mod.id, target.id);
        }
      }
    }
    for (const packWord of getAllPackWords()) {
      if (!srsMap[packWord.id]) {
        srsMap[packWord.id] = createInitialSrsCard(packWord.id, 'vocab-packs', target.id);
      }
    }
    for (const cw of customWordsList) {
      if (!srsMap[cw.id]) {
        srsMap[cw.id] = createInitialSrsCard(cw.id, 'custom-words', target.id);
      }
    }
  }

  return {
    target,
    profileNotifSettings,
    completedMap,
    srsMap,
    statsMap,
    logs,
    customWordsList,
  };
}

export const useAppStore = create<AppState>((set, get) => ({
  isHydrated: false,
  selectedModuleId: 'mod-a0-01',
  activeView: { mode: 'dashboard' },

  profiles: [],
  currentProfile: null,
  isProfileModalOpen: false,

  completedItems: {},
  srsCards: {},
  customWords: [],
  interferenceLogs: [],
  exerciseStats: {},
  streakDays: 0,
  totalExercisesSolved: 0,
  correctFirstTryCount: 0,
  notificationSettings: getDefaultNotificationSettings(),

  setProfileModalOpen: (isProfileModalOpen) => set({ isProfileModalOpen }),

  updateNotificationSettings: (updates) => {
    const { currentProfile, notificationSettings } = get();
    const today = getTodayIsoDate();
    const normalized = normalizeSettingsForToday(notificationSettings, today);
    const merged: NotificationSettings = {
      ...normalized,
      ...updates,
    };
    const nextHistory =
      merged.todayExercisesDone > 0 || merged.dailyHistory[today]
        ? pruneDailyHistory(
            {
              ...merged.dailyHistory,
              [today]: {
                exercisesDone: merged.todayExercisesDone,
                goal: Math.max(1, merged.dailyGoalExercises),
              },
            },
            today
          )
        : merged.dailyHistory;
    const nextSettings: NotificationSettings = {
      ...merged,
      dailyHistory: nextHistory,
    };
    if (currentProfile) {
      saveNotificationSettings(currentProfile.id, nextSettings);
    }
    set({ notificationSettings: nextSettings });
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },

  selectModule: (moduleId) => {
    const { currentProfile } = get();
    if (currentProfile) {
      saveSelectedModuleId(currentProfile.id, moduleId);
    }
    set({ selectedModuleId: moduleId, activeView: { mode: 'dashboard' } });
  },

  setView: (activeView) => set({ activeView }),

  hydrateFromDb: async () => {
    if (!db) return;

    let profileList = await db.profiles.toArray();

    // Если профилей ещё нет (первый запуск или миграция с v1)
    if (profileList.length === 0) {
      const legacyMeta = await db.userMeta.get('profile');
      const defaultProfile: UserProfile = {
        id: DEFAULT_PROFILE_ID,
        name: 'Ученик',
        avatar: '🦉',
        color: 'indigo',
        createdAt: Date.now(),
        streakDays: legacyMeta?.streakDays ?? 0,
        lastActiveDate: legacyMeta?.lastActiveDate ?? getTodayIsoDate(),
        totalExercisesSolved: legacyMeta?.totalExercisesSolved ?? 0,
        correctFirstTryCount: legacyMeta?.correctFirstTryCount ?? 0,
      };
      await db.profiles.put(defaultProfile);
      profileList = [defaultProfile];
    }

    const urlProfileId =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search).get('profile')
        : null;
    const requestedProfile = urlProfileId
      ? profileList.find((p) => p.id === urlProfileId)
      : undefined;

    if (requestedProfile && typeof window !== 'undefined') {
      markProfilePickedThisSession();
      try {
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete('profile');
        window.history.replaceState(
          null,
          '',
          `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`
        );
      } catch {
        // Ignore history errors
      }
    }

    const savedProfileId =
      typeof window !== 'undefined'
        ? localStorage.getItem(STORAGE_ACTIVE_PROFILE_KEY)
        : null;

    const activeProfile =
      requestedProfile ||
      profileList.find((p) => p.id === savedProfileId) ||
      profileList[0];

    set({ profiles: profileList });
    await get().switchProfile(activeProfile.id);
    set({ isHydrated: true });

    void probeServerCapabilities();
    const syncCfg = loadCloudSyncConfig();
    if (syncCfg.enabled && syncCfg.syncKey.trim().length >= 8) {
      void syncNowWithServer().then((res) => {
        if (res.ok) {
          void get().refreshActiveProfileInPlace();
        }
      });
    }
  },

  refreshActiveProfileInPlace: async () => {
    if (!db) return;
    const profileList = await db.profiles.toArray();
    if (profileList.length === 0) return;

    const currentId = get().currentProfile?.id;
    const savedId =
      typeof window !== 'undefined'
        ? localStorage.getItem(STORAGE_ACTIVE_PROFILE_KEY)
        : null;
    const rawTarget =
      profileList.find((p) => p.id === currentId) ||
      profileList.find((p) => p.id === savedId) ||
      profileList[0];

    const loaded = await loadProfileSnapshotFromDb(rawTarget);
    set({
      profiles: profileList.map((p) =>
        p.id === loaded.target.id ? loaded.target : p
      ),
      currentProfile: loaded.target,
      completedItems: loaded.completedMap,
      srsCards: loaded.srsMap,
      customWords: loaded.customWordsList,
      interferenceLogs: loaded.logs,
      exerciseStats: loaded.statsMap,
      streakDays: loaded.target.streakDays,
      totalExercisesSolved: loaded.target.totalExercisesSolved,
      correctFirstTryCount: loaded.target.correctFirstTryCount,
      notificationSettings: loaded.profileNotifSettings,
    });
  },

  createProfile: async (input) => {
    const newProfile: UserProfile = {
      id: `prof-${Date.now()}`,
      name: input.name.trim() || 'Новый ученик',
      avatar: input.avatar || '🧑‍🎓',
      color: input.color || 'indigo',
      createdAt: Date.now(),
      streakDays: 0,
      lastActiveDate: getTodayIsoDate(),
      totalExercisesSolved: 0,
      correctFirstTryCount: 0,
    };

    if (db) {
      await db.profiles.put(newProfile);
    }

    const nextProfiles = [...get().profiles, newProfile];
    set({ profiles: nextProfiles });

    markProfilePickedThisSession();
    await get().switchProfile(newProfile.id);
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
    return newProfile.id;
  },

  switchProfile: async (profileId: string) => {
    const { profiles } = get();
    const rawTarget = profiles.find((p) => p.id === profileId);
    if (!rawTarget) return;

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_ACTIVE_PROFILE_KEY, rawTarget.id);
    }

    const loaded = await loadProfileSnapshotFromDb(rawTarget);
    const restoredModuleId = getSavedModuleId(loaded.target.id);

    set({
      currentProfile: loaded.target,
      profiles: profiles.map((p) =>
        p.id === loaded.target.id ? loaded.target : p
      ),
      selectedModuleId: restoredModuleId,
      activeView: { mode: 'dashboard' },
      completedItems: loaded.completedMap,
      srsCards: loaded.srsMap,
      customWords: loaded.customWordsList,
      interferenceLogs: loaded.logs,
      exerciseStats: loaded.statsMap,
      streakDays: loaded.target.streakDays,
      totalExercisesSolved: loaded.target.totalExercisesSolved,
      correctFirstTryCount: loaded.target.correctFirstTryCount,
      notificationSettings: loaded.profileNotifSettings,
      isProfileModalOpen: false,
    });
  },

  updateProfile: async (profileId, updates) => {
    const { profiles, currentProfile } = get();
    const existing = profiles.find((p) => p.id === profileId);
    if (!existing) return;

    const updated: UserProfile = {
      ...existing,
      name: updates.name?.trim() ? updates.name.trim() : existing.name,
      avatar: updates.avatar || existing.avatar,
      color: updates.color || existing.color,
    };

    if (db) {
      await db.profiles.put(updated);
    }

    const nextProfiles = profiles.map((p) => (p.id === profileId ? updated : p));
    set({
      profiles: nextProfiles,
      currentProfile: currentProfile?.id === profileId ? updated : currentProfile,
    });
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },

  deleteProfile: async (profileId: string) => {
    const { profiles, currentProfile } = get();
    if (profiles.length <= 1) return;

    if (db) {
      await Promise.all([
        db.profiles.delete(profileId),
        db.completedItems.where('profileId').equals(profileId).delete(),
        db.srsCards.where('profileId').equals(profileId).delete(),
        db.interferenceLogs.where('profileId').equals(profileId).delete(),
        db.customWords.where('profileId').equals(profileId).delete(),
        db.exerciseStats.where('profileId').equals(profileId).delete(),
      ]);
    }

    recordDeletedProfileTombstone(profileId);
    deleteNotificationSettings(profileId);
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(`${STORAGE_SELECTED_MODULE_PREFIX}${profileId}`);
      } catch {
        // Ignore storage errors
      }
    }

    const remainingProfiles = profiles.filter((p) => p.id !== profileId);

    if (currentProfile?.id === profileId) {
      set({ profiles: remainingProfiles });
      await get().switchProfile(remainingProfiles[0].id);
    } else {
      set({ profiles: remainingProfiles });
    }
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },

  addCustomWord: async (input) => {
    const { currentProfile } = get();
    if (!currentProfile) return;

    const pl = input.pl.trim();
    const ru = input.ru.trim();
    if (!pl || !ru) return;

    const newWord: CustomWordRecord = {
      id: `cw-${Date.now()}`,
      profileId: currentProfile.id,
      pl,
      ru,
      pronunciationHint: input.pronunciationHint?.trim() || undefined,
      governmentHint: input.governmentHint?.trim() || undefined,
      examplePl: input.examplePl?.trim() || undefined,
      exampleRu: input.exampleRu?.trim() || undefined,
      srsPromptSentence: input.srsPromptSentence?.trim() || undefined,
      srsAcceptedAnswers:
        input.srsAcceptedAnswers && input.srsAcceptedAnswers.length > 0
          ? input.srsAcceptedAnswers.map((a) => a.trim()).filter(Boolean)
          : undefined,
      createdAt: Date.now(),
    };

    const newCard = createInitialSrsCard(newWord.id, 'custom-words', currentProfile.id);

    if (db) {
      await db.customWords.put(newWord);
    }

    set((state) => ({
      customWords: [newWord, ...state.customWords],
      srsCards: {
        ...state.srsCards,
        [newWord.id]: newCard,
      },
    }));
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },

  deleteCustomWord: async (wordId) => {
    const { currentProfile } = get();
    if (!currentProfile) return;

    if (db) {
      await Promise.all([
        db.customWords.delete(wordId),
        db.srsCards.where({ profileId: currentProfile.id, vocabId: wordId }).delete(),
      ]);
    }

    recordDeletedCustomWordTombstone(wordId);

    set((state) => {
      const nextCards = { ...state.srsCards };
      delete nextCards[wordId];
      return {
        customWords: state.customWords.filter((w) => w.id !== wordId),
        srsCards: nextCards,
      };
    });
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },

  markItemCompleted: async (itemId, itemType, scorePercent) => {
    const { selectedModuleId, currentProfile, completedItems } = get();
    if (!currentProfile) return;

    const existing = completedItems[itemId];
    const bestScorePercent = Math.max(existing?.scorePercent ?? 0, scorePercent);
    const resolvedModuleId = resolveModuleIdForItem(itemId, selectedModuleId);

    const record: CompletedItemRecord = {
      profileId: currentProfile.id,
      itemId,
      moduleId: resolvedModuleId,
      itemType,
      scorePercent: bestScorePercent,
      completedAt: Date.now(),
    };

    if (db) {
      await db.completedItems.put(record);
    }

    set((state) => ({
      completedItems: {
        ...state.completedItems,
        [itemId]: record,
      },
    }));
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },

  recordAttempt: async (isCorrectFirstTry, meta) => {
    const { currentProfile, profiles, notificationSettings, exerciseStats, selectedModuleId } = get();
    if (!currentProfile) return;

    const today = getTodayIsoDate();
    const totalExercisesSolved = currentProfile.totalExercisesSolved + 1;
    const correctFirstTryCount =
      currentProfile.correctFirstTryCount + (isCorrectFirstTry ? 1 : 0);

    const normalizedNotif = normalizeSettingsForToday(notificationSettings, today);
    const prevActivityDate =
      normalizedNotif.lastActivityDate ||
      (currentProfile.totalExercisesSolved > 0 ? currentProfile.lastActiveDate : '');

    const nextStreakDays = computeStreakOnExercise({
      currentStreakDays: currentProfile.streakDays,
      prevActivityDate,
      todayIso: today,
    });

    const nextTodayDone = normalizedNotif.todayExercisesDone + 1;
    const nextHistory = pruneDailyHistory(
      {
        ...normalizedNotif.dailyHistory,
        [today]: {
          exercisesDone: nextTodayDone,
          goal: Math.max(1, normalizedNotif.dailyGoalExercises),
        },
      },
      today
    );

    const nextNotif: NotificationSettings = {
      ...normalizedNotif,
      todayDate: today,
      todayExercisesDone: nextTodayDone,
      dailyHistory: nextHistory,
      lastActivityDate: today,
    };
    saveNotificationSettings(currentProfile.id, nextNotif);

    const updatedProfile: UserProfile = {
      ...currentProfile,
      totalExercisesSolved,
      correctFirstTryCount,
      streakDays: nextStreakDays,
      lastActiveDate: today,
    };

    let nextExerciseStats = exerciseStats;
    let nextStatRecord: ExerciseStatRecord | null = null;
    if (meta?.exerciseId) {
      const existingStat = exerciseStats[meta.exerciseId];
      const now = Date.now();
      const resolvedModId =
        meta.moduleId ??
        existingStat?.moduleId ??
        findExerciseById(meta.exerciseId)?.moduleId ??
        selectedModuleId;

      nextStatRecord = {
        profileId: currentProfile.id,
        exerciseId: meta.exerciseId,
        moduleId: resolvedModId,
        skill: meta.skill,
        grammarTag: meta.grammarTag,
        attempts: (existingStat?.attempts ?? 0) + 1,
        firstTryCorrect:
          (existingStat?.firstTryCorrect ?? 0) + (isCorrectFirstTry ? 1 : 0),
        wrongCount: (existingStat?.wrongCount ?? 0) + (isCorrectFirstTry ? 0 : 1),
        lastAttemptAt: now,
        lastWrongAt: isCorrectFirstTry ? existingStat?.lastWrongAt : now,
        needsReview: !isCorrectFirstTry,
      };
      nextExerciseStats = {
        ...exerciseStats,
        [meta.exerciseId]: nextStatRecord,
      };
    }

    if (db) {
      await Promise.all([
        db.profiles.put(updatedProfile),
        ...(nextStatRecord ? [db.exerciseStats.put(nextStatRecord)] : []),
      ]);
    }

    set({
      currentProfile: updatedProfile,
      profiles: profiles.map((p) =>
        p.id === updatedProfile.id ? updatedProfile : p
      ),
      streakDays: nextStreakDays,
      totalExercisesSolved,
      correctFirstTryCount,
      notificationSettings: nextNotif,
      exerciseStats: nextExerciseStats,
    });
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },

  logInterferenceError: async (tag, exerciseId, userInput) => {
    const { currentProfile } = get();
    if (!currentProfile) return;

    const entry: InterferenceErrorLog = {
      profileId: currentProfile.id,
      tag,
      exerciseId,
      userInput,
      timestamp: Date.now(),
    };
    if (db) {
      await db.interferenceLogs.add(entry);
    }
    set((state) => ({
      interferenceLogs: [entry, ...state.interferenceLogs].slice(0, 50),
    }));
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },

  reviewSrsCard: async (vocabId, rating) => {
    const { srsCards, currentProfile } = get();
    const current =
      srsCards[vocabId] ??
      (currentProfile
        ? createInitialSrsCard(vocabId, 'mod-a0-01', currentProfile.id)
        : undefined);
    if (!current) return;

    const updated = scheduleNextReview(current, rating);

    if (db) {
      await db.srsCards.put(updated);
    }
    set((state) => ({
      srsCards: {
        ...state.srsCards,
        [vocabId]: updated,
      },
    }));
    scheduleDebouncedCloudSync(() => get().refreshActiveProfileInPlace());
  },
}));
