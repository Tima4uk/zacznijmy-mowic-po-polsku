'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  CalendarDays,
  Check,
  Flame,
  Headphones,
  Sparkles,
  X,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import {
  computeMissedProgressSummary,
  formatRuDays,
  getTodayIsoDate,
} from '@/lib/notifications';

interface MissedProgressBannerProps {
  onOpenNotifications: () => void;
}

export function MissedProgressBanner({
  onOpenNotifications,
}: MissedProgressBannerProps) {
  const {
    isHydrated,
    currentProfile,
    streakDays,
    srsCards,
    notificationSettings,
    updateNotificationSettings,
    setView,
  } = useAppStore();

  const [dayRolloverKey, setDayRolloverKey] = useState(0);

  useEffect(() => {
    if (!isHydrated) return;

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const currentToday = getTodayIsoDate();
        if (notificationSettings.todayDate !== currentToday) {
          updateNotificationSettings({});
        }
        setDayRolloverKey((k) => k + 1);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [isHydrated, notificationSettings.todayDate, updateNotificationSettings]);

  const summary = useMemo(
    () =>
      computeMissedProgressSummary({
        settings: notificationSettings,
        streakDays,
        srsCards,
        totalExercisesSolved: currentProfile?.totalExercisesSolved,
        profileLastActiveDate: currentProfile?.lastActiveDate,
        profileCreatedAt: currentProfile?.createdAt,
      }),
    // dayRolloverKey refreshes local date checks after midnight rollover
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      notificationSettings,
      streakDays,
      srsCards,
      currentProfile?.totalExercisesSolved,
      currentProfile?.lastActiveDate,
      currentProfile?.createdAt,
      dayRolloverKey,
    ]
  );

  if (
    !isHydrated ||
    !summary.hasMissedProgress ||
    notificationSettings.dismissedBannerDate === summary.todayIso
  ) {
    return null;
  }

  const isDailyUrgent =
    summary.todayRemaining > 0 &&
    (summary.missedConsecutiveDays > 0 ||
      summary.yesterdayShortfall > 0 ||
      summary.isStreakAtRiskToday ||
      (notificationSettings.enabled && summary.isPastReminderTime));

  let headline = `По расписанию SRS пора повторить ${summary.dueSrsCount} сл.`;
  if (summary.missedConsecutiveDays > 0 && summary.todayRemaining > 0) {
    headline = `Пропущено ${formatRuDays(summary.missedConsecutiveDays)} подряд — пора вернуться к польскому`;
  } else if (summary.yesterdayShortfall > 0 && summary.todayRemaining > 0) {
    headline = `Вчера не хватило ${summary.yesterdayShortfall} упр. до цели — наверстаем сегодня`;
  } else if (summary.isStreakAtRiskToday) {
    headline = `Ударная серия ${streakDays} дн. ждёт вас сегодня — осталось ${summary.todayRemaining} упр.`;
  } else if (isDailyUrgent) {
    headline = `До дневной цели на сегодня осталось ${summary.todayRemaining} упр.`;
  }

  return (
    <section
      role="status"
      aria-label="Сводка пропущенного прогресса"
      className={`rounded-2xl border p-4 sm:p-5 shadow-2xs space-y-3.5 ${
        isDailyUrgent
          ? 'border-amber-300 bg-amber-50/75 text-slate-900'
          : 'border-indigo-200 bg-indigo-50/70 text-slate-900'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          {isDailyUrgent ? (
            <AlertTriangle
              className="h-5 w-5 text-amber-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <Sparkles
              className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
          <div className="space-y-1.5 min-w-0">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
              {headline}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
              {summary.missedConsecutiveDays > 0 && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-100 px-2 py-0.5 text-red-900">
                  Пропуск: {formatRuDays(summary.missedConsecutiveDays)}
                </span>
              )}
              {summary.yesterdayShortfall > 0 && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2 py-0.5 text-amber-900">
                  Вчера: {summary.yesterdayExercisesDone}/{summary.yesterdayGoal} упр.
                </span>
              )}
              {summary.todayRemaining > 0 && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-slate-800">
                  Сегодня осталось: {summary.todayRemaining} упр.
                </span>
              )}
              {summary.dueSrsCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2 py-0.5 text-indigo-900">
                  К повторению SRS: {summary.dueSrsCount} сл.
                </span>
              )}
              {summary.isStreakAtRiskToday && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-100 px-2 py-0.5 text-orange-900">
                  <Flame className="h-3 w-3 text-orange-600" aria-hidden="true" />
                  Серия {streakDays} дн.
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            updateNotificationSettings({ dismissedBannerDate: summary.todayIso })
          }
          aria-label="Скрыть напоминание на сегодня"
          title="Скрыть на сегодня"
          className="rounded-lg p-1 text-slate-500 hover:bg-white/80 hover:text-slate-800 shrink-0"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Компактный 7-дневный календарь активности */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white/85 px-3 py-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
          <CalendarDays className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          <span>7 дней</span>
          <span className="text-slate-400 font-medium">
            (пропусков: {summary.missedDaysLast7})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {summary.last7Days.map((day) => {
            const tooltip = `${day.date}: ${day.exercisesDone}/${day.goal} упр.`;
            let pillClass =
              'border-slate-200 bg-slate-100 text-slate-400';
            let statusSymbol = '—';

            if (day.status === 'completed') {
              pillClass = 'border-emerald-300 bg-emerald-100 text-emerald-800';
              statusSymbol = '✓';
            } else if (day.status === 'partial') {
              pillClass = 'border-amber-300 bg-amber-100 text-amber-800';
              statusSymbol = '•';
            } else if (day.status === 'missed') {
              pillClass = 'border-red-200 bg-red-100 text-red-700';
              statusSymbol = '×';
            } else if (day.status === 'today_pending') {
              pillClass = 'border-slate-300 bg-white text-slate-700 ring-1 ring-red-400/60';
              statusSymbol = '…';
            }

            return (
              <div
                key={day.date}
                title={tooltip}
                className={`flex flex-col items-center justify-center rounded-lg border px-2 py-1 min-w-[34px] text-[10px] font-bold leading-tight ${pillClass}`}
              >
                <span>{day.weekdayRu}</span>
                <span className="text-[11px] font-extrabold">
                  {day.status === 'completed' ? (
                    <Check className="h-3 w-3 inline" aria-hidden="true" />
                  ) : (
                    statusSymbol
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Быстрые действия */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() =>
            setView({
              mode: 'srs_session',
              drillMode: summary.todayRemaining > 0 ? 'dictation' : 'spelling',
              packId:
                summary.todayRemaining === 0 && summary.dueSrsCount > 0
                  ? 'due_srs'
                  : undefined,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-colors"
        >
          <Headphones className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
          {summary.todayRemaining > 0
            ? 'Закрыть цель: слова на слух →'
            : 'Повторить слова SRS →'}
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-colors"
        >
          <BellRing className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
          Напомнить / настроить
        </button>
      </div>
    </section>
  );
}
