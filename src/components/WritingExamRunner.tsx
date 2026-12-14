'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Volume2,
  Eye,
  Sparkles,
  FileText,
  Loader2,
} from 'lucide-react';
import { getWritingTaskById } from '@/content/writing-tasks';
import { AiExamEvaluation, evaluateExamOnServer } from '@/lib/ai-client';
import { mapAiCorrectionToInterferenceTag } from '@/lib/ai-learning-bridge';
import { evaluateWritingResponse } from '@/lib/exam-evaluator';
import { playPolishAudio } from '@/lib/audio';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
} from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import { AiEvaluationCard } from '@/components/AiEvaluationCard';
import { PolishDiacriticBar, insertTextAtCursor } from '@/components/PolishDiacriticBar';
import { useAppStore } from '@/store/useAppStore';

interface WritingExamRunnerProps {
  taskId: string;
}

const FORM_TYPE_LABEL: Record<'email' | 'ogloszenie' | 'zaproszenie', string> = {
  email: 'E-mail (Письмо)',
  ogloszenie: 'Ogłoszenie (Объявление)',
  zaproszenie: 'Zaproszenie (Приглашение)',
};

export function WritingExamRunner({ taskId }: WritingExamRunnerProps) {
  const { setView, recordAttempt, markItemCompleted, logInterferenceError } =
    useAppStore();
  const task = getWritingTaskById(taskId);

  const [examMode, setExamMode] = useState<'training' | 'exam'>('training');
  const [text, setText] = useState<string>('');
  const [hasChecked, setHasChecked] = useState<boolean>(false);
  const [showSample, setShowSample] = useState<boolean>(false);
  const [savedScore, setSavedScore] = useState<number | null>(null);
  const [aiEvaluateAvailable, setAiEvaluateAvailable] = useState(
    () =>
      AI_FEATURES_ENABLED &&
      Boolean(getCachedServerCapabilities()?.aiEvaluate)
  );
  const [isEvaluatingAi, setIsEvaluatingAi] = useState(false);
  const [aiEvaluation, setAiEvaluation] = useState<AiExamEvaluation | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  React.useEffect(() => {
    if (!AI_FEATURES_ENABLED) return;
    if (getCachedServerCapabilities() !== null) return;
    let active = true;
    void probeServerCapabilities().then((caps) => {
      if (active) setAiEvaluateAvailable(AI_FEATURES_ENABLED && caps.aiEvaluate);
    });
    return () => {
      active = false;
    };
  }, []);

  const evaluation = useMemo(() => {
    if (!task) return null;
    return evaluateWritingResponse({ task, text });
  }, [task, text]);

  if (!task || !evaluation) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-3">
        <p className="text-sm font-bold text-slate-700">Письменное задание не найдено.</p>
        <button
          type="button"
          onClick={() => setView({ mode: 'dashboard' })}
          className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
        >
          Вернуться на главную
        </button>
      </div>
    );
  }

  const handleCheckAndSave = async () => {
    setHasChecked(true);
    if (evaluation.wordCount === 0) return;

    for (const calque of evaluation.caughtCalques) {
      await logInterferenceError(calque.tag, task.id, calque.matchedText);
    }

    await recordAttempt(evaluation.passed, {
      exerciseId: task.id,
      moduleId: 'exam-b1',
      skill: 'writing',
      grammarTag: `Pisanie B1 • ${FORM_TYPE_LABEL[task.formType]}`,
    });
    await markItemCompleted(task.id, 'test', evaluation.scorePercent);
    setSavedScore(evaluation.scorePercent);
  };

  const handleEvaluateWithAi = async () => {
    if (evaluation.wordCount === 0) return;
    setIsEvaluatingAi(true);
    setAiError(null);
    try {
      const res = await evaluateExamOnServer({
        kind: 'writing',
        level: task.level,
        taskTitlePl: task.titlePl,
        promptPl: task.promptPl,
        promptRu: task.promptRu,
        requirements: task.requirementsRu,
        checkpoints: task.checkpoints.map((c) => ({
          id: c.id,
          labelRu: c.labelRu,
        })),
        sampleAnswerPl: task.sampleAnswer.textPl,
        userText: text.trim(),
        minWords: task.minWords,
        maxWords: task.maxWords,
      });
      if (!res.ok) {
        setAiError(res.error);
        return;
      }
      setAiEvaluation(res.evaluation);
      for (const correction of res.evaluation.corrections) {
        const tag = mapAiCorrectionToInterferenceTag(correction);
        if (tag) {
          await logInterferenceError(tag, task.id, correction.original);
        }
      }
    } finally {
      setIsEvaluatingAi(false);
    }
  };

  const wordStatusBadge =
    evaluation.wordRangeStatus === 'optimal'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : evaluation.wordRangeStatus === 'too_long'
      ? 'border-amber-200 bg-amber-50 text-amber-900'
      : 'border-slate-200 bg-slate-100 text-slate-700';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setView({ mode: 'dashboard' })}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Назад к тренажёру B1
        </button>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setExamMode('training')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              examMode === 'training'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Тренировка (с подсказками)
          </button>
          <button
            type="button"
            onClick={() => setExamMode('exam')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              examMode === 'exam'
                ? 'bg-red-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Экзамен (без клише)
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
        {/* Task Prompt */}
        <section className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-800 border border-indigo-200">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              {FORM_TYPE_LABEL[task.formType]}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
              Уровень {task.level}
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Рекомендуемый объём: {task.minWords}–{task.maxWords} слов
          </span>
        </div>

        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {task.titlePl}
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">{task.titleRu}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
          <p className="text-sm sm:text-base font-semibold text-slate-900">
            {task.promptPl}
          </p>
          <p className="text-xs sm:text-sm text-slate-600">{task.promptRu}</p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 pt-1">
            {task.requirementsRu.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Writing Editor & Live Counters */}
      <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="b1-writing-editor"
            className="text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Ваш текст на польском языке
          </label>
          <span className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${wordStatusBadge}`}>
            Слов: {evaluation.wordCount} (норма {task.minWords}–{task.maxWords})
          </span>
        </div>

        <textarea
          id="b1-writing-editor"
          ref={textareaRef}
          lang="pl"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSavedScore(null);
            setAiError(null);
          }}
          rows={8}
          placeholder="Напишите работу здесь... (польские буквы можно вставлять кнопками ниже или через Alt + буква)"
          className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base sm:text-sm text-slate-900 leading-relaxed focus:border-red-600 focus:outline-hidden focus:ring-2 focus:ring-red-600/15"
        />

        <PolishDiacriticBar
          onInsert={(ch) =>
            insertTextAtCursor(textareaRef.current, text, ch, setText)
          }
        />

        {/* Structural Checkpoints */}
        <div className="space-y-2 pt-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
            Чек-лист структуры письма ({evaluation.passedCheckpointsCount}/
            {evaluation.totalCheckpointsCount})
          </span>
          <div className="grid gap-2 sm:grid-cols-2">
            {evaluation.checkpointResults.map((cp) => (
              <div
                key={cp.id}
                className={`rounded-xl border p-3 text-xs transition-colors ${
                  cp.passed
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-start gap-2">
                  {cp.passed ? (
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="h-4 w-4 text-slate-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-0.5">
                    <span className="font-bold block">{cp.labelRu}</span>
                    {!cp.passed && examMode === 'training' && (
                      <span className="text-[11px] text-indigo-800 block">
                        Клише: «{cp.hintPl}»
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Calque Alerts */}
        {evaluation.caughtCalques.length > 0 && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-900 uppercase">
              <AlertTriangle className="h-4 w-4 text-rose-600" aria-hidden="true" />
              Обнаружены кальки ({evaluation.caughtCalques.length})
            </div>
            <ul className="space-y-1.5 text-xs text-rose-950">
              {evaluation.caughtCalques.map((c, i) => (
                <li
                  key={`${c.tag}-${i}`}
                  className="rounded-lg border border-rose-200 bg-white/85 p-2.5"
                >
                  <span className="font-bold block">
                    «{c.matchedText}» — {c.labelRu}
                  </span>
                  <span className="text-slate-700 block mt-0.5">{c.feedbackRu}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasChecked && evaluation.wordCount > 0 && (
          <div
            className={`rounded-xl border p-4 text-xs sm:text-sm space-y-1 ${
              evaluation.passed && evaluation.caughtCalques.length === 0
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
          >
            <div className="font-extrabold">
              Оценка работы: {evaluation.scorePercent}%
            </div>
            <p>{evaluation.feedbackRu}</p>
          </div>
        )}

        {aiError && (
          <p
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
          >
            {aiError}
          </p>
        )}

        {aiEvaluation && <AiEvaluationCard evaluation={aiEvaluation} />}

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSample((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {showSample ? 'Скрыть образец' : 'Показать образец B1'}
            </button>

            <button
              type="button"
              onClick={() => playPolishAudio(undefined, task.sampleAnswer.textPl)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Volume2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
              Озвучить образец
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {aiEvaluateAvailable && (
              <button
                type="button"
                disabled={evaluation.wordCount === 0 || isEvaluatingAi}
                onClick={() => void handleEvaluateWithAi()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-indigo-700 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
              >
                {isEvaluatingAi ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
                {isEvaluatingAi ? 'Проверяет AI...' : 'AI-разбор B1'}
              </button>
            )}

            <button
              type="button"
              disabled={evaluation.wordCount === 0}
              onClick={handleCheckAndSave}
              className="rounded-xl bg-red-600 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-red-700 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
            >
              Проверить и сохранить результат
            </button>
          </div>
        </div>

        {savedScore !== null && (
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Работа оценена на {savedScore}% и добавлена в прогресс навыка «Письмо».
          </p>
        )}

        {showSample && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2 text-xs sm:text-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-800 block">
              Образец экзаменационного ответа:
            </span>
            <p className="whitespace-pre-line font-semibold text-slate-900">
              {task.sampleAnswer.textPl}
            </p>
            <p className="text-slate-600">{task.sampleAnswer.translationRu}</p>
          </div>
        )}
      </section>
      </div>
    </div>
  );
}
