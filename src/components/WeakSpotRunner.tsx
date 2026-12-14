'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Brain,
  CheckCircle2,
  Loader2,
  Sparkles,
  Target,
} from 'lucide-react';
import { ALL_MODULES, getModuleById } from '@/content/modules';
import { getAllPackWords } from '@/content/vocab-packs';
import {
  selectWeakSpotExercises,
  WeakSpotExerciseItem,
} from '@/lib/adaptive';
import { generateAiDrillOnServer } from '@/lib/ai-client';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
} from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import { isCardReviewed } from '@/lib/srs';
import { ExerciseCard } from './ExerciseCard';
import { useAppStore } from '@/store/useAppStore';

export function WeakSpotRunner() {
  const {
    selectedModuleId,
    exerciseStats,
    interferenceLogs,
    srsCards,
    customWords,
    setView,
  } = useAppStore();

  // Фиксируем очередь на старте тренировки, чтобы после верного ответа
  // (который сбрасывает needsReview=false) оставшиеся индексы не смещались.
  const [queue, setQueue] = useState<WeakSpotExerciseItem[]>(() =>
    selectWeakSpotExercises({
      exerciseStats,
      interferenceLogs,
      limit: 12,
    })
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [firstTryResolved, setFirstTryResolved] = useState(0);
  const [retriedIds, setRetriedIds] = useState<Record<string, boolean>>({});
  const [attemptKeys, setAttemptKeys] = useState<Record<string, number>>({});
  const [strictDiacritics, setStrictDiacritics] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const [aiAvailable, setAiAvailable] = useState(
    () =>
      AI_FEATURES_ENABLED &&
      Boolean(getCachedServerCapabilities()?.aiEvaluate)
  );
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiDrillError, setAiDrillError] = useState<string | null>(null);

  useEffect(() => {
    if (!AI_FEATURES_ENABLED) return;
    if (getCachedServerCapabilities() !== null) return;
    let active = true;
    void probeServerCapabilities().then((caps) => {
      if (active) setAiAvailable(AI_FEATURES_ENABLED && caps.aiEvaluate);
    });
    return () => {
      active = false;
    };
  }, []);

  const currentItem = queue[currentIdx];
  const currentAttemptNum = currentItem
    ? attemptKeys[currentItem.exercise.id] ?? 0
    : 0;
  const isRetryRound = currentItem
    ? Boolean(retriedIds[currentItem.exercise.id]) && currentAttemptNum > 0
    : false;

  const handleGenerateAiDrill = async () => {
    if (isGeneratingAi) return;
    setIsGeneratingAi(true);
    setAiDrillError(null);

    try {
      const weakGrammarTags = Object.values(exerciseStats)
        .filter((s) => s.needsReview || s.wrongCount > 0)
        .sort((a, b) => b.wrongCount - a.wrongCount)
        .slice(0, 6)
        .map((s) => s.grammarTag);

      const interferenceTags = Array.from(
        new Set(interferenceLogs.map((l) => l.tag))
      ).slice(0, 6);

      const sampleErrors = interferenceLogs
        .slice(0, 8)
        .map((l) => l.userInput.trim())
        .filter(Boolean);

      const vocabLookup = new Map<string, string>();
      for (const m of ALL_MODULES) {
        for (const v of m.vocabulary) {
          vocabLookup.set(v.id, v.pl);
        }
      }
      for (const pw of getAllPackWords()) {
        vocabLookup.set(pw.id, pw.pl);
      }
      for (const cw of customWords) {
        vocabLookup.set(cw.id, cw.pl);
      }

      const now = Date.now();
      const dueVocabPl = Object.values(srsCards)
        .filter((c) => c.lapses > 0 || (isCardReviewed(c) && c.dueTimestamp <= now))
        .slice(0, 10)
        .map((c) => vocabLookup.get(c.vocabId))
        .filter((w): w is string => Boolean(w));

      const mod = getModuleById(selectedModuleId);
      const level = mod.level === 'B2' ? 'B1' : mod.level;

      const res = await generateAiDrillOnServer({
        level,
        weakGrammarTags,
        interferenceTags,
        sampleErrors,
        dueVocabPl,
        count: 5,
      });

      if (!res.ok) {
        setAiDrillError(res.error);
        return;
      }

      const aiItems: WeakSpotExerciseItem[] = res.exercises.map((exercise) => ({
        exercise,
        moduleId: 'ai-drill',
        moduleReleaseNumber: 0,
        sourceLabelRu: 'AI-тренировка',
        priorityScore: 100,
        wrongCount: 0,
        lastWrongTimestamp: 0,
        reasonRu: 'Персональное задание по ошибкам',
      }));

      setQueue(aiItems);
      setCurrentIdx(0);
      setFirstTryResolved(0);
      setRetriedIds({});
      setAttemptKeys({});
      setIsDone(false);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleExerciseComplete = (wasCorrectFirstTry: boolean) => {
    if (!currentItem) return;
    const exId = currentItem.exercise.id;
    let nextQueue = queue;

    if (wasCorrectFirstTry) {
      setFirstTryResolved((c) => c + 1);
    } else if (!retriedIds[exId]) {
      setRetriedIds((prev) => ({ ...prev, [exId]: true }));
      setAttemptKeys((prev) => ({ ...prev, [exId]: (prev[exId] ?? 0) + 1 }));
      nextQueue = [...queue, currentItem];
      setQueue(nextQueue);
    }

    if (currentIdx + 1 < nextQueue.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsDone(true);
    }
  };

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => setView({ mode: 'dashboard' })}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        На главный экран
      </button>

      <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700">
            <Target className="h-4 w-4" aria-hidden="true" />
            <span>Адаптивный тренажёр • Работа над ошибками</span>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
            <input
              type="checkbox"
              checked={strictDiacritics}
              onChange={(e) => setStrictDiacritics(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 accent-red-600"
            />
            <span>Строгая проверка диакритики (B1/B2)</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Закрываем слабые места и польские ловушки
            </h1>
            <p className="text-sm text-slate-700">
              Сюда попадают задания, в которых ранее была ошибка или восточнославянская калька. Как только вы решите упражнение верно с первой попытки — оно уйдёт из списка слабых мест.
            </p>
          </div>

          {aiAvailable && (
            <button
              type="button"
              disabled={isGeneratingAi}
              onClick={() => void handleGenerateAiDrill()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-55 shrink-0 transition-colors"
            >
              {isGeneratingAi ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
              {isGeneratingAi
                ? 'Генерирую 5 заданий...'
                : 'Сгенерировать свежую AI-тренировку (5 упр.)'}
            </button>
          )}
        </div>

        {aiDrillError && (
          <p className="rounded-xl border border-rose-300 bg-white px-3 py-2 text-xs font-medium text-rose-800">
            {aiDrillError}
          </p>
        )}
      </div>

      {queue.length === 0 && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center space-y-4">
          <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-slate-900">
            Открытых ошибок пока нет!
          </h2>
          <p className="text-sm text-slate-700 max-w-md mx-auto">
            {aiAvailable
              ? 'Все встреченные ранее сложные задания уже отработаны без ошибок. Продолжайте уроки, повторите SRS или попросите AI создать персональный мини-сет на 5 заданий.'
              : 'Все встреченные ранее сложные задания уже отработаны без ошибок. Продолжайте уроки или повторите слова в SRS.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {aiAvailable && (
              <button
                type="button"
                disabled={isGeneratingAi}
                onClick={() => void handleGenerateAiDrill()}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-55"
              >
                {isGeneratingAi ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
                {isGeneratingAi
                  ? 'Генерирую...'
                  : 'Сгенерировать свежую AI-тренировку (5 упр.)'}
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                setView({
                  mode: 'srs_session',
                  drillMode: 'context',
                  packId: 'due_srs',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
            >
              <Brain className="h-4 w-4" aria-hidden="true" />
              Повторить слова (Due SRS)
            </button>
            <button
              type="button"
              onClick={() => setView({ mode: 'dashboard' })}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              На главный экран
            </button>
          </div>
        </div>
      )}

      {queue.length > 0 && !isDone && currentItem && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
            <span>
              Задание {currentIdx + 1} из {queue.length}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-800">
                {currentItem.moduleReleaseNumber > 0
                  ? `Модуль ${currentItem.moduleReleaseNumber} • `
                  : ''}
                {currentItem.sourceLabelRu} • {currentItem.reasonRu}
              </span>
              {isRetryRound && (
                <span className="rounded-lg border border-amber-300 bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
                  🔁 Контрольный повтор
                </span>
              )}
            </div>
          </div>

          <progress
            value={currentIdx + 1}
            max={queue.length}
            className="h-2 w-full overflow-hidden rounded-full bg-slate-200 accent-rose-600"
          />

          <ExerciseCard
            key={`${currentItem.exercise.id}-${currentAttemptNum}`}
            exercise={currentItem.exercise}
            moduleId={currentItem.moduleId}
            strictDiacritics={strictDiacritics}
            onComplete={handleExerciseComplete}
          />
        </div>
      )}

      {queue.length > 0 && isDone && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 sm:p-8 text-center space-y-4">
          <Award className="h-12 w-12 text-emerald-600 mx-auto" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-slate-900">
            Серия работы над ошибками завершена!
          </h2>
          <p className="text-sm text-slate-700 max-w-md mx-auto">
            Пройдено этапов: {queue.length}. Решено чисто с первой попытки:{' '}
            <strong>{firstTryResolved}</strong>. Задания, решённые чисто, автоматически сняты со статуса повторения.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {aiAvailable && (
              <button
                type="button"
                disabled={isGeneratingAi}
                onClick={() => void handleGenerateAiDrill()}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-55"
              >
                {isGeneratingAi ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
                {isGeneratingAi
                  ? 'Генерирую...'
                  : 'Ещё 5 свежих AI-заданий'}
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                setView({
                  mode: 'srs_session',
                  drillMode: 'context',
                  packId: 'due_srs',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
            >
              <Brain className="h-4 w-4" aria-hidden="true" />
              Перейти к Due SRS
            </button>
            <button
              type="button"
              onClick={() => setView({ mode: 'dashboard' })}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              На главный экран
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
