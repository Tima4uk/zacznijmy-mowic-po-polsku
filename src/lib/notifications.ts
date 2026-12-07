import { isCardReviewed, SrsCardState } from './srs';

export interface DailyProgressRecord {
  exercisesDone: number;
  goal: number;
}

export interface NotificationSettings {
  enabled: boolean;
  reminderTime: string; // HH:MM, e.g. '19:00'
  dailyGoalExercises: number; // e.g. 5, 10, 15, 20
  lastNotifiedDate: string; // YYYY-MM-DD
  todayDate: string; // YYYY-MM-DD
  todayExercisesDone: number;
  dailyHistory: Record<string, DailyProgressRecord>;
  lastActivityDate: string; // YYYY-MM-DD последнего дня с >= 1 решённым упражнением
  dismissedBannerDate: string; // YYYY-MM-DD последнего скрытия баннера
}

export interface ProgressAlertItem {
  id: string;
  type:
    | 'missed_days'
    | 'yesterday_missed'
    | 'daily_goal'
    | 'srs_due'
    | 'streak_saved'
    | 'interference_review';
  severity: 'urgent' | 'info' | 'success';
  titleRu: string;
  bodyRu: string;
  actionLabelRu?: string;
  actionTarget?: 'lesson' | 'srs_dictation' | 'srs_spelling' | 'srs_context';
}

export type DayActivityStatus =
  | 'completed'
  | 'partial'
  | 'missed'
  | 'today_pending'
  | 'inactive';

export interface DailyActivityDay {
  date: string;
  weekdayRu: string;
  exercisesDone: number;
  goal: number;
  status: DayActivityStatus;
  isToday: boolean;
}

export interface MissedProgressSummary {
  todayIso: string;
  yesterdayIso: string;
  missedConsecutiveDays: number;
  yesterdayExercisesDone: number;
  yesterdayGoal: number;
  yesterdayShortfall: number;
  todayExercisesDone: number;
  todayGoal: number;
  todayRemaining: number;
  dueSrsCount: number;
  newSrsCount: number;
  isStreakAtRiskToday: boolean;
  isPastReminderTime: boolean;
  hasMissedProgress: boolean;
  missedDaysLast7: number;
  badgeCount: number;
  last7Days: DailyActivityDay[];
}

export interface ProgressSnapshot {
  profileId: string;
  basePath: string;
  enabled: boolean;
  reminderTime: string;
  dailyGoalExercises: number;
  todayDate: string;
  todayExercisesDone: number;
  lastActivityDate: string;
  lastNotifiedDate: string;
  streakDays: number;
  dueSrsCount: number;
  updatedAt: number;
}

interface TemporalPlainDateLike {
  toString(): string;
  since(
    other: TemporalPlainDateLike,
    options?: { largestUnit?: string }
  ): { days: number };
  add(duration: { days: number }): TemporalPlainDateLike;
}

interface TemporalNamespaceLike {
  Now?: {
    plainDateISO?: () => TemporalPlainDateLike;
  };
  PlainDate?: {
    from: (isoDate: string) => TemporalPlainDateLike;
  };
}

function getNativeTemporal(): TemporalNamespaceLike | undefined {
  return (globalThis as unknown as { Temporal?: TemporalNamespaceLike })
    .Temporal;
}

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const SHORT_WEEKDAYS_RU = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'] as const;
const META_CACHE_NAME = 'po-polsku-meta-v1';
const STORAGE_PREFIX = 'polish_notif_settings_';
const HISTORY_KEEP_DAYS = 14;

function parseIsoParts(
  isoDate: string
): { year: number; month: number; day: number } | null {
  const match = ISO_DATE_RE.exec(isoDate);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function isValidIsoDate(value: string): boolean {
  return parseIsoParts(value) !== null;
}

function formatUtcDateParts(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayIsoDate(nowDate?: Date): string {
  if (!nowDate) {
    const temporal = getNativeTemporal();
    const plainDate = temporal?.Now?.plainDateISO?.();
    if (plainDate) {
      return plainDate.toString();
    }
  }
  const d = nowDate ?? new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function diffCalendarDays(fromIso: string, toIso: string): number {
  const fromParts = parseIsoParts(fromIso);
  const toParts = parseIsoParts(toIso);
  if (!fromParts || !toParts) return 0;

  const temporal = getNativeTemporal();
  if (temporal?.PlainDate?.from) {
    try {
      const fromPlain = temporal.PlainDate.from(fromIso);
      const toPlain = temporal.PlainDate.from(toIso);
      return toPlain.since(fromPlain, { largestUnit: 'day' }).days;
    } catch {
      // Fallback below
    }
  }

  const utcFrom = Date.UTC(fromParts.year, fromParts.month - 1, fromParts.day);
  const utcTo = Date.UTC(toParts.year, toParts.month - 1, toParts.day);
  return Math.round((utcTo - utcFrom) / 86_400_000);
}

export function shiftCalendarDays(isoDate: string, deltaDays: number): string {
  const parts = parseIsoParts(isoDate);
  if (!parts) return isoDate;

  const temporal = getNativeTemporal();
  if (temporal?.PlainDate?.from) {
    try {
      return temporal.PlainDate.from(isoDate).add({ days: deltaDays }).toString();
    } catch {
      // Fallback below
    }
  }

  const shifted = new Date(
    Date.UTC(parts.year, parts.month - 1, parts.day + deltaDays)
  );
  return formatUtcDateParts(shifted);
}

export function getShortWeekdayRu(isoDate: string): string {
  const parts = parseIsoParts(isoDate);
  if (!parts) return '';
  const dayIdx = new Date(Date.UTC(parts.year, parts.month - 1, parts.day)).getUTCDay();
  return SHORT_WEEKDAYS_RU[dayIdx] ?? '';
}

export function formatRuDays(count: number): string {
  const abs = Math.abs(Math.trunc(count));
  const mod100 = abs % 100;
  const mod10 = abs % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} дней`;
  if (mod10 === 1) return `${count} день`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} дня`;
  return `${count} дней`;
}

function maxIsoDate(a: string, b: string): string {
  if (!isValidIsoDate(a)) return isValidIsoDate(b) ? b : '';
  if (!isValidIsoDate(b)) return a;
  return a >= b ? a : b;
}

function minIsoDate(a: string, b: string): string {
  if (!isValidIsoDate(a)) return isValidIsoDate(b) ? b : '';
  if (!isValidIsoDate(b)) return a;
  return a <= b ? a : b;
}

export function pruneDailyHistory(
  history: Record<string, DailyProgressRecord>,
  todayIso: string,
  keepDays = HISTORY_KEEP_DAYS
): Record<string, DailyProgressRecord> {
  const cutoff = shiftCalendarDays(todayIso, -(Math.max(1, keepDays) - 1));
  const next: Record<string, DailyProgressRecord> = {};
  for (const [date, record] of Object.entries(history)) {
    if (
      isValidIsoDate(date) &&
      date >= cutoff &&
      date <= todayIso &&
      record &&
      typeof record.exercisesDone === 'number'
    ) {
      next[date] = {
        exercisesDone: Math.max(0, record.exercisesDone),
        goal: Math.max(1, record.goal || 10),
      };
    }
  }
  return next;
}

export function getDefaultNotificationSettings(
  today = getTodayIsoDate()
): NotificationSettings {
  return {
    enabled: false,
    reminderTime: '19:00',
    dailyGoalExercises: 10,
    lastNotifiedDate: '',
    todayDate: today,
    todayExercisesDone: 0,
    dailyHistory: {},
    lastActivityDate: '',
    dismissedBannerDate: '',
  };
}

export function normalizeSettingsForToday(
  settings: NotificationSettings,
  today = getTodayIsoDate()
): NotificationSettings {
  const baseHistory: Record<string, DailyProgressRecord> = {
    ...(settings.dailyHistory ?? {}),
  };
  let lastActivityDate = isValidIsoDate(settings.lastActivityDate)
    ? settings.lastActivityDate
    : '';
  const dismissedBannerDate = settings.dismissedBannerDate ?? '';

  if (settings.todayDate && settings.todayDate !== today) {
    if (isValidIsoDate(settings.todayDate) && settings.todayExercisesDone > 0) {
      const prevExisting = baseHistory[settings.todayDate];
      baseHistory[settings.todayDate] = {
        exercisesDone: Math.max(
          settings.todayExercisesDone,
          prevExisting?.exercisesDone ?? 0
        ),
        goal: prevExisting?.goal ?? settings.dailyGoalExercises,
      };
      lastActivityDate = maxIsoDate(lastActivityDate, settings.todayDate);
    }

    const pruned = pruneDailyHistory(baseHistory, today);
    const todayRecord = pruned[today];
    return {
      ...settings,
      todayDate: today,
      todayExercisesDone: todayRecord?.exercisesDone ?? 0,
      dailyHistory: pruned,
      lastActivityDate,
      dismissedBannerDate,
    };
  }

  let nextHistory = baseHistory;
  if (settings.todayExercisesDone > 0 && isValidIsoDate(today)) {
    const existingToday = baseHistory[today];
    if (!existingToday || existingToday.exercisesDone < settings.todayExercisesDone) {
      nextHistory = pruneDailyHistory(
        {
          ...baseHistory,
          [today]: {
            exercisesDone: Math.max(
              settings.todayExercisesDone,
              existingToday?.exercisesDone ?? 0
            ),
            goal: existingToday?.goal ?? settings.dailyGoalExercises,
          },
        },
        today
      );
    }
    lastActivityDate = maxIsoDate(lastActivityDate, today);
  }

  if (
    nextHistory === settings.dailyHistory &&
    lastActivityDate === settings.lastActivityDate &&
    dismissedBannerDate === settings.dismissedBannerDate &&
    settings.todayDate === today
  ) {
    return settings;
  }

  return {
    ...settings,
    todayDate: today,
    dailyHistory: nextHistory,
    lastActivityDate,
    dismissedBannerDate,
  };
}

export function loadNotificationSettings(
  profileId: string,
  today = getTodayIsoDate()
): NotificationSettings {
  if (typeof window === 'undefined') {
    return getDefaultNotificationSettings(today);
  }
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${profileId}`);
    if (!raw) return getDefaultNotificationSettings(today);
    const parsed = JSON.parse(raw) as Partial<NotificationSettings>;
    const defaults = getDefaultNotificationSettings(today);
    const merged: NotificationSettings = {
      ...defaults,
      ...parsed,
      dailyHistory: parsed.dailyHistory ? { ...parsed.dailyHistory } : {},
      lastActivityDate:
        typeof parsed.lastActivityDate === 'string' ? parsed.lastActivityDate : '',
      dismissedBannerDate:
        typeof parsed.dismissedBannerDate === 'string'
          ? parsed.dismissedBannerDate
          : '',
    };
    return normalizeSettingsForToday(merged, today);
  } catch {
    return getDefaultNotificationSettings(today);
  }
}

export function saveNotificationSettings(
  profileId: string,
  settings: NotificationSettings
): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${profileId}`, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

export function deleteNotificationSettings(profileId: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(`${STORAGE_PREFIX}${profileId}`);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Честный расчёт серии при открытии приложения:
 * день никогда не засчитывается просто за визит (только за реальные упражнения).
 * Если пропущен >= 1 полный календарный день (gap > 1), серия сбрасывается в 0.
 */
export function computeStreakOnOpen(params: {
  storedStreakDays: number;
  lastActivityDate: string;
  profileLastActiveDate?: string;
  totalExercisesSolved: number;
  todayIso?: string;
}): number {
  const {
    storedStreakDays,
    lastActivityDate,
    profileLastActiveDate,
    totalExercisesSolved,
    todayIso = getTodayIsoDate(),
  } = params;

  const effectiveLast = isValidIsoDate(lastActivityDate)
    ? lastActivityDate
    : totalExercisesSolved > 0 &&
      profileLastActiveDate &&
      isValidIsoDate(profileLastActiveDate)
    ? profileLastActiveDate
    : '';

  if (!effectiveLast) {
    return 0;
  }

  const gap = diffCalendarDays(effectiveLast, todayIso);
  if (gap > 1) {
    return 0;
  }
  if (gap < 0) {
    return Math.max(0, storedStreakDays);
  }
  return Math.max(1, storedStreakDays);
}

/**
 * Обновление серии при выполнении упражнения:
 * - если сегодня уже решали (gap === 0) — серия сохраняется;
 * - если вчера решали (gap === 1) — серия увеличивается на +1;
 * - иначе (первый раз или после пропуска) — начинается новая серия 1 дн.
 */
export function computeStreakOnExercise(params: {
  currentStreakDays: number;
  prevActivityDate: string;
  todayIso?: string;
}): number {
  const { currentStreakDays, prevActivityDate, todayIso = getTodayIsoDate() } = params;
  if (!isValidIsoDate(prevActivityDate)) {
    return 1;
  }
  const gap = diffCalendarDays(prevActivityDate, todayIso);
  if (gap === 0) {
    return Math.max(1, currentStreakDays);
  }
  if (gap === 1) {
    return Math.max(1, currentStreakDays) + 1;
  }
  return 1;
}

/**
 * Подсчитывает карточки SRS, у которых подошёл срок повторения (dueTimestamp <= now)
 * и которые уже хотя бы раз просматривались учеником (isCardReviewed: repetitions > 0, lapses > 0 или lastReviewedAt).
 */
export function countDueSrsCards(
  srsCards: Record<string, SrsCardState>,
  now = Date.now()
): { dueReviewedCount: number; newUnseenCount: number } {
  let dueReviewedCount = 0;
  let newUnseenCount = 0;

  for (const card of Object.values(srsCards)) {
    if (!isCardReviewed(card)) {
      newUnseenCount++;
    } else if (card.dueTimestamp <= now) {
      dueReviewedCount++;
    }
  }

  return { dueReviewedCount, newUnseenCount };
}

export function isReminderTimeReached(
  reminderTime: string,
  nowDate = new Date()
): boolean {
  const [targetHourStr, targetMinStr] = reminderTime.split(':');
  const targetHour = Number(targetHourStr);
  const targetMin = Number(targetMinStr);
  if (
    Number.isNaN(targetHour) ||
    Number.isNaN(targetMin) ||
    targetHour < 0 ||
    targetHour > 23 ||
    targetMin < 0 ||
    targetMin > 59
  ) {
    return false;
  }

  const currentMinutes = nowDate.getHours() * 60 + nowDate.getMinutes();
  const targetMinutes = targetHour * 60 + targetMin;
  return currentMinutes >= targetMinutes;
}

/**
 * Рассчитывает сводку пропущенного прогресса и 7-дневный мини-календарь активности.
 */
export function computeMissedProgressSummary(params: {
  settings: NotificationSettings;
  streakDays: number;
  srsCards: Record<string, SrsCardState>;
  nowDate?: Date;
  totalExercisesSolved?: number;
  profileLastActiveDate?: string;
  profileCreatedAt?: number;
}): MissedProgressSummary {
  const {
    settings,
    streakDays,
    srsCards,
    nowDate = new Date(),
    totalExercisesSolved,
    profileLastActiveDate,
    profileCreatedAt,
  } = params;

  const todayIso = getTodayIsoDate(nowDate);
  const normalized = normalizeSettingsForToday(settings, todayIso);
  const yesterdayIso = shiftCalendarDays(todayIso, -1);

  const priorActiveDates: string[] = [];
  for (const [date, rec] of Object.entries(normalized.dailyHistory)) {
    if (isValidIsoDate(date) && date < todayIso && rec.exercisesDone > 0) {
      priorActiveDates.push(date);
    }
  }
  if (
    isValidIsoDate(normalized.lastActivityDate) &&
    normalized.lastActivityDate < todayIso
  ) {
    priorActiveDates.push(normalized.lastActivityDate);
  }
  if (
    (totalExercisesSolved ?? 0) > 0 &&
    profileLastActiveDate &&
    isValidIsoDate(profileLastActiveDate) &&
    profileLastActiveDate < todayIso
  ) {
    priorActiveDates.push(profileLastActiveDate);
  }

  let lastActiveBeforeToday = '';
  for (const date of priorActiveDates) {
    lastActiveBeforeToday = maxIsoDate(lastActiveBeforeToday, date);
  }

  const hasPriorActivity = Boolean(lastActiveBeforeToday);
  const missedConsecutiveDays = lastActiveBeforeToday
    ? Math.max(0, diffCalendarDays(lastActiveBeforeToday, yesterdayIso))
    : 0;

  const yesterdayRec = normalized.dailyHistory[yesterdayIso];
  const yesterdayExercisesDone = yesterdayRec?.exercisesDone ?? 0;
  const yesterdayGoal = yesterdayRec?.goal ?? normalized.dailyGoalExercises;
  const yesterdayShortfall = hasPriorActivity
    ? Math.max(0, yesterdayGoal - yesterdayExercisesDone)
    : 0;

  const todayExercisesDone = normalized.todayExercisesDone;
  const todayGoal = Math.max(1, normalized.dailyGoalExercises);
  const todayRemaining = Math.max(0, todayGoal - todayExercisesDone);

  const isStreakAtRiskToday =
    streakDays > 0 &&
    todayExercisesDone === 0 &&
    lastActiveBeforeToday === yesterdayIso;

  const { dueReviewedCount: dueSrsCount, newUnseenCount: newSrsCount } =
    countDueSrsCards(srsCards, nowDate.getTime());

  let earliestKnownDate = todayIso;
  if (profileCreatedAt && Number.isFinite(profileCreatedAt)) {
    const createdIso = getTodayIsoDate(new Date(profileCreatedAt));
    if (isValidIsoDate(createdIso)) {
      earliestKnownDate = minIsoDate(earliestKnownDate, createdIso);
    }
  }
  for (const date of priorActiveDates) {
    earliestKnownDate = minIsoDate(earliestKnownDate, date);
  }
  if (isValidIsoDate(normalized.lastActivityDate)) {
    earliestKnownDate = minIsoDate(earliestKnownDate, normalized.lastActivityDate);
  }

  const last7Days: DailyActivityDay[] = [];
  for (let offset = -6; offset <= 0; offset++) {
    const date = shiftCalendarDays(todayIso, offset);
    const weekdayRu = getShortWeekdayRu(date);
    const isToday = offset === 0;

    if (isToday) {
      const status: DayActivityStatus =
        todayExercisesDone >= todayGoal
          ? 'completed'
          : todayExercisesDone > 0
          ? 'partial'
          : 'today_pending';
      last7Days.push({
        date,
        weekdayRu,
        exercisesDone: todayExercisesDone,
        goal: todayGoal,
        status,
        isToday: true,
      });
      continue;
    }

    const rec = normalized.dailyHistory[date];
    const done =
      rec?.exercisesDone ??
      (date === lastActiveBeforeToday && !rec && hasPriorActivity ? 1 : 0);
    const goal = rec?.goal ?? todayGoal;

    let status: DayActivityStatus;
    if (!rec && date !== lastActiveBeforeToday && date < earliestKnownDate) {
      status = 'inactive';
    } else if (done >= goal) {
      status = 'completed';
    } else if (done > 0) {
      status = 'partial';
    } else {
      status = 'missed';
    }

    last7Days.push({
      date,
      weekdayRu,
      exercisesDone: done,
      goal,
      status,
      isToday: false,
    });
  }

  const missedDaysLast7 = last7Days.filter((d) => d.status === 'missed').length;
  const isPastReminderTime = isReminderTimeReached(normalized.reminderTime, nowDate);

  const dailyUrgency =
    todayRemaining > 0 &&
    (missedConsecutiveDays > 0 ||
      yesterdayShortfall > 0 ||
      isStreakAtRiskToday ||
      (normalized.enabled && isPastReminderTime));

  const hasMissedProgress = dailyUrgency || dueSrsCount > 0;
  const badgeCount = (dailyUrgency ? 1 : 0) + (dueSrsCount > 0 ? 1 : 0);

  return {
    todayIso,
    yesterdayIso,
    missedConsecutiveDays,
    yesterdayExercisesDone,
    yesterdayGoal,
    yesterdayShortfall,
    todayExercisesDone,
    todayGoal,
    todayRemaining,
    dueSrsCount,
    newSrsCount,
    isStreakAtRiskToday,
    isPastReminderTime,
    hasMissedProgress,
    missedDaysLast7,
    badgeCount,
    last7Days,
  };
}

/**
 * Формирует список умных уведомлений для поддержания ежедневного прогресса.
 */
export function computeProgressAlerts(params: {
  settings: NotificationSettings;
  streakDays: number;
  srsCards: Record<string, SrsCardState>;
  interferenceErrorsCount: number;
  now?: number;
  nowDate?: Date;
  totalExercisesSolved?: number;
  profileLastActiveDate?: string;
  profileCreatedAt?: number;
}): ProgressAlertItem[] {
  const {
    settings,
    streakDays,
    srsCards,
    interferenceErrorsCount,
    now,
    nowDate,
    totalExercisesSolved,
    profileLastActiveDate,
    profileCreatedAt,
  } = params;

  const effectiveDate = nowDate ?? (now !== undefined ? new Date(now) : new Date());
  const summary = computeMissedProgressSummary({
    settings,
    streakDays,
    srsCards,
    nowDate: effectiveDate,
    totalExercisesSolved,
    profileLastActiveDate,
    profileCreatedAt,
  });

  const alerts: ProgressAlertItem[] = [];

  if (summary.missedConsecutiveDays > 0 && summary.todayRemaining > 0) {
    alerts.push({
      id: 'alert-missed-days',
      type: 'missed_days',
      severity: 'urgent',
      titleRu: `📉 Пропущено ${formatRuDays(summary.missedConsecutiveDays)} подряд — пора вернуться!`,
      bodyRu: `Ударная серия прервалась, до сегодняшней цели осталось ${summary.todayRemaining} упр.${
        summary.dueSrsCount > 0
          ? ` Накопилось ${summary.dueSrsCount} сл. к повторению SRS.`
          : ''
      }`,
      actionLabelRu: 'Вернуться: слова на слух →',
      actionTarget: 'srs_dictation',
    });
  } else if (summary.yesterdayShortfall > 0 && summary.todayRemaining > 0) {
    alerts.push({
      id: 'alert-yesterday-missed',
      type: 'yesterday_missed',
      severity: 'urgent',
      titleRu: `⏳ Вчера не хватило ${summary.yesterdayShortfall} упр. до дневной цели (${summary.yesterdayExercisesDone}/${summary.yesterdayGoal})`,
      bodyRu: `Сегодня осталось ${summary.todayRemaining} упр., чтобы закрыть норму и удержать темп${
        summary.isStreakAtRiskToday ? ` (серия ${streakDays} дн. ждёт вас!)` : '.'
      }`,
      actionLabelRu: 'Закрыть цель сегодня →',
      actionTarget: 'srs_dictation',
    });
  }

  if (summary.todayRemaining > 0) {
    alerts.push({
      id: 'alert-daily-goal',
      type: 'daily_goal',
      severity: summary.todayExercisesDone === 0 ? 'urgent' : 'info',
      titleRu:
        summary.todayExercisesDone === 0
          ? streakDays > 0
            ? `🔥 Поддержите серию ${streakDays} дн. — начните занятие сегодня!`
            : `🎯 Начните сегодняшнее занятие (${summary.todayGoal} упр.)`
          : `🎯 До дневной цели осталось ${summary.todayRemaining} упр. (${summary.todayExercisesDone}/${summary.todayGoal})`,
      bodyRu:
        summary.todayExercisesDone === 0
          ? `Регулярность — главный секрет сдачи экзамена B1/B2. Выполните ${summary.todayGoal} коротких заданий или пропишите десяток слов.`
          : `Вы уже выполнили ${summary.todayExercisesDone} из ${summary.todayGoal} упражнений на сегодня. Ещё немного до 100% дневной нормы!`,
      actionLabelRu: 'Тренировать слова на слух →',
      actionTarget: 'srs_dictation',
    });
  } else {
    alerts.push({
      id: 'alert-daily-goal-done',
      type: 'streak_saved',
      severity: 'success',
      titleRu: `✅ Дневная цель выполнена (${summary.todayExercisesDone}/${summary.todayGoal} упр.)!`,
      bodyRu: `Отличная работа! Ваша ударная серия (${streakDays} дн.) защищена. Можете закрепить успех в квесте или отдохнуть до завтра.`,
    });
  }

  if (summary.dueSrsCount > 0) {
    alerts.push({
      id: 'alert-srs-due',
      type: 'srs_due',
      severity: 'urgent',
      titleRu: `⏰ Пора освежить в памяти: ${summary.dueSrsCount} сл. по расписанию SRS`,
      bodyRu:
        'Интервальный алгоритм определил, что эти слова сейчас находятся на грани забывания. Пропишите их по памяти или на слух.',
      actionLabelRu: 'Прописать слова (RU → PL) →',
      actionTarget: 'srs_spelling',
    });
  } else if (summary.newSrsCount > 0) {
    alerts.push({
      id: 'alert-srs-new',
      type: 'srs_due',
      severity: 'info',
      titleRu: `📚 Доступно ${summary.newSrsCount} новых слов для расширения словарного запаса`,
      bodyRu:
        'Возьмите порцию из 10 новых слов в режиме аудиодиктанта или правописания, чтобы продвинуться к уровню B1/B2.',
      actionLabelRu: 'Открыть тренажёр слов →',
      actionTarget: 'srs_spelling',
    });
  }

  if (interferenceErrorsCount > 0) {
    alerts.push({
      id: 'alert-interference',
      type: 'interference_review',
      severity: 'info',
      titleRu: `⚠️ Зафиксировано калек и ловушек: ${interferenceErrorsCount}`,
      bodyRu:
        'Загляните в Радар калек или потренируйте пакет «Ложные друзья переводчика», чтобы не допустить эти ошибки на экзамене.',
      actionLabelRu: 'Морфология в контексте →',
      actionTarget: 'srs_context',
    });
  }

  return alerts;
}

export function buildScheduledNotificationMessage(
  summary: MissedProgressSummary,
  streakDays: number
): { title: string; body: string } {
  let title = `🦉 Czas na polski! Серия: ${streakDays} дн.`;
  if (summary.missedConsecutiveDays > 0) {
    title = `📉 Пропущено ${formatRuDays(summary.missedConsecutiveDays)} подряд! Пора вернуться к польскому`;
  } else if (summary.yesterdayShortfall > 0 && summary.todayRemaining > 0) {
    title = `⏳ Вчера не хватило ${summary.yesterdayShortfall} упр. • Серия: ${streakDays} дн.`;
  }

  const parts: string[] = [];
  if (summary.todayRemaining > 0) {
    parts.push(`Осталось на сегодня: ${summary.todayRemaining} упр.`);
  } else {
    parts.push(`Дневная цель закрыта (${summary.todayExercisesDone}/${summary.todayGoal})`);
  }
  if (summary.dueSrsCount > 0) {
    parts.push(`Повторить SRS: ${summary.dueSrsCount} сл.`);
  }

  return {
    title,
    body: parts.join(' • '),
  };
}

/**
 * Проверяет, наступило ли время ежедневного напоминания (ЧЧ:ММ) сегодня.
 */
export function shouldTriggerScheduledNotification(
  settings: NotificationSettings,
  nowDate = new Date()
): boolean {
  if (!settings.enabled) return false;
  const todayIso = getTodayIsoDate(nowDate);
  if (settings.lastNotifiedDate === todayIso) return false;
  const normalized = normalizeSettingsForToday(settings, todayIso);
  if (normalized.todayExercisesDone >= normalized.dailyGoalExercises) return false;

  return isReminderTimeReached(normalized.reminderTime, nowDate);
}

export async function requestBrowserNotificationPermission(): Promise<
  NotificationPermission | 'unsupported'
> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  if (Notification.permission === 'granted') {
    return 'granted';
  }
  return await Notification.requestPermission();
}

export async function sendStudyNotification(
  title: string,
  body: string,
  tag = 'polish-study-reminder'
): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const icon = `${basePath}/icon-192.png`;

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, {
          body,
          icon,
          badge: icon,
          tag,
          data: { url: `${basePath}/` },
        });
        return true;
      }
    } catch {
      // Fall back to Window Notification below
    }
  }

  try {
    new Notification(title, {
      body,
      icon,
      tag,
    });
    return true;
  } catch {
    return false;
  }
}

export async function syncProgressSnapshotToSw(
  snapshot: ProgressSnapshot
): Promise<void> {
  if (typeof window === 'undefined') return;

  if ('caches' in window) {
    try {
      const cache = await caches.open(META_CACHE_NAME);
      const snapshotUrl = `${window.location.origin}${snapshot.basePath}/__progress_snapshot.json`;
      await cache.put(
        snapshotUrl,
        new Response(JSON.stringify(snapshot), {
          headers: { 'Content-Type': 'application/json' },
        })
      );
    } catch {
      // Ignore cache write failures
    }
  }

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      reg?.active?.postMessage({
        type: 'SYNC_PROGRESS_SNAPSHOT',
        snapshot,
      });
    } catch {
      // Ignore SW messaging failures
    }
  }
}

interface PeriodicSyncManagerLike {
  register(tag: string, options?: { minInterval?: number }): Promise<void>;
  unregister(tag: string): Promise<void>;
}

interface SwRegistrationWithPeriodicSync extends ServiceWorkerRegistration {
  periodicSync?: PeriodicSyncManagerLike;
}

export async function registerPeriodicProgressSync(): Promise<
  'registered' | 'denied' | 'unsupported'
> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return 'unsupported';
  }
  try {
    const reg = (await navigator.serviceWorker.ready) as SwRegistrationWithPeriodicSync;
    if (!reg.periodicSync) {
      return 'unsupported';
    }
    if ('permissions' in navigator && typeof navigator.permissions.query === 'function') {
      try {
        const perm = await navigator.permissions.query({
          name: 'periodic-background-sync' as PermissionName,
        });
        if (perm.state === 'denied') {
          return 'denied';
        }
      } catch {
        // Browsers may reject unknown permission names even when periodicSync exists
      }
    }
    await reg.periodicSync.register('daily-progress-check', {
      minInterval: 12 * 60 * 60 * 1000,
    });
    return 'registered';
  } catch {
    return 'unsupported';
  }
}

export async function unregisterPeriodicProgressSync(): Promise<void> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }
  try {
    const reg = (await navigator.serviceWorker.getRegistration()) as
      | SwRegistrationWithPeriodicSync
      | undefined;
    await reg?.periodicSync?.unregister('daily-progress-check');
  } catch {
    // Ignore errors
  }
}

interface NavigatorWithBadging {
  setAppBadge?: (contents?: number) => Promise<void>;
  clearAppBadge?: () => Promise<void>;
}

export async function updateAppBadge(count: number): Promise<void> {
  if (typeof navigator === 'undefined') return;
  const nav = navigator as unknown as NavigatorWithBadging;
  try {
    if (count > 0 && typeof nav.setAppBadge === 'function') {
      await nav.setAppBadge(count);
    } else if (count <= 0 && typeof nav.clearAppBadge === 'function') {
      await nav.clearAppBadge();
    }
  } catch {
    // Ignore unsupported platform errors
  }
}

export function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function readCloudSyncMeta(): {
  enabled: boolean;
  syncKey: string;
  apiBase: string;
} {
  const fallbackBase = process.env.NEXT_PUBLIC_BASE_PATH || '';
  if (typeof window === 'undefined') {
    return { enabled: false, syncKey: '', apiBase: fallbackBase };
  }
  try {
    const raw = localStorage.getItem('polish_cloud_sync_v1');
    if (!raw) return { enabled: false, syncKey: '', apiBase: fallbackBase };
    const parsed = JSON.parse(raw) as {
      enabled?: boolean;
      syncKey?: string;
      serverUrl?: string;
    };
    const customUrl = typeof parsed.serverUrl === 'string' ? parsed.serverUrl.trim() : '';
    return {
      enabled: Boolean(parsed.enabled),
      syncKey: typeof parsed.syncKey === 'string' ? parsed.syncKey : '',
      apiBase: customUrl ? customUrl.replace(/\/+$/, '') : fallbackBase,
    };
  } catch {
    return { enabled: false, syncKey: '', apiBase: fallbackBase };
  }
}

export async function syncServerWebPushSubscription(params: {
  profileId: string;
  profileName?: string;
  settings: NotificationSettings;
  streakDays: number;
  dueSrsCount: number;
  interactiveSubscribe?: boolean;
}): Promise<'subscribed' | 'updated' | 'unsupported' | 'denied' | 'failed'> {
  if (
    typeof window === 'undefined' ||
    !('serviceWorker' in navigator) ||
    !('PushManager' in window)
  ) {
    return 'unsupported';
  }
  if ('Notification' in window && Notification.permission === 'denied') {
    return 'denied';
  }

  const { apiBase, enabled: syncEnabled, syncKey } = readCloudSyncMeta();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 3000);

  try {
    const healthRes = await fetch(`${apiBase}/api/health`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!healthRes.ok) return 'unsupported';
    const health = (await healthRes.json()) as {
      webPush?: boolean;
      vapidPublicKey?: string | null;
    };
    if (!health.webPush || !health.vapidPublicKey) {
      return 'unsupported';
    }

    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    const hadSubscription = Boolean(sub);

    if (!sub) {
      if (!params.interactiveSubscribe) {
        return 'unsupported';
      }
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          health.vapidPublicKey
        ) as BufferSource,
      });
    }

    const tz =
      Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Warsaw';

    const subRes = await fetch(`${apiBase}/api/push/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: sub.toJSON(),
        profileId: params.profileId,
        profileName: params.profileName || '',
        syncKey: syncEnabled ? syncKey.trim() : '',
        timezone: tz,
        reminderTime: params.settings.reminderTime,
        dailyGoalExercises: params.settings.dailyGoalExercises,
        enabled: params.settings.enabled,
        snapshot: {
          todayDate: params.settings.todayDate,
          todayExercisesDone: params.settings.todayExercisesDone,
          lastActivityDate: params.settings.lastActivityDate,
          streakDays: params.streakDays,
          dueSrsCount: params.dueSrsCount,
        },
      }),
    });

    if (!subRes.ok) return 'failed';
    return hadSubscription ? 'updated' : 'subscribed';
  } catch {
    return 'failed';
  } finally {
    window.clearTimeout(timer);
  }
}

export async function unsubscribeServerWebPush(
  profileId?: string
): Promise<void> {
  if (
    typeof window === 'undefined' ||
    !('serviceWorker' in navigator) ||
    !('PushManager' in window)
  ) {
    return;
  }
  try {
    const { apiBase } = readCloudSyncMeta();
    const reg = await navigator.serviceWorker.getRegistration();
    const sub = await reg?.pushManager.getSubscription();
    if (!sub) return;
    const endpoint = sub.endpoint;

    let remainingForEndpoint = 0;
    try {
      const res = await fetch(`${apiBase}/api/push/unsubscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint, profileId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { remainingForEndpoint?: unknown };
        if (typeof data.remainingForEndpoint === 'number') {
          remainingForEndpoint = data.remainingForEndpoint;
        }
      }
    } catch {
      // Ignore errors when offline or no server
    }

    if (!profileId || remainingForEndpoint === 0) {
      await sub.unsubscribe().catch(() => {});
    }
  } catch {
    // Ignore errors when offline or no server
  }
}

export async function sendServerTestWebPush(
  title: string,
  body: string,
  profileId?: string
): Promise<boolean> {
  if (
    typeof window === 'undefined' ||
    !('serviceWorker' in navigator) ||
    !('PushManager' in window)
  ) {
    return false;
  }
  try {
    const { apiBase } = readCloudSyncMeta();
    const reg = await navigator.serviceWorker.getRegistration();
    const sub = await reg?.pushManager.getSubscription();
    if (!sub) return false;
    const res = await fetch(`${apiBase}/api/push/test`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint: sub.endpoint, profileId, title, body }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildDailyReminderIcs(params: {
  reminderTime: string;
  dailyGoalExercises: number;
  appUrl: string;
  startDateIso?: string;
}): string {
  const {
    reminderTime,
    dailyGoalExercises,
    appUrl,
    startDateIso = getTodayIsoDate(),
  } = params;

  const validStart = isValidIsoDate(startDateIso)
    ? startDateIso
    : getTodayIsoDate();

  const [rawH, rawM] = reminderTime.split(':');
  const parsedH = Number(rawH);
  const parsedM = Number(rawM);
  const startH =
    Number.isInteger(parsedH) && parsedH >= 0 && parsedH <= 23 ? parsedH : 19;
  const startM =
    Number.isInteger(parsedM) && parsedM >= 0 && parsedM <= 59 ? parsedM : 0;

  const totalEndMinutes = startH * 60 + startM + 15;
  const endDateIso =
    totalEndMinutes >= 1440 ? shiftCalendarDays(validStart, 1) : validStart;
  const endMinutesInDay = totalEndMinutes % 1440;
  const endH = Math.floor(endMinutesInDay / 60);
  const endM = endMinutesInDay % 60;

  const fmtToken = (iso: string, h: number, m: number) =>
    `${iso.replace(/-/g, '')}T${String(h).padStart(2, '0')}${String(m).padStart(
      2,
      '0'
    )}00`;

  const dtStart = fmtToken(validStart, startH, startM);
  const dtEnd = fmtToken(endDateIso, endH, endM);
  const now = new Date();
  const dtStamp = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(
    2,
    '0'
  )}${String(now.getUTCDate()).padStart(2, '0')}T${String(
    now.getUTCHours()
  ).padStart(2, '0')}${String(now.getUTCMinutes()).padStart(2, '0')}${String(
    now.getUTCSeconds()
  ).padStart(2, '0')}Z`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ZacznijmyMowicPoPolsku//DailyReminder//RU',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:polski-daily-${validStart.replace(/-/g, '')}@zacznijmy-mowic-po-polsku`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    'RRULE:FREQ=DAILY',
    `SUMMARY:${escapeIcsText(`🦉 Польский язык: ${dailyGoalExercises} упражнений`)}`,
    `DESCRIPTION:${escapeIcsText(
      `Ежедневная тренировка польского (цель: ${dailyGoalExercises} упр.) и проверка пропущенного прогресса: ${appUrl}`
    )}`,
    `URL:${appUrl}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText('Время позаниматься польским языком!')}`,
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export function downloadDailyReminderIcs(params: {
  reminderTime: string;
  dailyGoalExercises: number;
  appUrl: string;
}): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const icsContent = buildDailyReminderIcs(params);
  const blob = new Blob([icsContent], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'polski-daily-reminder.ics';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
