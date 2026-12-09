'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Award,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { getLoadedModuleById, loadModuleById } from '@/content/modules/loader';
import { CourseModule, Exercise } from '@/types/curriculum';
import { ExerciseCard } from './ExerciseCard';
import { DialoguePlayer } from './DialoguePlayer';
import { useAppStore } from '@/store/useAppStore';
import { estimateLessonMinutes } from '@/lib/adaptive-meta';

interface LessonRunnerProps {
  lessonId: string;
  onOpenGrammar: () => void;
}

export function LessonRunner({ lessonId, onOpenGrammar }: LessonRunnerProps) {
  const { selectedModuleId, setView, markItemCompleted } = useAppStore();
  const [activeModule, setActiveModule] = useState<CourseModule | null>(
    () => getLoadedModuleById(selectedModuleId) ?? null
  );

  useEffect(() => {
    let active = true;
    const cached = getLoadedModuleById(selectedModuleId);
    if (cached) {
      setActiveModule(cached);
      return;
    }
    void loadModuleById(selectedModuleId).then((mod) => {
      if (active) setActiveModule(mod);
    });
    return () => {
      active = false;
    };
  }, [selectedModuleId]);

  const [phase, setPhase] = useState<
    'theory' | 'exercises' | 'retry_mistakes' | 'completed'
  >('theory');
  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [mistakeQueue, setMistakeQueue] = useState<Exercise[]>([]);
  const [initialMistakesCount, setInitialMistakesCount] = useState(0);
  const [retryIdx, setRetryIdx] = useState(0);
  const [retryNonce, setRetryNonce] = useState(0);
  const [retryFailCounts, setRetryFailCounts] = useState<Record<string, number>>(
    {}
  );

  if (!activeModule) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-semibold text-slate-500 shadow-2xs">
        Загрузка урока...
      </div>
    );
  }

  const lesson =
    activeModule.lessons.find((l) => l.id === lessonId) ??
    activeModule.lessons[0];
  const currentExercise = lesson.exercises[currentExIndex];
  const retryExercise = mistakeQueue[retryIdx];

  const finishLessonWithHonestScore = async (correctCount: number) => {
    const scorePercent = Math.round(
      (correctCount / Math.max(1, lesson.exercises.length)) * 100
    );
    await markItemCompleted(lesson.id, 'lesson', scorePercent);
    setPhase('completed');
  };

  const handleExerciseComplete = async (wasCorrectFirstTry: boolean) => {
    const nextCorrect = firstTryCorrectCount + (wasCorrectFirstTry ? 1 : 0);
    setFirstTryCorrectCount(nextCorrect);

    const nextMistakes = wasCorrectFirstTry
      ? mistakeQueue
      : [...mistakeQueue, currentExercise];
    if (!wasCorrectFirstTry) {
      setMistakeQueue(nextMistakes);
    }

    if (currentExIndex + 1 < lesson.exercises.length) {
      setCurrentExIndex(currentExIndex + 1);
    } else if (nextMistakes.length > 0) {
      setInitialMistakesCount(nextMistakes.length);
      setRetryIdx(0);
      setRetryNonce(0);
      setPhase('retry_mistakes');
    } else {
      await finishLessonWithHonestScore(nextCorrect);
    }
  };

  const handleRetryComplete = async (wasCorrectFirstTry: boolean) => {
    if (!retryExercise) return;
    let nextQueue = mistakeQueue;
    if (!wasCorrectFirstTry && (retryFailCounts[retryExercise.id] ?? 0) < 1) {
      setRetryFailCounts((prev) => ({
        ...prev,
        [retryExercise.id]: (prev[retryExercise.id] ?? 0) + 1,
      }));
      nextQueue = [...mistakeQueue, retryExercise];
      setMistakeQueue(nextQueue);
    }

    if (retryIdx + 1 < nextQueue.length) {
      setRetryIdx(retryIdx + 1);
      setRetryNonce((n) => n + 1);
    } else {
      await finishLessonWithHonestScore(firstTryCorrectCount);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setView({ mode: 'dashboard' })}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          К карте Модуля {activeModule.releaseNumber}
        </button>

        <button
          type="button"
          onClick={onOpenGrammar}
          className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-800 hover:bg-red-100"
        >
          <Sparkles className="h-4 w-4 text-red-600" aria-hidden="true" />
          Шпаргалка и кальки
        </button>
      </div>

      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600">
          <span>Урок {lesson.number}</span>
          <span>•</span>
          <span>~{estimateLessonMinutes(lesson)} мин</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{lesson.titlePl}</h1>
        <p className="text-sm text-slate-600">{lesson.titleRu}</p>
      </div>

      {phase === 'theory' && (
        <div className="space-y-6">
          {/* Theory block */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-red-600" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-900">{lesson.theory.title}</h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {lesson.theory.summaryRu}
            </p>

            <div className="space-y-4">
              {lesson.theory.keyRules.map((rule, idx) => (
                <article
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5"
                >
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {rule.ruleTitle}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{rule.explanationRu}</p>
                  <div className="grid gap-2 sm:grid-cols-2 pt-1 text-xs sm:text-sm">
                    {rule.wrongExample && (
                      <div className="rounded-lg border border-red-200 bg-red-50/80 px-3 py-2 text-red-900">
                        <span className="font-bold block text-red-700">❌ Неверно (калька):</span>
                        <span className="line-through">{rule.wrongExample}</span>
                      </div>
                    )}
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-emerald-950">
                      <span className="font-bold block text-emerald-700">✅ По-польски:</span>
                      <span className="font-semibold">{rule.correctExample}</span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        ({rule.translationRu})
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {lesson.theory.table && (
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 font-semibold text-slate-700">
                    <tr>
                      {lesson.theory.table.headers.map((h, i) => (
                        <th key={i} className="px-3.5 py-2.5">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {lesson.theory.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3.5 py-2.5 ${
                              cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Optional Dialogue Block */}
          {lesson.dialogue && (
            <DialoguePlayer key={lesson.id} dialogue={lesson.dialogue} />
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setPhase('exercises')}
              className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-red-700 transition-colors"
            >
              Перейти к практике ({lesson.exercises.length} упражнений) →
            </button>
          </div>
        </div>
      )}

      {phase === 'exercises' && currentExercise && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>
              Упражнение {currentExIndex + 1} из {lesson.exercises.length}
            </span>
            <button
              type="button"
              onClick={() => setPhase('theory')}
              className="text-red-700 hover:underline"
            >
              Вернуться к теории урока
            </button>
          </div>
          <progress
            value={currentExIndex + 1}
            max={lesson.exercises.length}
            className="h-2 w-full overflow-hidden rounded-full bg-slate-200 accent-red-600"
          />

          <ExerciseCard
            key={currentExercise.id}
            exercise={currentExercise}
            moduleId={activeModule.id}
            onComplete={handleExerciseComplete}
          />
        </div>
      )}

      {phase === 'retry_mistakes' && retryExercise && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-900">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Круг закрепления ошибок ({retryIdx + 1} из {mistakeQueue.length})
              </div>
              <p className="text-xs text-amber-950">
                Решите задания, в которых была ошибка, чисто с первой попытки — так правило закрепится в памяти (итоговый % первой попытки сохраняется честно).
              </p>
            </div>
            <button
              type="button"
              onClick={() => void finishLessonWithHonestScore(firstTryCorrectCount)}
              className="rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 shrink-0"
            >
              Пропустить повтор
            </button>
          </div>

          <progress
            value={retryIdx + 1}
            max={mistakeQueue.length}
            className="h-2 w-full overflow-hidden rounded-full bg-slate-200 accent-amber-600"
          />

          <ExerciseCard
            key={`retry-${retryExercise.id}-${retryNonce}`}
            exercise={retryExercise}
            moduleId={activeModule.id}
            onComplete={handleRetryComplete}
          />
        </div>
      )}

      {phase === 'completed' && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center space-y-4">
          <Award className="h-12 w-12 text-emerald-600 mx-auto" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-slate-900">
            Урок {lesson.number} успешно пройден!
          </h2>
          {initialMistakesCount > 0 && (
            <p className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800">
              ✅ Закреплено ошибок в финальном круге: {initialMistakesCount}
            </p>
          )}
          <p className="text-sm text-slate-700 max-w-md mx-auto">
            Точность с первой попытки:{' '}
            <strong>
              {Math.round((firstTryCorrectCount / lesson.exercises.length) * 100)}%
            </strong>
            . Прогресс сохранён в локальной базе данных.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setView({ mode: 'dashboard' })}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Вернуться к карте курса
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
