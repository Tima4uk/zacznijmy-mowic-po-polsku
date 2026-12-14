'use client';

import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Flame,
  BookOpen,
  Brain,
  CheckCircle2,
  Volume2,
  Sparkles,
  Compass,
  Layers,
  Headphones,
  PenTool,
  Target,
  ArrowRight,
  ChevronDown,
  GraduationCap,
  MessageSquare,
} from 'lucide-react';
import {
  MODULE_SUMMARIES,
  TOTAL_MODULE_WORDS,
  getModuleSummaryById,
} from '@/content/modules/manifest';
import { TOTAL_VOCAB_PACK_WORDS } from '@/content/vocab-packs-meta';
import { isActiveLexiconMastered, isCardReviewed } from '@/lib/srs';
import { computeSkillRadar, countWeakSpotCandidates } from '@/lib/adaptive-meta';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
  registerCloudSyncLifecycleHooks,
} from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import { getTodayIsoDate } from '@/lib/notifications';
import { markProfilePickedThisSession } from '@/lib/profile-preferences';
import { useAppStore } from '@/store/useAppStore';
import { CloudSyncBadge } from '@/components/CloudSyncBadge';
import { InstallPrompt } from '@/components/InstallPrompt';
import { NotificationCenter } from '@/components/NotificationCenter';
import { MissedProgressBanner } from '@/components/MissedProgressBanner';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProgressRing } from '@/components/ProgressRing';
import { LessonsTab } from '@/components/dashboard/LessonsTab';

const VocabStudioTab = dynamic(
  () =>
    import('@/components/dashboard/VocabStudioTab').then(
      (m) => m.VocabStudioTab
    ),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const RoadmapTab = dynamic(
  () => import('@/components/dashboard/RoadmapTab').then((m) => m.RoadmapTab),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const ExamB1Tab = dynamic(
  () => import('@/components/dashboard/ExamB1Tab').then((m) => m.ExamB1Tab),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);

function ViewLoadingFallback() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-semibold text-slate-500 shadow-2xs">
      Загрузка модуля...
    </div>
  );
}

const LessonRunner = dynamic(
  () => import('@/components/LessonRunner').then((m) => m.LessonRunner),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const QuestRunner = dynamic(
  () => import('@/components/QuestRunner').then((m) => m.QuestRunner),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const FinalTestRunner = dynamic(
  () => import('@/components/FinalTestRunner').then((m) => m.FinalTestRunner),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const SrsTrainer = dynamic(
  () => import('@/components/SrsTrainer').then((m) => m.SrsTrainer),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const WeakSpotRunner = dynamic(
  () => import('@/components/WeakSpotRunner').then((m) => m.WeakSpotRunner),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const SpeakingExamRunner = dynamic(
  () => import('@/components/SpeakingExamRunner').then((m) => m.SpeakingExamRunner),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const WritingExamRunner = dynamic(
  () => import('@/components/WritingExamRunner').then((m) => m.WritingExamRunner),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const AiRoleplayRunner = dynamic(
  () => import('@/components/AiRoleplayRunner').then((m) => m.AiRoleplayRunner),
  { ssr: false, loading: () => <ViewLoadingFallback /> }
);
const GrammarDialog = dynamic(
  () => import('@/components/GrammarDialog').then((m) => m.GrammarDialog),
  { ssr: false }
);
const ProfileModal = dynamic(
  () => import('@/components/ProfileModal').then((m) => m.ProfileModal),
  { ssr: false }
);
const ProfileChooserOverlay = dynamic(
  () =>
    import('@/components/ProfileChooserOverlay').then(
      (m) => m.ProfileChooserOverlay
    ),
  { ssr: false }
);

export default function HomePage() {
  const {
    isHydrated,
    hydrateFromDb,
    selectedModuleId,
    selectModule,
    activeView,
    setView,
    profiles,
    currentProfile,
    switchProfile,
    isProfileModalOpen,
    setProfileModalOpen,
    completedItems,
    srsCards,
    customWords,
    exerciseStats,
    interferenceLogs,
    streakDays,
    totalExercisesSolved,
    correctFirstTryCount,
    notificationSettings,
  } = useAppStore();

  const [isGrammarOpen, setIsGrammarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'lessons' | 'exam' | 'vocab' | 'roadmap'>('lessons');
  const [aiAvailable, setAiAvailable] = useState(
    () =>
      AI_FEATURES_ENABLED &&
      Boolean(getCachedServerCapabilities()?.aiEvaluate)
  );

  useEffect(() => {
    hydrateFromDb();
  }, [hydrateFromDb]);

  useEffect(() => {
    if (!AI_FEATURES_ENABLED && activeView.mode === 'ai_roleplay') {
      setView({ mode: 'dashboard' });
    }
  }, [activeView.mode, setView]);

  useEffect(() => {
    const cached = getCachedServerCapabilities();
    if (cached !== null) {
      setAiAvailable(AI_FEATURES_ENABLED && cached.aiEvaluate);
      return;
    }
    let active = true;
    void probeServerCapabilities().then((caps) => {
      if (active) setAiAvailable(AI_FEATURES_ENABLED && caps.aiEvaluate);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return registerCloudSyncLifecycleHooks(() =>
      useAppStore.getState().refreshActiveProfileInPlace()
    );
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    const onSwMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; profileId?: string } | null;
      if (data?.type === 'SWITCH_PROFILE' && typeof data.profileId === 'string') {
        markProfilePickedThisSession();
        void switchProfile(data.profileId);
      }
    };
    navigator.serviceWorker.addEventListener('message', onSwMessage);
    return () => {
      navigator.serviceWorker.removeEventListener('message', onSwMessage);
    };
  }, [switchProfile]);

  const skillRadar = useMemo(
    () => computeSkillRadar(exerciseStats),
    [exerciseStats]
  );

  const weakSpotCount = useMemo(
    () =>
      countWeakSpotCandidates({
        exerciseStats,
        interferenceLogs,
      }),
    [exerciseStats, interferenceLogs]
  );

  const activeModule = getModuleSummaryById(selectedModuleId);
  const totalBuiltInWords = TOTAL_MODULE_WORDS + TOTAL_VOCAB_PACK_WORDS;

  const accuracyPercent =
    totalExercisesSolved > 0
      ? Math.round((correctFirstTryCount / totalExercisesSolved) * 100)
      : null;

  const dueSrsCount = useMemo(() => {
    const now = Date.now();
    return Object.values(srsCards).filter(
      (c) => isCardReviewed(c) && c.dueTimestamp <= now
    ).length;
  }, [srsCards]);

  const moduleVocabIds = new Set(activeModule.vocabIds);
  const moduleSrsCards = Object.values(srsCards).filter((c) =>
    moduleVocabIds.has(c.vocabId)
  );
  const productionStageCount = moduleSrsCards.filter(
    (c) => c.stage === 'production'
  ).length;
  const masteredCount = moduleSrsCards.filter((c) =>
    isActiveLexiconMastered(c)
  ).length;

  const completedLessonsCount = activeModule.lessons.filter(
    (l) => Boolean(completedItems[l.id])
  ).length;
  const moduleProgressPercent =
    activeModule.lessons.length > 0
      ? Math.round((completedLessonsCount / activeModule.lessons.length) * 100)
      : 0;
  const todayGoal = Math.max(1, notificationSettings.dailyGoalExercises);
  const todayDone =
    notificationSettings.todayDate === getTodayIsoDate()
      ? notificationSettings.todayExercisesDone
      : 0;
  const dailyGoalPercent = Math.min(
    100,
    Math.round((todayDone / todayGoal) * 100)
  );
  const nextLesson = activeModule.lessons.find(
    (l) => !completedItems[l.id]
  );

  let primaryCtaLabel = `Тренировка SRS (${activeModule.vocabIds.length})`;
  let primaryCtaAction = () =>
    setView({ mode: 'srs_session', drillMode: 'context' });
  if (dueSrsCount > 0) {
    primaryCtaLabel = `Повторить ${dueSrsCount} сл. SRS`;
    primaryCtaAction = () =>
      setView({ mode: 'srs_session', drillMode: 'context', packId: 'due_srs' });
  } else if (nextLesson) {
    primaryCtaLabel = `${completedLessonsCount > 0 ? 'Продолжить' : 'Начать'} Урок ${nextLesson.number}`;
    primaryCtaAction = () =>
      setView({ mode: 'lesson', lessonId: nextLesson.id });
  } else if (!completedItems[activeModule.quest.id]) {
    primaryCtaLabel = `Пройти миссию Модуля ${activeModule.releaseNumber}`;
    primaryCtaAction = () => setView({ mode: 'quest' });
  } else if (!completedItems[activeModule.finalTest.id]) {
    primaryCtaLabel = 'Сдать итоговый тест';
    primaryCtaAction = () => setView({ mode: 'final_test' });
  }

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3.5">
          <button
            type="button"
            onClick={() => setView({ mode: 'dashboard' })}
            className="flex items-center gap-2 sm:gap-2.5 text-left min-w-0"
          >
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-[#C81E3A] text-xs sm:text-sm font-extrabold text-white shadow-2xs">
              PL
            </div>
            <div className="min-w-0">
              <span className="block text-sm sm:text-base font-extrabold text-slate-900 leading-tight truncate">
                Zacznijmy mówić po polsku
              </span>
              <span className="hidden sm:block text-xs font-medium text-slate-500">
                Путь A0 → B1 (Rezydent UE) → B2 • Релиз 6 (v0.6.0)
              </span>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/80 hover:bg-indigo-100 px-2 sm:px-2.5 py-1.5 text-xs font-bold text-indigo-950 transition-colors shadow-2xs"
              title="Переключить или создать профиль ученика"
            >
              <span className="text-sm">{currentProfile?.avatar || '🦉'}</span>
              <span
                className={
                  profiles.length >= 2
                    ? 'inline max-w-[76px] sm:max-w-[110px] truncate font-semibold'
                    : 'hidden sm:inline max-w-[110px] truncate font-semibold'
                }
              >
                {currentProfile?.name || 'Ученик'}
              </span>
            </button>

            <CloudSyncBadge onClick={() => setProfileModalOpen(true)} />

            <div
              className="inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-2 sm:px-3 py-1.5 text-xs font-bold text-amber-900"
              title="Серия дней занятий"
            >
              <Flame className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <span>{isHydrated ? streakDays : 0}</span>
              <span className="hidden sm:inline">дн.</span>
            </div>

            <NotificationCenter
              externalOpen={isNotificationsOpen}
              onExternalOpenChange={setIsNotificationsOpen}
            />

            <button
              type="button"
              onClick={() => setIsGrammarOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              title="Шпаргалка и кальки"
            >
              <Sparkles className="h-4 w-4 text-red-600" aria-hidden="true" />
              <span className="hidden sm:inline">Шпаргалка и кальки</span>
              <span className="sm:hidden sr-only">Правила</span>
            </button>

            <ThemeToggle variant="compact" />

            <InstallPrompt />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`mx-auto w-full max-w-5xl flex-1 px-3 sm:px-4 py-4 sm:py-8 ${
          activeView.mode === 'dashboard' ? 'pb-24 md:pb-8' : 'pb-safe'
        }`}
      >
        {activeView.mode === 'lesson' && (
          <LessonRunner
            lessonId={activeView.lessonId}
            onOpenGrammar={() => setIsGrammarOpen(true)}
          />
        )}

        {activeView.mode === 'quest' && <QuestRunner />}

        {activeView.mode === 'final_test' && <FinalTestRunner />}

        {activeView.mode === 'weak_spots' && <WeakSpotRunner />}

        {activeView.mode === 'speaking_exam' && (
          <SpeakingExamRunner key={activeView.taskId} taskId={activeView.taskId} />
        )}

        {activeView.mode === 'writing_exam' && (
          <WritingExamRunner key={activeView.taskId} taskId={activeView.taskId} />
        )}

        {AI_FEATURES_ENABLED && activeView.mode === 'ai_roleplay' && (
          <AiRoleplayRunner
            key={activeView.scenarioId ?? 'default'}
            initialScenarioId={activeView.scenarioId}
          />
        )}

        {activeView.mode === 'srs_session' && <SrsTrainer />}

        {activeView.mode === 'dashboard' && (
          <div className="space-y-6">
            {/* Module Switcher Bar */}
            <section
              aria-label="Выбор учебного модуля"
              className="flex flex-nowrap overflow-x-auto no-scrollbar snap-x items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3 shadow-2xs sm:flex-wrap"
            >
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0">
                <Layers className="h-4 w-4 text-red-600" aria-hidden="true" />
                Модуль:
              </span>
              {MODULE_SUMMARIES.map((mod) => {
                const isSelected = mod.id === activeModule.id;
                const isModTestDone = Boolean(completedItems[mod.finalTest.id]);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      selectModule(mod.id);
                      setActiveTab('lessons');
                    }}
                    className={`shrink-0 snap-start inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                      isSelected
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <span>
                      Модуль {mod.releaseNumber} ({mod.level})
                    </span>
                    {isModTestDone && (
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </section>

            {/* Missed Progress & 7-day Streak Banner */}
            <MissedProgressBanner
              onOpenNotifications={() => setIsNotificationsOpen(true)}
            />

            {/* Bento-Hero / Metrics Banner */}
            <section className="editorial-hero rounded-2xl border p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 border border-red-200">
                    <span>
                      Релиз #{activeModule.releaseNumber} • Уровень {activeModule.level}
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                    {activeModule.titlePl}
                  </h1>
                  <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                    {activeModule.subtitleRu}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={primaryCtaAction}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E3A] border-b-2 border-[#9B152B] px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#A6162E] active:translate-y-px transition-all"
                    >
                      <span>{primaryCtaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {dueSrsCount > 0 && nextLesson && (
                      <button
                        type="button"
                        onClick={() =>
                          setView({ mode: 'lesson', lessonId: nextLesson.id })
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-colors"
                      >
                        Урок {nextLesson.number} →
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setView({ mode: 'srs_session', drillMode: 'dictation' })
                      }
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <Headphones className="h-3.5 w-3.5 text-[#C81E3A]" aria-hidden="true" />
                      На слух
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setView({ mode: 'srs_session', drillMode: 'spelling' })
                      }
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <PenTool className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      Прописать
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setView({ mode: 'srs_session', drillMode: 'context' })
                      }
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <Brain className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
                      SRS модуля ({activeModule.vocabIds.length})
                    </button>

                    {aiAvailable && (
                      <button
                        type="button"
                        onClick={() => setView({ mode: 'ai_roleplay' })}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 transition-colors"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                        AI-собеседник
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Bento Learning Metrics with SVG Progress Rings */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                <div className="editorial-card rounded-xl border p-3.5 flex items-center">
                  <ProgressRing
                    percent={moduleProgressPercent}
                    valueText={`${completedLessonsCount} / ${activeModule.lessons.length} ур.`}
                    label={`Модуль ${activeModule.releaseNumber}`}
                    accentColor="#C81E3A"
                  />
                </div>

                <div className="editorial-card rounded-xl border p-3.5 flex items-center">
                  <ProgressRing
                    percent={dailyGoalPercent}
                    valueText={`${todayDone} / ${todayGoal} упр.`}
                    label="Цель сегодня"
                    accentColor={dailyGoalPercent >= 100 ? '#059669' : '#4f46e5'}
                  />
                </div>

                <div className="editorial-card rounded-xl border p-3.5 flex flex-col justify-center">
                  <span className="text-[11px] font-semibold text-slate-500 block">
                    Точность с 1-й попытки
                  </span>
                  <span
                    className={`text-lg font-extrabold tabular-nums ${
                      accuracyPercent !== null
                        ? 'text-emerald-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {accuracyPercent !== null ? `${accuracyPercent}%` : '—'}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      ({totalExercisesSolved} упр.)
                    </span>
                  </span>
                </div>

                <div className="editorial-card rounded-xl border p-3.5 flex flex-col justify-center">
                  <span className="text-[11px] font-semibold text-slate-500 block">
                    Активная морфология SRS
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-900 block tabular-nums">
                    {productionStageCount} / {activeModule.vocabIds.length} сл.
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 truncate">
                    База: {totalBuiltInWords + customWords.length} • ≥14 дн.: {masteredCount}
                  </span>
                </div>
              </div>

              {/* 6-Skill Readiness Strip (collapsible) & Weak-Spot Shortcut */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <details className="group flex-1 min-w-[220px]">
                    <summary className="flex cursor-pointer select-none items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 list-none">
                      <ChevronDown
                        className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                      <span>Точность по 6 навыкам (A0 → B2)</span>
                    </summary>

                    <div className="mt-2.5 grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {skillRadar.map((item) => {
                        const pctColor =
                          item.accuracyPercent === null
                            ? 'text-slate-400'
                            : item.accuracyPercent >= 80
                            ? 'text-emerald-700'
                            : item.accuracyPercent >= 60
                            ? 'text-amber-700'
                            : 'text-rose-700';

                        return (
                          <div
                            key={item.skill}
                            title={`${item.labelRu}: ${item.firstTryCorrect} из ${item.attempts} с 1-й попытки`}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-center"
                          >
                            <span className="block text-[11px] font-bold text-slate-600">
                              {item.shortLabelRu}
                            </span>
                            <span className={`block text-sm font-extrabold ${pctColor}`}>
                              {item.accuracyPercent !== null
                                ? `${item.accuracyPercent}%`
                                : '—'}
                            </span>
                            <span className="block text-[10px] text-slate-400">
                              {item.attempts} упр.
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </details>

                  {(weakSpotCount > 0 || aiAvailable) && (
                    <button
                      type="button"
                      onClick={() => setView({ mode: 'weak_spots' })}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-rose-700 transition-colors shrink-0"
                    >
                      <Target className="h-3.5 w-3.5" aria-hidden="true" />
                      {weakSpotCount > 0
                        ? `Работа над ошибками (${weakSpotCount})`
                        : 'AI-тренировка ошибок'}
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Desktop/Tablet Navigation Tabs */}
            <nav
              aria-label="Разделы обучения"
              className="hidden md:flex border-b border-slate-200 gap-2 overflow-x-auto"
            >
              <button
                type="button"
                onClick={() => setActiveTab('lessons')}
                className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'lessons'
                    ? 'border-red-600 text-red-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Уроки и Миссия Модуля {activeModule.releaseNumber}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('exam')}
                className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'exam'
                    ? 'border-red-600 text-red-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Экзамен B1 (Речь и Письмо)
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('vocab')}
                className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'vocab'
                    ? 'border-red-600 text-red-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                Словарный запас: на слух и письмо ({totalBuiltInWords + customWords.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('roadmap')}
                className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'roadmap'
                    ? 'border-red-600 text-red-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Карта релизов A0 → B2
              </button>
            </nav>

            {activeTab === 'lessons' && <LessonsTab activeModule={activeModule} />}

            {activeTab === 'exam' && <ExamB1Tab />}

            {activeTab === 'vocab' && (
              <VocabStudioTab
                activeModuleId={activeModule.id}
                totalBuiltInWords={totalBuiltInWords}
              />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapTab
                onSelectAvailableModule={(moduleId) => {
                  selectModule(moduleId);
                  setActiveTab('lessons');
                }}
              />
            )}
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (Material 3 / iOS pill style) */}
      {activeView.mode === 'dashboard' && (
        <nav
          aria-label="Мобильная навигация"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden"
        >
          <div className="grid grid-cols-4 px-1 pt-1">
            <button
              type="button"
              onClick={() => {
                setActiveTab('lessons');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold transition-colors ${
                activeTab === 'lessons' ? 'text-red-700' : 'text-slate-600'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center rounded-full px-4 py-1 transition-colors ${
                  activeTab === 'lessons' ? 'bg-red-50' : ''
                }`}
              >
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>Уроки</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('exam');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold transition-colors ${
                activeTab === 'exam' ? 'text-red-700' : 'text-slate-600'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center rounded-full px-4 py-1 transition-colors ${
                  activeTab === 'exam' ? 'bg-red-50' : ''
                }`}
              >
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>Экзамен</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('vocab');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold transition-colors ${
                activeTab === 'vocab' ? 'text-red-700' : 'text-slate-600'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center rounded-full px-4 py-1 transition-colors ${
                  activeTab === 'vocab' ? 'bg-red-50' : ''
                }`}
              >
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>Словарь</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('roadmap');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold transition-colors ${
                activeTab === 'roadmap' ? 'text-red-700' : 'text-slate-600'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center rounded-full px-4 py-1 transition-colors ${
                  activeTab === 'roadmap' ? 'bg-red-50' : ''
                }`}
              >
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>Карта</span>
            </button>
          </div>
        </nav>
      )}

      {isGrammarOpen && (
        <GrammarDialog
          isOpen={isGrammarOpen}
          onClose={() => setIsGrammarOpen(false)}
        />
      )}

      <ProfileChooserOverlay />

      {isProfileModalOpen && <ProfileModal />}
    </div>
  );
}
