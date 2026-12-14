'use client';

import React, { useEffect, useState } from 'react';
import {
  Mic,
  FileText,
  CheckCircle2,
  Clock,
  GraduationCap,
  MessageSquare,
} from 'lucide-react';
import { ROLEPLAY_SCENARIOS } from '@/content/roleplay-scenarios';
import { SPEAKING_TASKS } from '@/content/speaking-tasks';
import { WRITING_TASKS } from '@/content/writing-tasks';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
} from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import { useAppStore } from '@/store/useAppStore';

const SPEAKING_BADGE: Record<'dialogue' | 'picture' | 'monologue', string> = {
  dialogue: 'Zadanie 3 • Диалог',
  picture: 'Zadanie 1 • Картинка',
  monologue: 'Zadanie 2 • Монолог',
};

const WRITING_BADGE: Record<'email' | 'ogloszenie' | 'zaproszenie', string> = {
  email: 'E-mail',
  ogloszenie: 'Ogłoszenie',
  zaproszenie: 'Zaproszenie',
};

export function ExamB1Tab() {
  const { completedItems, setView } = useAppStore();
  const [aiAvailable, setAiAvailable] = useState(
    () =>
      AI_FEATURES_ENABLED &&
      Boolean(getCachedServerCapabilities()?.aiEvaluate)
  );

  useEffect(() => {
    if (!AI_FEATURES_ENABLED) return;
    const cached = getCachedServerCapabilities();
    if (cached !== null) {
      setAiAvailable(cached.aiEvaluate);
      return;
    }
    let active = true;
    void probeServerCapabilities().then((caps) => {
      if (active) setAiAvailable(caps.aiEvaluate);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      {/* Intro Banner */}
      <section className="editorial-hero rounded-2xl border p-5 space-y-2">
        <div className="flex items-center gap-2 text-slate-900">
          <GraduationCap className="h-5 w-5 text-[#C81E3A]" aria-hidden="true" />
          <h2 className="text-base sm:text-lg font-extrabold">
            Экзаменационный тренажёр B1 (Rezydent UE): Речь и Письмо
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Тренажёр отрабатывает реальные форматы государственного экзамена B1: устные{' '}
          <strong>Zadanie 1–3</strong> (с живым чек-листом, записью голоса и сравнением с эталоном) и короткие письменные формы{' '}
          <strong>Pisanie</strong> (e-mail, объявление, приглашение). Все выявленные устные и письменные кальки автоматически попадают в «Радар калек».
        </p>
      </section>

      {/* Section 0: Живой AI-собеседник */}
      {aiAvailable && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              <h3 className="text-base font-extrabold text-slate-900">
                Живой AI-собеседник (Повседневная Польша)
              </h3>
            </div>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-800 border border-indigo-200">
              Голос + Нейроозвучка + Разбор калек
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {ROLEPLAY_SCENARIOS.map((sc) => (
              <article
                key={sc.id}
                className="editorial-card rounded-2xl border p-4 flex flex-col justify-between gap-3 hover:border-indigo-300 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xl">{sc.iconEmoji}</span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                      {sc.defaultLevel}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{sc.titlePl}</h4>
                  <p className="text-xs text-slate-600">{sc.titleRu}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setView({ mode: 'ai_roleplay', scenarioId: sc.id })
                  }
                  className="w-full rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700 transition-colors"
                >
                  Открыть диалог →
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Section 1: Mówienie B1 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Mic className="h-5 w-5 text-red-600" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-slate-900">
              Устная часть (Mówienie • Zadanie 1–3)
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {SPEAKING_TASKS.filter((t) => Boolean(completedItems[t.id])).length} /{' '}
            {SPEAKING_TASKS.length} пройдено
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {SPEAKING_TASKS.map((task) => {
            const done = completedItems[task.id];
            return (
              <article
                key={task.id}
                className="editorial-card rounded-2xl border p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700 border border-red-200">
                      {SPEAKING_BADGE[task.type]}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                      {task.level}
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        {done.scorePercent}%
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    {task.titlePl}
                  </h4>
                  <p className="text-xs text-slate-600">{task.titleRu}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {task.prepTimeSec}с + {task.speakTimeSec}с • ≥ {task.minWords} сл.
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setView({ mode: 'speaking_exam', taskId: task.id })
                    }
                    className="rounded-xl bg-[#C81E3A] border-b-2 border-[#9B152B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#A6162E] active:translate-y-px transition-all"
                  >
                    {done ? 'Тренировать ещё →' : 'Начать речь →'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Pisanie B1 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-slate-900">
              Письменная часть (Pisanie • Короткие формы B1)
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {WRITING_TASKS.filter((t) => Boolean(completedItems[t.id])).length} /{' '}
            {WRITING_TASKS.length} пройдено
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {WRITING_TASKS.map((task) => {
            const done = completedItems[task.id];
            return (
              <article
                key={task.id}
                className="editorial-card rounded-2xl border p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-800 border border-indigo-200">
                      {WRITING_BADGE[task.formType]}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                      {task.level}
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        {done.scorePercent}%
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    {task.titlePl}
                  </h4>
                  <p className="text-xs text-slate-600">{task.titleRu}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-500">
                    Объём: {task.minWords}–{task.maxWords} слов
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setView({ mode: 'writing_exam', taskId: task.id })
                    }
                    className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    {done ? 'Переписать →' : 'Написать текст →'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
