'use client';

import React from 'react';
import { Lock } from 'lucide-react';
import { COURSE_ROADMAP } from '@/content/roadmap';
import { useAppStore } from '@/store/useAppStore';

interface RoadmapTabProps {
  onSelectAvailableModule: (moduleId: string) => void;
}

export function RoadmapTab({ onSelectAvailableModule }: RoadmapTabProps) {
  const { selectedModuleId } = useAppStore();

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Дорожная карта двухнедельных релизов: от A0 до сертификата B1 (Rezydent UE) и B2
        </h2>
        <p className="text-xs text-slate-600">
          Выберите любой открытый модуль, чтобы перейти к его урокам и миссиям.
        </p>
      </div>

      <div className="space-y-3">
        {COURSE_ROADMAP.map((item) => (
          <article
            key={item.moduleId}
            className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              item.status === 'available'
                ? 'border-red-300 bg-white shadow-xs'
                : item.examMilestone
                ? 'border-amber-300 bg-amber-50/40'
                : 'border-slate-200 bg-white/70 opacity-85'
            }`}
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white">
                  Релиз #{item.releaseNumber}
                </span>
                <span className="rounded-md bg-red-100 px-2 py-0.5 text-xs font-bold text-red-800">
                  Уровень {item.level}
                </span>
                {item.examMilestone === 'B1_CERT' && (
                  <span className="rounded-md bg-amber-200 px-2 py-0.5 text-xs font-extrabold text-amber-950">
                    🎯 Цель №1: Сертификат для Rezydenta UE (B1)
                  </span>
                )}
                {item.examMilestone === 'B2_CERT' && (
                  <span className="rounded-md bg-emerald-200 px-2 py-0.5 text-xs font-extrabold text-emerald-950">
                    🏆 Цель №2: Госэкзамен Państwowej Komisji B2
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {item.titlePl}
              </h3>
              <p className="text-sm text-slate-700">{item.titleRu}</p>
              <p className="text-xs text-slate-500">
                <strong>Грамматика:</strong> {item.grammarFocus} •{' '}
                <strong>Ситуация в Польше:</strong> {item.realLifeScenario}
              </p>
            </div>

            {item.status === 'available' ? (
              <button
                type="button"
                onClick={() => onSelectAvailableModule(item.moduleId)}
                className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 shrink-0"
              >
                {selectedModuleId === item.moduleId
                  ? 'Активен сейчас'
                  : 'Открыть модуль →'}
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-500 shrink-0">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />В плане релизов
              </span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
