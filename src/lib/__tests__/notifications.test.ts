import { describe, it, expect } from 'vitest';
import {
  getDefaultNotificationSettings,
  normalizeSettingsForToday,
  countDueSrsCards,
  computeProgressAlerts,
  shouldTriggerScheduledNotification,
  diffCalendarDays,
  shiftCalendarDays,
  computeStreakOnOpen,
  computeStreakOnExercise,
  computeMissedProgressSummary,
  buildDailyReminderIcs,
} from '../notifications';

describe('Система уведомлений и поддержания ежедневного прогресса (notifications.ts)', () => {
  it('1. Сбрасывает счётчик упражнений за день (todayExercisesDone) при наступлении нового дня', () => {
    const yesterdaySettings = {
      ...getDefaultNotificationSettings('2026-10-28'),
      todayExercisesDone: 8,
    };

    const normalized = normalizeSettingsForToday(yesterdaySettings, '2026-10-29');
    expect(normalized.todayDate).toBe('2026-10-29');
    expect(normalized.todayExercisesDone).toBe(0);
  });

  it('2. Корректно подсчитывает карточки SRS к повторению и новые карточки', () => {
    const now = 1_700_000_000_000;
    const srsCards = {
      c1: {
        profileId: 'p1',
        vocabId: 'c1',
        moduleId: 'mod-a0-01',
        stage: 'recognition' as const,
        easeFactor: 2.5,
        intervalDays: 1,
        repetitions: 2,
        dueTimestamp: now - 10_000, // Срок подошёл
        lapses: 0,
      },
      c2: {
        profileId: 'p1',
        vocabId: 'c2',
        moduleId: 'mod-a0-01',
        stage: 'production' as const,
        easeFactor: 2.5,
        intervalDays: 6,
        repetitions: 3,
        dueTimestamp: now + 86_400_000, // Ещё не подошёл
        lapses: 0,
      },
      c3: {
        profileId: 'p1',
        vocabId: 'c3',
        moduleId: 'mod-a0-01',
        stage: 'recognition' as const,
        easeFactor: 2.5,
        intervalDays: 0,
        repetitions: 0, // Новая карточка
        dueTimestamp: 0,
        lapses: 0,
      },
      c4: {
        profileId: 'p1',
        vocabId: 'c4',
        moduleId: 'mod-a0-01',
        stage: 'recognition' as const,
        easeFactor: 2.3,
        intervalDays: 1,
        repetitions: 0, // Сброшена при ошибке, но lapses > 0 и срок подошёл
        dueTimestamp: now - 5_000,
        lastReviewedAt: now - 50_000,
        lapses: 1,
      },
    };

    const counts = countDueSrsCards(srsCards, now);
    expect(counts.dueReviewedCount).toBe(2);
    expect(counts.newUnseenCount).toBe(1);
  });

  it('3. Формирует умные уведомления о дневной норме, SRS и ловушках интерференции', () => {
    const settings = {
      ...getDefaultNotificationSettings('2026-10-29'),
      dailyGoalExercises: 10,
      todayExercisesDone: 3,
    };

    const alerts = computeProgressAlerts({
      settings,
      streakDays: 5,
      srsCards: {},
      interferenceErrorsCount: 2,
      nowDate: new Date(2026, 9, 29, 12, 0),
    });

    expect(alerts.some((a) => a.type === 'daily_goal')).toBe(true);
    expect(alerts.some((a) => a.type === 'interference_review')).toBe(true);
  });

  it('4. Срабатывает по расписанию ЧЧ:ММ только если напоминание включено и норма ещё не выполнена', () => {
    const settings = {
      ...getDefaultNotificationSettings('2026-10-29'),
      enabled: true,
      reminderTime: '19:00',
      dailyGoalExercises: 10,
      todayExercisesDone: 4,
    };

    const beforeTime = new Date(2026, 9, 29, 18, 30);
    const afterTime = new Date(2026, 9, 29, 19, 5);

    expect(shouldTriggerScheduledNotification(settings, beforeTime)).toBe(false);
    expect(shouldTriggerScheduledNotification(settings, afterTime)).toBe(true);

    // Если дневная норма уже выполнена — не беспокоим пользователя
    const completedSettings = { ...settings, todayExercisesDone: 10 };
    expect(shouldTriggerScheduledNotification(completedSettings, afterTime)).toBe(false);
  });

  it('5. Календарная арифметика корректно проходит границы месяцев и високосных лет', () => {
    expect(shiftCalendarDays('2024-02-28', 1)).toBe('2024-02-29');
    expect(shiftCalendarDays('2024-02-28', 2)).toBe('2024-03-01');
    expect(shiftCalendarDays('2025-02-28', 1)).toBe('2025-03-01');
    expect(diffCalendarDays('2026-10-28', '2026-11-02')).toBe(5);
  });

  it('6. Архивирует вчерашний прогресс в dailyHistory, обновляет lastActivityDate и очищает старую историю (>14 дн.)', () => {
    const yesterdaySettings = {
      ...getDefaultNotificationSettings('2026-10-28'),
      dailyGoalExercises: 10,
      todayExercisesDone: 7,
      dailyHistory: {
        '2026-10-01': { exercisesDone: 10, goal: 10 }, // старше 14 дней для 2026-10-29
        '2026-10-20': { exercisesDone: 5, goal: 10 },
      },
      lastActivityDate: '2026-10-20',
    };

    const normalized = normalizeSettingsForToday(yesterdaySettings, '2026-10-29');
    expect(normalized.todayDate).toBe('2026-10-29');
    expect(normalized.todayExercisesDone).toBe(0);
    expect(normalized.lastActivityDate).toBe('2026-10-28');
    expect(normalized.dailyHistory['2026-10-28']).toEqual({ exercisesDone: 7, goal: 10 });
    expect(normalized.dailyHistory['2026-10-20']).toEqual({ exercisesDone: 5, goal: 10 });
    expect(normalized.dailyHistory['2026-10-01']).toBeUndefined();
  });

  it('7. Честно считает серию: не начисляет за визит, сбрасывает при пропуске и увеличивает за упражнения', () => {
    // Новый ученик с 0 упражнений -> серия 0
    expect(
      computeStreakOnOpen({
        storedStreakDays: 1,
        lastActivityDate: '',
        totalExercisesSolved: 0,
        todayIso: '2026-10-29',
      })
    ).toBe(0);

    // Открытие на следующий день после активности -> серия остаётся прежней (без +1 за визит)
    expect(
      computeStreakOnOpen({
        storedStreakDays: 4,
        lastActivityDate: '2026-10-28',
        totalExercisesSolved: 25,
        todayIso: '2026-10-29',
      })
    ).toBe(4);

    // Пропущен полный день (27->29) -> сброс в 0
    expect(
      computeStreakOnOpen({
        storedStreakDays: 4,
        lastActivityDate: '2026-10-27',
        totalExercisesSolved: 25,
        todayIso: '2026-10-29',
      })
    ).toBe(0);

    // Первое упражнение на следующий день увеличивает серию на +1, второе в тот же день не дублирует
    expect(
      computeStreakOnExercise({
        currentStreakDays: 4,
        prevActivityDate: '2026-10-28',
        todayIso: '2026-10-29',
      })
    ).toBe(5);
    expect(
      computeStreakOnExercise({
        currentStreakDays: 5,
        prevActivityDate: '2026-10-29',
        todayIso: '2026-10-29',
      })
    ).toBe(5);
  });

  it('8. Рассчитывает сводку пропусков, срочные уведомления и 7-дневный календарь статусов', () => {
    // (a) Новый пользователь без прошлой активности и до времени напоминания
    const brandNew = computeMissedProgressSummary({
      settings: getDefaultNotificationSettings('2026-10-29'),
      streakDays: 0,
      srsCards: {},
      nowDate: new Date(2026, 9, 29, 12, 0),
    });
    expect(brandNew.hasMissedProgress).toBe(false);
    expect(brandNew.missedConsecutiveDays).toBe(0);
    expect(brandNew.yesterdayShortfall).toBe(0);
    expect(brandNew.badgeCount).toBe(0);

    // (b) Пользователь с 2 пропущенными днями подряд (последняя активность 2026-10-26, сегодня 2026-10-29)
    const twoMissedSettings = {
      ...getDefaultNotificationSettings('2026-10-29'),
      dailyGoalExercises: 10,
      todayExercisesDone: 0,
      lastActivityDate: '2026-10-26',
      dailyHistory: {
        '2026-10-26': { exercisesDone: 10, goal: 10 },
      },
    };
    const twoMissedSummary = computeMissedProgressSummary({
      settings: twoMissedSettings,
      streakDays: 0,
      srsCards: {},
      nowDate: new Date(2026, 9, 29, 12, 0),
      profileCreatedAt: new Date(2026, 9, 20, 10, 0).getTime(),
    });
    expect(twoMissedSummary.missedConsecutiveDays).toBe(2);
    expect(twoMissedSummary.hasMissedProgress).toBe(true);
    expect(twoMissedSummary.badgeCount).toBe(1);
    const missedAlerts = computeProgressAlerts({
      settings: twoMissedSettings,
      streakDays: 0,
      srsCards: {},
      interferenceErrorsCount: 0,
      nowDate: new Date(2026, 9, 29, 12, 0),
    });
    expect(missedAlerts[0]?.type).toBe('missed_days');
    expect(missedAlerts[0]?.severity).toBe('urgent');

    // (c) Частично выполненная цель вчера (4/10) + 7-дневный мини-календарь
    const partialYesterdaySettings = {
      ...getDefaultNotificationSettings('2026-10-29'),
      dailyGoalExercises: 10,
      todayExercisesDone: 0,
      lastActivityDate: '2026-10-28',
      dailyHistory: {
        '2026-10-26': { exercisesDone: 10, goal: 10 }, // completed
        '2026-10-28': { exercisesDone: 4, goal: 10 }, // partial
      },
    };
    const partialSummary = computeMissedProgressSummary({
      settings: partialYesterdaySettings,
      streakDays: 3,
      srsCards: {},
      nowDate: new Date(2026, 9, 29, 12, 0),
      profileCreatedAt: new Date(2026, 9, 26, 9, 0).getTime(),
    });
    expect(partialSummary.missedConsecutiveDays).toBe(0);
    expect(partialSummary.yesterdayShortfall).toBe(6);
    expect(partialSummary.isStreakAtRiskToday).toBe(true);
    expect(partialSummary.last7Days.map((d) => d.status)).toEqual([
      'inactive', // 23
      'inactive', // 24
      'inactive', // 25
      'completed', // 26
      'missed', // 27
      'partial', // 28
      'today_pending', // 29
    ]);
    const partialAlerts = computeProgressAlerts({
      settings: partialYesterdaySettings,
      streakDays: 3,
      srsCards: {},
      interferenceErrorsCount: 0,
      nowDate: new Date(2026, 9, 29, 12, 0),
    });
    expect(partialAlerts[0]?.type).toBe('yesterday_missed');

    // (d) Сегодня норма закрыта и нет просроченных SRS -> баннер и бейдж скрыты
    const doneToday = computeMissedProgressSummary({
      settings: {
        ...partialYesterdaySettings,
        todayExercisesDone: 10,
      },
      streakDays: 4,
      srsCards: {},
      nowDate: new Date(2026, 9, 29, 12, 0),
    });
    expect(doneToday.hasMissedProgress).toBe(false);
    expect(doneToday.badgeCount).toBe(0);
  });

  it('9. Генерирует корректный RFC 5545 .ics файл с ежедневным напоминанием и переходом через полночь', () => {
    const ics = buildDailyReminderIcs({
      reminderTime: '23:55',
      dailyGoalExercises: 15,
      appUrl: 'https://example.com/polski/',
      startDateIso: '2026-10-29',
    });

    expect(ics).toContain('BEGIN:VCALENDAR\r\n');
    expect(ics).toContain('DTSTART:20261029T235500\r\n');
    expect(ics).toContain('DTEND:20261030T001000\r\n');
    expect(ics).toContain('RRULE:FREQ=DAILY\r\n');
    expect(ics).toContain('BEGIN:VALARM\r\n');
    expect(ics).toContain('END:VCALENDAR\r\n');
  });
});
