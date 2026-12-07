'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  Bell,
  BellRing,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Flame,
  Target,
  X,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import {
  buildScheduledNotificationMessage,
  computeMissedProgressSummary,
  computeProgressAlerts,
  downloadDailyReminderIcs,
  formatRuDays,
  getTodayIsoDate,
  ProgressAlertItem,
  registerPeriodicProgressSync,
  requestBrowserNotificationPermission,
  sendServerTestWebPush,
  sendStudyNotification,
  shouldTriggerScheduledNotification,
  syncProgressSnapshotToSw,
  syncServerWebPushSubscription,
  unregisterPeriodicProgressSync,
  unsubscribeServerWebPush,
  updateAppBadge,
} from '@/lib/notifications';

interface NotificationCenterProps {
  externalOpen?: boolean;
  onExternalOpenChange?: (open: boolean) => void;
}

export function NotificationCenter({
  externalOpen,
  onExternalOpenChange,
}: NotificationCenterProps) {
  const {
    isHydrated,
    profiles,
    currentProfile,
    streakDays,
    srsCards,
    interferenceLogs,
    notificationSettings,
    updateNotificationSettings,
    setView,
  } = useAppStore();

  const [internalOpen, setInternalOpen] = useState(false);
  const [testFeedback, setTestFeedback] = useState<string | null>(null);
  const [dayTick, setDayTick] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const isOpen = externalOpen ?? internalOpen;
  const setIsOpen = onExternalOpenChange ?? setInternalOpen;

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
    // dayTick refreshes calendar summary when crossing midnight
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      notificationSettings,
      streakDays,
      srsCards,
      currentProfile?.totalExercisesSolved,
      currentProfile?.lastActiveDate,
      currentProfile?.createdAt,
      dayTick,
    ]
  );

  const alerts = useMemo(
    () =>
      computeProgressAlerts({
        settings: notificationSettings,
        streakDays,
        srsCards,
        interferenceErrorsCount: interferenceLogs.length,
        totalExercisesSolved: currentProfile?.totalExercisesSolved,
        profileLastActiveDate: currentProfile?.lastActiveDate,
        profileCreatedAt: currentProfile?.createdAt,
      }),
    // dayTick keeps urgent missed-progress alerts fresh after midnight
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      notificationSettings,
      streakDays,
      srsCards,
      interferenceLogs.length,
      currentProfile?.totalExercisesSolved,
      currentProfile?.lastActiveDate,
      currentProfile?.createdAt,
      dayTick,
    ]
  );

  const urgentCount = useMemo(
    () => alerts.filter((a) => a.severity === 'urgent').length,
    [alerts]
  );

  const progressPercent = Math.min(
    100,
    Math.round(
      (summary.todayExercisesDone / Math.max(1, summary.todayGoal)) * 100
    )
  );

  // Синхронизация снимка прогресса для Service Worker и обновление бейджа на иконке PWA
  useEffect(() => {
    if (!isHydrated) return;
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

    void syncProgressSnapshotToSw({
      profileId: currentProfile?.id ?? 'prof-default',
      basePath,
      enabled: notificationSettings.enabled,
      reminderTime: notificationSettings.reminderTime,
      dailyGoalExercises: notificationSettings.dailyGoalExercises,
      todayDate: summary.todayIso,
      todayExercisesDone: summary.todayExercisesDone,
      lastActivityDate: notificationSettings.lastActivityDate,
      lastNotifiedDate: notificationSettings.lastNotifiedDate,
      streakDays,
      dueSrsCount: summary.dueSrsCount,
      updatedAt: Date.now(),
    });

    void updateAppBadge(summary.badgeCount);

    if (notificationSettings.enabled) {
      void syncServerWebPushSubscription({
        profileId: currentProfile?.id ?? 'prof-default',
        profileName: currentProfile?.name,
        settings: notificationSettings,
        streakDays,
        dueSrsCount: summary.dueSrsCount,
        interactiveSubscribe: false,
      });
    }
  }, [
    isHydrated,
    currentProfile?.id,
    currentProfile?.name,
    notificationSettings,
    summary.todayIso,
    summary.todayExercisesDone,
    summary.dueSrsCount,
    summary.badgeCount,
    streakDays,
  ]);

  // Фоновая проверка расписания (таймер + смена суток + возврат на вкладку)
  useEffect(() => {
    if (!isHydrated) return;

    const checkSchedule = async () => {
      const now = new Date();
      const currentToday = getTodayIsoDate(now);
      if (notificationSettings.todayDate !== currentToday) {
        updateNotificationSettings({});
        setDayTick((t) => t + 1);
      }

      if (shouldTriggerScheduledNotification(notificationSettings, now)) {
        const freshSummary = computeMissedProgressSummary({
          settings: notificationSettings,
          streakDays,
          srsCards,
          nowDate: now,
          totalExercisesSolved: currentProfile?.totalExercisesSolved,
          profileLastActiveDate: currentProfile?.lastActiveDate,
          profileCreatedAt: currentProfile?.createdAt,
        });
        const msg = buildScheduledNotificationMessage(freshSummary, streakDays);
        const titleWithProfile =
          profiles.length > 1 && currentProfile?.name
            ? `${currentProfile.name}: ${msg.title}`
            : msg.title;
        const sent = await sendStudyNotification(
          titleWithProfile,
          msg.body,
          `polish-study-reminder-${currentProfile?.id ?? 'default'}`
        );
        if (sent) {
          updateNotificationSettings({ lastNotifiedDate: currentToday });
        }
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void checkSchedule();
      }
    };

    void checkSchedule();
    const timer = window.setInterval(() => {
      void checkSchedule();
    }, 45_000);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [
    isHydrated,
    profiles.length,
    notificationSettings,
    srsCards,
    streakDays,
    currentProfile?.id,
    currentProfile?.name,
    currentProfile?.totalExercisesSolved,
    currentProfile?.lastActiveDate,
    currentProfile?.createdAt,
    updateNotificationSettings,
  ]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleClose = () => setIsOpen(false);
    dialog.addEventListener('close', handleClose);

    const handleBackdropClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, [isOpen, setIsOpen]);

  const handleToggleBrowserNotifications = async (nextEnabled: boolean) => {
    setTestFeedback(null);
    if (!nextEnabled) {
      updateNotificationSettings({ enabled: false });
      await unregisterPeriodicProgressSync();
      await unsubscribeServerWebPush(currentProfile?.id);
      setTestFeedback('🔕 Ежедневные напоминания и Web Push для этого профиля выключены.');
      return;
    }

    const perm = await requestBrowserNotificationPermission();
    if (perm === 'granted') {
      updateNotificationSettings({ enabled: true });
      const pushStatus = await syncServerWebPushSubscription({
        profileId: currentProfile?.id ?? 'prof-default',
        profileName: currentProfile?.name,
        settings: { ...notificationSettings, enabled: true },
        streakDays,
        dueSrsCount: summary.dueSrsCount,
        interactiveSubscribe: true,
      });
      if (pushStatus === 'subscribed' || pushStatus === 'updated') {
        setTestFeedback(
          '✅ Серверный Web Push (VPS) включён! Уведомления о пропусках придут автоматически, даже если браузер закрыт.'
        );
        return;
      }

      const syncStatus = await registerPeriodicProgressSync();
      if (syncStatus === 'registered') {
        setTestFeedback(
          '✅ Уведомления и фоновая проверка PWA (Periodic Sync) включены! Напоминания с учётом пропусков будут приходить автоматически.'
        );
      } else {
        setTestFeedback(
          '✅ Браузерные уведомления включены! Чтобы получать сигналы даже при полностью закрытом браузере на Android/iOS, добавьте напоминание в календарь (.ics) ниже.'
        );
      }
    } else if (perm === 'unsupported') {
      updateNotificationSettings({ enabled: true });
      setTestFeedback(
        'ℹ️ Системные push-окна не поддерживаются этим браузером, но баннер пропусков внутри приложения и экспорт в календарь (.ics) работают без ограничений.'
      );
    } else {
      updateNotificationSettings({ enabled: false });
      setTestFeedback(
        '⚠️ Разрешение на уведомления отклонено в настройках браузера. Вы по-прежнему видите баннер пропусков в приложении и можете добавить расписание в календарь (.ics).'
      );
    }
  };

  const handleSendTestNotification = async () => {
    const perm = await requestBrowserNotificationPermission();
    const msg = buildScheduledNotificationMessage(summary, streakDays);
    const titleWithProfile =
      profiles.length > 1 && currentProfile?.name
        ? `${currentProfile.name}: ${msg.title}`
        : msg.title;
    if (perm === 'granted') {
      const pushOk = await sendServerTestWebPush(
        titleWithProfile,
        msg.body,
        currentProfile?.id
      );
      if (pushOk) {
        setTestFeedback(
          `🔔 Серверный Web Push отправлен! Заголовок: «${titleWithProfile}».`
        );
        return;
      }
      const ok = await sendStudyNotification(
        titleWithProfile,
        msg.body,
        `polish-study-reminder-test-${currentProfile?.id ?? 'default'}`
      );
      if (ok) {
        setTestFeedback(
          `🔔 Тестовое уведомление отправлено! Заголовок: «${titleWithProfile}».`
        );
        return;
      }
    }
    setTestFeedback(
      `🦉 Напоминание (внутри приложения): ${titleWithProfile} — ${msg.body}`
    );
  };

  const handleDownloadCalendarIcs = () => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
    const appUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${basePath}/`
        : 'https://tima4uk.github.io/zacznijmy-mowic-po-polsku/';
    downloadDailyReminderIcs({
      reminderTime: notificationSettings.reminderTime,
      dailyGoalExercises: notificationSettings.dailyGoalExercises,
      appUrl,
    });
    setTestFeedback(
      `📅 Файл календаря (.ics) скачан — откройте его, чтобы получать ежедневные напоминания в ${notificationSettings.reminderTime}, даже когда браузер закрыт.`
    );
  };

  const handleAlertAction = (
    target?: ProgressAlertItem['actionTarget'],
    packId?: string
  ) => {
    setIsOpen(false);
    if (target === 'srs_dictation') {
      setView({ mode: 'srs_session', drillMode: 'dictation', packId });
    } else if (target === 'srs_spelling') {
      setView({ mode: 'srs_session', drillMode: 'spelling', packId });
    } else if (target === 'srs_context') {
      setView({ mode: 'srs_session', drillMode: 'context', packId });
    }
  };

  const isGoalDone = summary.todayRemaining === 0;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`relative inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors ${
          isGoalDone
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
            : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
        }`}
        title="Уведомления, пропущенный прогресс и дневная цель"
      >
        {notificationSettings.enabled ? (
          <BellRing className="h-4 w-4 text-red-600" aria-hidden="true" />
        ) : (
          <Bell className="h-4 w-4 text-slate-600" aria-hidden="true" />
        )}
        <span className="hidden md:inline">
          Цель: {summary.todayExercisesDone}/{summary.todayGoal}
        </span>
        {urgentCount > 0 && (
          <span
            aria-label={`${urgentCount} важных напоминаний`}
            className="flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-extrabold text-white"
          >
            {urgentCount}
          </span>
        )}
      </button>

      {isOpen && (
        <dialog
          ref={dialogRef}
          {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
          aria-labelledby={titleId}
          className="mt-auto mb-0 w-full max-w-none rounded-t-3xl rounded-b-none max-h-[90dvh] sm:m-auto sm:w-[calc(100%-2rem)] sm:max-w-xl sm:rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-xs"
        >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <BellRing className="h-5 w-5 text-red-600" aria-hidden="true" />
            <h2 id={titleId} className="text-base sm:text-lg font-extrabold text-slate-900">
              Напоминания и контроль ежедневного прогресса
            </h2>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Закрыть окно уведомлений"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="max-h-[78dvh] space-y-5 overflow-y-auto p-4 sm:p-6 pb-safe">
          {/* 1. Прогресс дневной нормы */}
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span className="text-sm font-extrabold text-slate-900">
                  Дневная норма: {summary.todayExercisesDone} из {summary.todayGoal}{' '}
                  упр. ({progressPercent}%)
                </span>
              </div>

              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
                <Flame className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                Серия: {streakDays} дн.
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full transition-all duration-300 ${
                  isGoalDone ? 'bg-emerald-600' : 'bg-red-600'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs font-medium text-slate-600">
                Ежедневная цель упражнений:
              </span>
              <div className="flex items-center gap-1.5">
                {[5, 10, 15, 20].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() =>
                      updateNotificationSettings({ dailyGoalExercises: goal })
                    }
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                      notificationSettings.dailyGoalExercises === goal
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {goal} упр.
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 1b. Мини-календарь активности за 7 дней */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  Активность за последние 7 дней
                </h3>
              </div>
              <span
                className={`rounded-lg px-2 py-0.5 text-xs font-bold ${
                  summary.missedDaysLast7 > 0
                    ? 'bg-red-50 text-red-800 border border-red-200'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                Пропущено: {summary.missedDaysLast7} дн.
              </span>
            </div>

            {(summary.missedConsecutiveDays > 0 || summary.yesterdayShortfall > 0) && (
              <p className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950 font-medium">
                {summary.missedConsecutiveDays > 0
                  ? `Подряд пропущено ${formatRuDays(summary.missedConsecutiveDays)}. Сегодня нужно ${summary.todayRemaining} упр., чтобы перезапустить серию.`
                  : `Вчера выполнено ${summary.yesterdayExercisesDone} из ${summary.yesterdayGoal} упр. (не хватило ${summary.yesterdayShortfall} упр.).`}
              </p>
            )}

            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
              {summary.last7Days.map((day) => {
                let cardStyle =
                  'border-slate-200 bg-slate-50 text-slate-400';
                let mark = '—';
                if (day.status === 'completed') {
                  cardStyle = 'border-emerald-300 bg-emerald-50 text-emerald-900';
                  mark = '✓';
                } else if (day.status === 'partial') {
                  cardStyle = 'border-amber-300 bg-amber-50 text-amber-900';
                  mark = '•';
                } else if (day.status === 'missed') {
                  cardStyle = 'border-red-200 bg-red-50 text-red-800';
                  mark = '×';
                } else if (day.status === 'today_pending') {
                  cardStyle = 'border-red-300 bg-white text-slate-800';
                  mark = '…';
                }

                return (
                  <div
                    key={day.date}
                    title={`${day.date}: ${day.exercisesDone}/${day.goal} упр.`}
                    className={`rounded-xl border p-2 text-center space-y-0.5 ${cardStyle}`}
                  >
                    <span className="block text-[10px] font-bold">
                      {day.weekdayRu}
                    </span>
                    <span className="block text-sm font-extrabold leading-none">
                      {mark}
                    </span>
                    <span className="block text-[10px] font-medium">
                      {day.exercisesDone}/{day.goal}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-0.5">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Цель закрыта
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-400" />
                Частично
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-400" />
                Пропуск
              </span>
            </div>
          </section>

          {/* 2. Умные уведомления на сегодня */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Актуальные задачи и уведомления ({alerts.length})
            </h3>
            <div className="space-y-2.5">
              {alerts.map((alert) => (
                <article
                  key={alert.id}
                  className={`rounded-xl border p-3.5 space-y-2 ${
                    alert.severity === 'urgent'
                      ? 'border-red-200 bg-red-50/60'
                      : alert.severity === 'success'
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900">
                      {alert.titleRu}
                    </h4>
                    {alert.severity === 'urgent' && (
                      <AlertTriangle
                        className="h-4 w-4 text-red-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    {alert.severity === 'success' && (
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    {alert.severity === 'info' && (
                      <Sparkles
                        className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {alert.bodyRu}
                  </p>
                  {alert.actionLabelRu && alert.actionTarget && (
                    <button
                      type="button"
                      onClick={() =>
                        handleAlertAction(
                          alert.actionTarget,
                          alert.id === 'alert-srs-due' ? 'due_srs' : undefined
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                    >
                      {alert.actionLabelRu}
                    </button>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* 3. Настройка браузерных / системных напоминаний по расписанию */}
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Ежедневное браузерное напоминание
                </h3>
                <p className="text-xs text-slate-500">
                  Напомнит о пропущенных днях, вчерашнем долге и дневной цели.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={notificationSettings.enabled}
                  onChange={(e) =>
                    handleToggleBrowserNotifications(e.target.checked)
                  }
                  className="h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
                />
                <span className="text-xs font-bold text-slate-800">
                  {notificationSettings.enabled ? 'Включено' : 'Выключено'}
                </span>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <label
                  htmlFor="reminder-time-input"
                  className="text-xs font-bold text-slate-700"
                >
                  Время напоминания:
                </label>
                <input
                  id="reminder-time-input"
                  type="time"
                  value={notificationSettings.reminderTime}
                  onChange={(e) =>
                    updateNotificationSettings({ reminderTime: e.target.value })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-900 focus:border-red-600 focus:outline-hidden"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSendTestNotification}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                >
                  <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
                  Проверить уведомление (Тест)
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCalendarIcs}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                  Добавить в календарь (.ics)
                </button>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              💡 Файл <code>.ics</code> добавляет ежедневное событие в Календарь iOS, Android или ПК — оно гарантированно сработает, даже если браузер и PWA полностью закрыты.
            </p>

            {testFeedback && (
              <p className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-950">
                {testFeedback}
              </p>
            )}
          </section>
        </div>
      </dialog>
      )}
    </>
  );
}
