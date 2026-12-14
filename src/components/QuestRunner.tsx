'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, MapPin, Volume2, Award, MessageSquare } from 'lucide-react';
import { getLoadedModuleById, loadModuleById } from '@/content/modules/loader';
import { getRoleplayScenarioById } from '@/content/roleplay-scenarios';
import { CourseModule } from '@/types/curriculum';
import { ExerciseCard } from './ExerciseCard';
import { playPolishAudio } from '@/lib/audio';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
} from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import { useAppStore } from '@/store/useAppStore';

const MODULE_ROLEPLAY_MAP: Record<string, string> = {
  'mod-a0-01': 'rp-urzad',
  'mod-a1-01': 'rp-free',
  'mod-a1-02': 'rp-apteka',
  'mod-a1-03': 'rp-urzad',
  'mod-a1-04': 'rp-najem',
  'mod-a1-05': 'rp-praca',
  'mod-a2-01': 'rp-praca',
  'mod-a2-02': 'rp-nfz',
  'mod-a2-03': 'rp-najem',
  'mod-a2-04': 'rp-free',
  'mod-a2-05': 'rp-free',
  'mod-a2-06': 'rp-free',
};

export function QuestRunner() {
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

  const [stepIdx, setStepIdx] = useState(0);
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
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

  if (!activeModule) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-semibold text-slate-500 shadow-2xs">
        Загрузка миссии...
      </div>
    );
  }

  const quest = activeModule.quest;
  const linkedScenario = getRoleplayScenarioById(
    MODULE_ROLEPLAY_MAP[activeModule.id]
  );

  const step = quest.steps[stepIdx];

  const handleStepComplete = async (wasFirstTry: boolean) => {
    const nextCorrect = firstTryCount + (wasFirstTry ? 1 : 0);
    setFirstTryCount(nextCorrect);

    if (stepIdx + 1 < quest.steps.length) {
      setStepIdx(stepIdx + 1);
    } else {
      const score = Math.round((nextCorrect / quest.steps.length) * 100);
      await markItemCompleted(quest.id, 'quest', score);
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
        К карте Модуля {activeModule.releaseNumber}
      </button>

      <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-5 sm:p-6 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
          <MapPin className="h-4 w-4 text-amber-700" aria-hidden="true" />
          <span>{quest.locationName}</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{quest.title}</h1>
        <p className="text-sm text-slate-700">{quest.descriptionRu}</p>
      </div>

      {!isDone && step && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>
              Этап {stepIdx + 1} из {quest.steps.length}
            </span>
          </div>
          <progress
            value={stepIdx + 1}
            max={quest.steps.length}
            className="h-2 w-full overflow-hidden rounded-full bg-slate-200 accent-amber-600"
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">{step.stepTitle}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{step.situationRu}</p>

            {step.npcLinePl && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3.5 border border-slate-200">
                <div>
                  <span className="text-xs font-bold uppercase text-slate-500 block">
                    {step.npcSpeaker ?? 'Собеседник'}:
                  </span>
                  <p className="text-base font-bold text-slate-900">«{step.npcLinePl}»</p>
                </div>
                <button
                  type="button"
                  onClick={() => playPolishAudio(step.npcAudioUrl, step.npcLinePl, false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  Слушать реплику
                </button>
              </div>
            )}
          </div>

          <ExerciseCard
            key={step.exercise.id}
            exercise={step.exercise}
            moduleId={activeModule.id}
            onComplete={handleStepComplete}
          />
        </div>
      )}

      {isDone && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 sm:p-8 text-center space-y-4">
          <Award className="h-12 w-12 text-emerald-600 mx-auto" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-slate-900">
            {quest.completionTitleRu ?? `Миссия Модуля ${activeModule.releaseNumber} выполнена!`}
          </h2>
          <p className="text-sm text-slate-700 max-w-md mx-auto">
            {quest.completionMessageRu ?? quest.descriptionRu}
          </p>
          <p className="text-xs font-bold text-emerald-800">
            Точность с первой попытки:{' '}
            {Math.round((firstTryCount / Math.max(1, quest.steps.length)) * 100)}%
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            {aiAvailable && (
              <button
                type="button"
                onClick={() =>
                  setView({ mode: 'ai_roleplay', scenarioId: linkedScenario.id })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Закрепить в живом AI-диалоге ({linkedScenario.iconEmoji}{' '}
                {linkedScenario.titlePl.split('•')[0].trim()}) →
              </button>
            )}
            <button
              type="button"
              onClick={() => setView({ mode: 'dashboard' })}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              Вернуться к модулю
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
