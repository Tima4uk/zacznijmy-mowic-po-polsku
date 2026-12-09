import { AppBackupPayload } from '@/lib/backup';
import {
  DailyProgressRecord,
  NotificationSettings,
  getDefaultNotificationSettings,
  getTodayIsoDate,
  isValidIsoDate,
  normalizeSettingsForToday,
} from '@/lib/notifications';

const TOMBSTONE_PRUNE_DAYS_MS = 90 * 24 * 60 * 60 * 1000;
const TOMBSTONE_PRUNE_THRESHOLD = 500;

function mergeTombstones(
  a?: Record<string, number>,
  b?: Record<string, number>,
  nowMs = Date.now()
): Record<string, number> {
  const merged: Record<string, number> = { ...(a ?? {}) };
  for (const [id, ts] of Object.entries(b ?? {})) {
    merged[id] = Math.max(merged[id] ?? 0, ts);
  }
  const entries = Object.entries(merged);
  if (entries.length > TOMBSTONE_PRUNE_THRESHOLD) {
    const cutoff = nowMs - TOMBSTONE_PRUNE_DAYS_MS;
    const pruned: Record<string, number> = {};
    for (const [id, ts] of entries) {
      if (ts >= cutoff) {
        pruned[id] = ts;
      }
    }
    return pruned;
  }
  return merged;
}

function maxIso(a?: string, b?: string): string {
  const va = a && isValidIsoDate(a) ? a : '';
  const vb = b && isValidIsoDate(b) ? b : '';
  if (!va) return vb;
  if (!vb) return va;
  return va >= vb ? va : vb;
}

function resolveLocalIsNewer(localIso: string, remoteIso: string): boolean {
  const localTs = Date.parse(localIso);
  const remoteTs = Date.parse(remoteIso);
  if (Number.isNaN(localTs) && Number.isNaN(remoteTs)) return true;
  if (Number.isNaN(localTs)) return false;
  if (Number.isNaN(remoteTs)) return true;
  return localTs >= remoteTs;
}

function mergeDailyHistoryEntry(
  history: Record<string, DailyProgressRecord>,
  date: string,
  exercisesDone: number,
  goal: number,
  preferIncomingGoal: boolean
): void {
  if (!isValidIsoDate(date)) return;
  const existing = history[date];
  if (!existing) {
    history[date] = {
      exercisesDone: Math.max(0, exercisesDone),
      goal: Math.max(1, goal || 10),
    };
    return;
  }
  history[date] = {
    exercisesDone: Math.max(existing.exercisesDone, exercisesDone),
    goal: preferIncomingGoal
      ? Math.max(1, goal || existing.goal)
      : Math.max(1, existing.goal || goal),
  };
}

/**
 * Бесконфликтное слияние состояния двух устройств (Local-First CRDT-like merge).
 * Сохраняет прогресс с обоих устройств, учитывает tombstones удалений и берёт свежие SRS-оценки.
 */
export function mergeSyncPayloads(
  local: AppBackupPayload,
  remote: AppBackupPayload,
  now = new Date()
): AppBackupPayload {
  const nowMs = now.getTime();
  const todayIso = getTodayIsoDate(now);
  const localIsNewer = resolveLocalIsNewer(local.exportedAt, remote.exportedAt);

  const deletedProfileIds = mergeTombstones(
    local.deletedProfileIds,
    remote.deletedProfileIds,
    nowMs
  );
  const deletedCustomWordIds = mergeTombstones(
    local.deletedCustomWordIds,
    remote.deletedCustomWordIds,
    nowMs
  );

  // 1. Merge profiles
  const profileMap = new Map<string, AppBackupPayload['profiles'][number]>();
  for (const p of [...remote.profiles, ...local.profiles]) {
    const existing = profileMap.get(p.id);
    if (!existing) {
      profileMap.set(p.id, { ...p });
      continue;
    }
    const localProf = localIsNewer ? p : existing;
    const remoteProf = localIsNewer ? existing : p;
    const totalExercisesSolved = Math.max(
      existing.totalExercisesSolved,
      p.totalExercisesSolved
    );
    const correctFirstTryCount = Math.min(
      totalExercisesSolved,
      Math.max(existing.correctFirstTryCount, p.correctFirstTryCount)
    );
    const newerActiveProfile =
      existing.lastActiveDate >= p.lastActiveDate ? existing : p;
    const streakDays =
      existing.lastActiveDate === p.lastActiveDate
        ? Math.max(existing.streakDays, p.streakDays)
        : newerActiveProfile.streakDays;

    profileMap.set(p.id, {
      id: p.id,
      name: localProf.name,
      avatar: localProf.avatar,
      color: localProf.color,
      createdAt: Math.min(existing.createdAt, p.createdAt),
      totalExercisesSolved,
      correctFirstTryCount,
      lastActiveDate: newerActiveProfile.lastActiveDate,
      streakDays,
    });
    void remoteProf;
  }

  let mergedProfiles = Array.from(profileMap.values()).filter((p) => {
    const deletedAt = deletedProfileIds[p.id];
    return deletedAt === undefined || deletedAt < p.createdAt;
  });

  if (mergedProfiles.length === 0) {
    const allCandidates = Array.from(profileMap.values()).sort(
      (a, b) => b.createdAt - a.createdAt
    );
    const fallback = allCandidates[0] ?? local.profiles[0] ?? remote.profiles[0];
    if (fallback) {
      mergedProfiles = [{ ...fallback }];
      delete deletedProfileIds[fallback.id];
    }
  }

  const survivingProfileIds = new Set(mergedProfiles.map((p) => p.id));

  // 2. Merge customWords
  const customWordMap = new Map<string, AppBackupPayload['customWords'][number]>();
  const orderedWords = localIsNewer
    ? [...remote.customWords, ...local.customWords]
    : [...local.customWords, ...remote.customWords];

  for (const cw of orderedWords) {
    if (!survivingProfileIds.has(cw.profileId)) continue;
    const deletedAt = deletedCustomWordIds[cw.id];
    if (deletedAt !== undefined && deletedAt >= cw.createdAt) continue;
    customWordMap.set(cw.id, { ...cw });
  }

  // 3. Merge completedItems
  const completedMap = new Map<string, AppBackupPayload['completedItems'][number]>();
  for (const item of [...remote.completedItems, ...local.completedItems]) {
    if (!survivingProfileIds.has(item.profileId)) continue;
    const key = `${item.profileId}::${item.itemId}`;
    const existing = completedMap.get(key);
    if (!existing) {
      completedMap.set(key, { ...item });
      continue;
    }
    const pickNewerMeta = item.completedAt >= existing.completedAt ? item : existing;
    completedMap.set(key, {
      ...pickNewerMeta,
      scorePercent: Math.max(existing.scorePercent, item.scorePercent),
      completedAt: Math.max(existing.completedAt, item.completedAt),
    });
  }

  // 4. Merge srsCards
  const srsMap = new Map<string, AppBackupPayload['srsCards'][number]>();
  for (const card of [...remote.srsCards, ...local.srsCards]) {
    if (!survivingProfileIds.has(card.profileId)) continue;
    if (
      deletedCustomWordIds[card.vocabId] !== undefined &&
      !customWordMap.has(card.vocabId)
    ) {
      continue;
    }
    const key = `${card.profileId}::${card.vocabId}`;
    const existing = srsMap.get(key);
    if (!existing) {
      srsMap.set(key, { ...card });
      continue;
    }
    const cardTime = card.lastReviewedAt ?? 0;
    const existingTime = existing.lastReviewedAt ?? 0;
    const takeIncoming =
      cardTime !== existingTime
        ? cardTime > existingTime
        : card.repetitions !== existing.repetitions
        ? card.repetitions > existing.repetitions
        : card.intervalDays >= existing.intervalDays;
    srsMap.set(key, takeIncoming ? { ...card } : existing);
  }

  // 5. Merge exerciseStats (skip ephemeral ai-drill-* IDs)
  const statsMap = new Map<
    string,
    NonNullable<AppBackupPayload['exerciseStats']>[number]
  >();
  for (const stat of [
    ...(remote.exerciseStats ?? []),
    ...(local.exerciseStats ?? []),
  ]) {
    if (!survivingProfileIds.has(stat.profileId)) continue;
    if (stat.exerciseId.startsWith('ai-drill-')) continue;
    const key = `${stat.profileId}::${stat.exerciseId}`;
    const existing = statsMap.get(key);
    if (!existing) {
      statsMap.set(key, { ...stat });
      continue;
    }
    const takeIncoming =
      stat.lastAttemptAt !== existing.lastAttemptAt
        ? stat.lastAttemptAt > existing.lastAttemptAt
        : stat.attempts >= existing.attempts;
    statsMap.set(key, takeIncoming ? { ...stat } : existing);
  }

  // Reconcile offline multi-device exercise totals against merged exerciseStats
  const statsTotalsByProfile = new Map<
    string,
    { attempts: number; firstTryCorrect: number }
  >();
  for (const stat of statsMap.values()) {
    const prev = statsTotalsByProfile.get(stat.profileId) ?? {
      attempts: 0,
      firstTryCorrect: 0,
    };
    prev.attempts += stat.attempts;
    prev.firstTryCorrect += stat.firstTryCorrect;
    statsTotalsByProfile.set(stat.profileId, prev);
  }
  for (const profile of mergedProfiles) {
    const totals = statsTotalsByProfile.get(profile.id);
    if (totals) {
      profile.totalExercisesSolved = Math.max(
        profile.totalExercisesSolved,
        totals.attempts
      );
      profile.correctFirstTryCount = Math.min(
        profile.totalExercisesSolved,
        Math.max(profile.correctFirstTryCount, totals.firstTryCorrect)
      );
    }
  }

  // 6. Merge interferenceLogs (keep up to 50 latest per profile)
  const logsByProfile = new Map<
    string,
    Map<string, AppBackupPayload['interferenceLogs'][number]>
  >();
  for (const log of [...remote.interferenceLogs, ...local.interferenceLogs]) {
    if (!survivingProfileIds.has(log.profileId)) continue;
    let bucket = logsByProfile.get(log.profileId);
    if (!bucket) {
      bucket = new Map();
      logsByProfile.set(log.profileId, bucket);
    }
    const dedupKey = `${log.profileId}::${log.exerciseId}::${log.tag}::${log.timestamp}`;
    if (!bucket.has(dedupKey)) {
      bucket.set(dedupKey, { ...log });
    }
  }
  const mergedLogs: AppBackupPayload['interferenceLogs'] = [];
  for (const bucket of logsByProfile.values()) {
    const sorted = Array.from(bucket.values())
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 50);
    mergedLogs.push(...sorted);
  }

  // 7. Merge notificationSettingsByProfile
  const mergedNotifs: Record<string, NotificationSettings> = {};
  for (const profile of mergedProfiles) {
    const a = remote.notificationSettingsByProfile[profile.id];
    const b = local.notificationSettingsByProfile[profile.id];
    const older = localIsNewer ? a : b;
    const newer = localIsNewer ? b : a;
    const base = newer ?? older ?? getDefaultNotificationSettings(todayIso);

    const history: Record<string, DailyProgressRecord> = {};
    for (const [d, rec] of Object.entries(older?.dailyHistory ?? {})) {
      mergeDailyHistoryEntry(history, d, rec.exercisesDone, rec.goal, false);
    }
    if (older?.todayDate && older.todayExercisesDone > 0) {
      mergeDailyHistoryEntry(
        history,
        older.todayDate,
        older.todayExercisesDone,
        older.dailyGoalExercises,
        false
      );
    }
    for (const [d, rec] of Object.entries(newer?.dailyHistory ?? {})) {
      mergeDailyHistoryEntry(history, d, rec.exercisesDone, rec.goal, true);
    }
    if (newer?.todayDate && newer.todayExercisesDone > 0) {
      mergeDailyHistoryEntry(
        history,
        newer.todayDate,
        newer.todayExercisesDone,
        newer.dailyGoalExercises,
        true
      );
    }

    const mergedRaw: NotificationSettings = {
      enabled: base.enabled,
      reminderTime: base.reminderTime,
      dailyGoalExercises: base.dailyGoalExercises,
      lastNotifiedDate: maxIso(a?.lastNotifiedDate, b?.lastNotifiedDate),
      todayDate: todayIso,
      todayExercisesDone: history[todayIso]?.exercisesDone ?? 0,
      dailyHistory: history,
      lastActivityDate: maxIso(a?.lastActivityDate, b?.lastActivityDate),
      dismissedBannerDate: maxIso(
        a?.dismissedBannerDate,
        b?.dismissedBannerDate
      ),
    };
    mergedNotifs[profile.id] = normalizeSettingsForToday(mergedRaw, todayIso);
  }

  // 8. Merge selectedModuleByProfile
  const olderModules = (localIsNewer
    ? remote.selectedModuleByProfile
    : local.selectedModuleByProfile) ?? {};
  const newerModules = (localIsNewer
    ? local.selectedModuleByProfile
    : remote.selectedModuleByProfile) ?? {};
  const mergedModules: Record<string, string> = {};
  for (const [pid, modId] of Object.entries({ ...olderModules, ...newerModules })) {
    if (survivingProfileIds.has(pid)) {
      mergedModules[pid] = modId;
    }
  }

  const activeProfileId =
    local.activeProfileId && survivingProfileIds.has(local.activeProfileId)
      ? local.activeProfileId
      : remote.activeProfileId && survivingProfileIds.has(remote.activeProfileId)
      ? remote.activeProfileId
      : mergedProfiles[0].id;

  return {
    version: 1,
    exportedAt: new Date(nowMs).toISOString(),
    activeProfileId,
    profiles: mergedProfiles,
    completedItems: Array.from(completedMap.values()),
    srsCards: Array.from(srsMap.values()),
    interferenceLogs: mergedLogs,
    customWords: Array.from(customWordMap.values()),
    exerciseStats: Array.from(statsMap.values()),
    notificationSettingsByProfile: mergedNotifs,
    selectedModuleByProfile: mergedModules,
    deletedProfileIds,
    deletedCustomWordIds,
  };
}
