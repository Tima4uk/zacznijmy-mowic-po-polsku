'use client';

import React, { useMemo } from 'react';
import {
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Award,
  AlertTriangle,
  Target,
} from 'lucide-react';
import { CourseModule } from '@/types/curriculum';
import { useAppStore } from '@/store/useAppStore';
import { INTERFERENCE_TAG_META, estimateLessonMinutes, selectWeakSpotExercises } from '@/lib/adaptive';

interface LessonsTabProps {
  activeModule: CourseModule;
}

export function LessonsTab({ activeModule }: LessonsTabProps) {
  const { completedItems, interferenceLogs, exerciseStats, setView } = useAppStore();

  const weakSpotItems = useMemo(
    () =>
      selectWeakSpotExercises({
        exerciseStats,
        interferenceLogs,
        limit: 20,
      }),
    [exerciseStats, interferenceLogs]
  );

  const isQuestCompleted = Boolean(completedItems[activeModule.quest.id]);
  const isTestCompleted = Boolean(completedItems[activeModule.finalTest.id]);
  const firstUncompletedLessonId = activeModule.lessons.find(
    (l) => !completedItems[l.id]
  )?.id;
  const activeStepId =
    firstUncompletedLessonId ??
    (!isQuestCompleted
      ? activeModule.quest.id
      : !isTestCompleted
      ? activeModule.finalTest.id
      : null);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          Пошаговый маршрут Модуля {activeModule.releaseNumber} ({activeModule.level})
        </h2>

        {/* Vertical Learning Path Stepper */}
        <div className="relative pl-8 sm:pl-10 space-y-4 before:absolute before:left-[13px] sm:before:left-[15px] before:top-6 before:bottom-6 before:w-0.5 before:bg-slate-200">
          {activeModule.lessons.map((lesson, idx) => {
            const doneRecord = completedItems[lesson.id];
            const isActiveStep = activeStepId === lesson.id;
            return (
              <div key={lesson.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 sm:-left-10 top-5 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 text-xs font-extrabold transition-colors ${
                    doneRecord
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : isActiveStep
                      ? 'border-[#C81E3A] bg-[#C81E3A] text-white ring-4 ring-red-100'
                      : 'border-slate-300 bg-white text-slate-500'
                  }`}
                >
                  {doneRecord ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    idx + 1
                  )}
                </span>

                <article
                  className={`editorial-card rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                    isActiveStep
                      ? 'border-[#C81E3A] ring-1 ring-red-200'
                      : 'hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                        Урок {lesson.number}
                      </span>
                      <span className="text-xs text-slate-500 tabular-nums">
                        ~{estimateLessonMinutes(lesson)} мин • {lesson.exercises.length} упр.
                      </span>
                      {isActiveStep && (
                        <span className="rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700 border border-red-200">
                          Текущий шаг
                        </span>
                      )}
                      {doneRecord && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200 tabular-nums">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Пройдено ({doneRecord.scorePercent}%)
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {lesson.titlePl}
                    </h3>
                    <p className="text-sm text-slate-600">{lesson.titleRu}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setView({ mode: 'lesson', lessonId: lesson.id })}
                    className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-white shrink-0 transition-all ${
                      isActiveStep
                        ? 'bg-[#C81E3A] border-b-2 border-[#9B152B] hover:bg-[#A6162E] active:translate-y-px'
                        : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    {doneRecord ? 'Повторить урок' : 'Начать урок →'}
                  </button>
                </article>
              </div>
            );
          })}

          {/* Practical Quest Step */}
          <div className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-8 sm:-left-10 top-5 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 text-xs font-extrabold ${
                isQuestCompleted
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : activeStepId === activeModule.quest.id
                  ? 'border-amber-500 bg-amber-500 text-white ring-4 ring-amber-100'
                  : 'border-amber-300 bg-amber-50 text-amber-800'
              }`}
            >
              <MapPin className="h-4 w-4" />
            </span>

            <article
              className={`rounded-2xl border-2 border-amber-300 bg-amber-50/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                activeStepId === activeModule.quest.id ? 'shadow-sm' : ''
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-200/80 px-2 py-0.5 text-xs font-bold text-amber-950">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Практическая миссия в городе
                  </span>
                  {isQuestCompleted && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Миссия пройдена!
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {activeModule.quest.title}
                </h3>
                <p className="text-sm text-slate-700">
                  {activeModule.quest.descriptionRu}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setView({ mode: 'quest' })}
                className="rounded-xl bg-amber-600 border-b-2 border-amber-800 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-amber-700 active:translate-y-px shrink-0 transition-all"
              >
                Запустить миссию →
              </button>
            </article>
          </div>

          {/* Final Test Step */}
          <div className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-8 sm:-left-10 top-5 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 text-xs font-extrabold ${
                isTestCompleted
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : activeStepId === activeModule.finalTest.id
                  ? 'border-[#C81E3A] bg-[#C81E3A] text-white ring-4 ring-red-100'
                  : 'border-red-200 bg-red-50 text-red-700'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
            </span>

            <article className="rounded-2xl border-2 border-red-200 bg-red-50/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-red-100 px-2 py-0.5 text-xs font-bold text-red-800">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Итоговый тест Модуля {activeModule.releaseNumber} (Порог{' '}
                    {activeModule.finalTest.passingScorePercent}%)
                  </span>
                  {isTestCompleted && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800 tabular-nums">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      Зачтено ({completedItems[activeModule.finalTest.id]?.scorePercent}%)
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Контрольный срез Модуля {activeModule.releaseNumber} (
                  {activeModule.finalTest.exercises.length} заданий)
                </h3>
                <p className="text-sm text-slate-700">
                  Проверяет ключевую грамматику, словарь, ложные друзья и самостоятельное построение фраз.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setView({ mode: 'final_test' })}
                className="rounded-xl bg-[#C81E3A] border-b-2 border-[#9B152B] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#A6162E] active:translate-y-px shrink-0 transition-all"
              >
                Пройти тест →
              </button>
            </article>
          </div>
        </div>
      </div>

      {/* Right Sidebar: Learning Objectives & Interference Radar */}
      <aside className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:content-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Цели Модуля {activeModule.releaseNumber}
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {activeModule.learningGoalsRu.map((goal, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2
                  className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Радар калек и ловушек
            </h2>
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
          </div>

          {weakSpotItems.length > 0 && (
            <button
              type="button"
              onClick={() => setView({ mode: 'weak_spots' })}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-rose-700 transition-colors"
            >
              <Target className="h-4 w-4" aria-hidden="true" />
              Работа над ошибками ({weakSpotItems.length})
            </button>
          )}

          {interferenceLogs.length === 0 ? (
            <p className="text-xs text-slate-600 leading-relaxed">
              Пока не зафиксировано ошибок восточнославянской интерференции. Если при вводе ответа вы используете кальку (например, «pracowam» или «jestem programista»), она появится здесь с разбором.
            </p>
          ) : (
            <ul className="space-y-2 text-xs">
              {interferenceLogs.slice(0, 5).map((log, i) => {
                const meta = INTERFERENCE_TAG_META[log.tag];
                return (
                  <li
                    key={`${log.exerciseId}-${log.timestamp}-${i}`}
                    className="rounded-xl border border-rose-200 bg-rose-50/70 p-2.5 text-rose-950 space-y-1"
                  >
                    <span className="font-bold block">
                      {meta?.labelRu ?? log.tag}
                    </span>
                    <span className="block text-rose-900">
                      Ваш ввод: «{log.userInput}»
                    </span>
                    {meta?.tipRu && (
                      <span className="block text-[11px] text-slate-600 leading-snug">
                        💡 {meta.tipRu}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
