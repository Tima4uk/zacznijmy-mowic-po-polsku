'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Lightbulb,
  Plus,
  Sparkles,
  Volume2,
  AlertCircle,
} from 'lucide-react';
import { AiCorrection, AiExamEvaluation } from '@/lib/ai-client';
import { buildCustomWordFromAiCorrection } from '@/lib/ai-learning-bridge';
import { playPolishAudio } from '@/lib/audio';
import { useAppStore } from '@/store/useAppStore';

const CATEGORY_META: Record<
  AiCorrection['category'],
  { label: string; className: string }
> = {
  grammar: {
    label: 'Грамматика',
    className: 'border-indigo-200 bg-indigo-50 text-indigo-800',
  },
  calque: {
    label: 'Калька',
    className: 'border-rose-200 bg-rose-50 text-rose-800',
  },
  vocabulary: {
    label: 'Лексика',
    className: 'border-amber-200 bg-amber-50 text-amber-900',
  },
  orthography: {
    label: 'Орфография',
    className: 'border-sky-200 bg-sky-50 text-sky-800',
  },
  register: {
    label: 'Регистр Pan/Pani',
    className: 'border-purple-200 bg-purple-50 text-purple-800',
  },
};

export function AiEvaluationCard({
  evaluation,
}: {
  evaluation: AiExamEvaluation;
}) {
  const { customWords, addCustomWord } = useAppStore();
  const [savedIndices, setSavedIndices] = useState<Record<number, boolean>>({});

  return (
    <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 p-4 sm:p-5 space-y-4 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-extrabold text-white">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            AI-разбор экзаменатора
          </span>
          <span className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-bold text-indigo-900">
            CEFR: {evaluation.cefrEstimate}
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-extrabold ${
            evaluation.passed
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-amber-300 bg-amber-50 text-amber-900'
          }`}
        >
          {evaluation.passed ? (
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
          )}
          {Math.round(evaluation.overallScore)}% •{' '}
          {evaluation.passed ? 'Зачёт' : 'Нужна доработка'}
        </span>
      </div>

      <p className="leading-relaxed font-medium text-slate-900">
        {evaluation.summaryRu}
      </p>

      {evaluation.strengthsRu.length > 0 && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 block">
            Что получилось хорошо
          </span>
          <ul className="space-y-1 text-xs text-emerald-950">
            {evaluation.strengthsRu.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {evaluation.corrections.length > 0 && (
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
            Точечные правки ({evaluation.corrections.length})
          </span>
          <div className="space-y-2">
            {evaluation.corrections.map((c, idx) => {
              const meta = CATEGORY_META[c.category] ?? CATEGORY_META.grammar;
              const alreadySaved =
                Boolean(savedIndices[idx]) ||
                customWords.some(
                  (w) =>
                    w.pl.trim().toLowerCase() ===
                    c.corrected.trim().toLowerCase()
                );
              const isCalqueOrRegister =
                c.category === 'calque' || c.category === 'register';

              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.className}`}
                      >
                        {meta.label}
                      </span>
                      {isCalqueOrRegister && (
                        <span className="rounded-md border border-rose-200 bg-rose-50/70 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                          Радар калек
                        </span>
                      )}
                      <span className="line-through text-rose-700 font-medium">
                        {c.original}
                      </span>
                      <span className="text-slate-400">→</span>
                      <span className="font-bold text-emerald-800">
                        {c.corrected}
                      </span>
                    </div>

                    {alreadySaved ? (
                      <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-800 shrink-0">
                        ✓ В SRS
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSavedIndices((prev) => ({ ...prev, [idx]: true }));
                          void addCustomWord(
                            buildCustomWordFromAiCorrection({
                              original: c.original,
                              corrected: c.corrected,
                              explanationRu: c.explanationRu,
                              contextSentencePl: evaluation.improvedVersionPl,
                            })
                          );
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 shrink-0"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />В мой SRS
                      </button>
                    )}
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {c.explanationRu}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {evaluation.improvedVersionPl && (
        <div className="rounded-xl border border-indigo-200 bg-white p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-800">
              Естественный польский вариант вашего ответа
            </span>
            <button
              type="button"
              onClick={() =>
                playPolishAudio(undefined, evaluation.improvedVersionPl)
              }
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <Volume2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
              Озвучить
            </button>
          </div>
          <p className="whitespace-pre-line font-semibold text-slate-900 leading-relaxed text-xs sm:text-sm">
            {evaluation.improvedVersionPl}
          </p>
        </div>
      )}

      {evaluation.nextTipRu && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
          <Lightbulb
            className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>
            <strong className="font-bold">Совет к следующей попытке:</strong>{' '}
            {evaluation.nextTipRu}
          </span>
        </div>
      )}
    </div>
  );
}
