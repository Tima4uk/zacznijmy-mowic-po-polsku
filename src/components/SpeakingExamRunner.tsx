'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Mic,
  Square,
  Volume2,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  Eye,
  GraduationCap,
  Loader2,
} from 'lucide-react';
import { getSpeakingTaskById } from '@/content/speaking-tasks';
import {
  AiExamEvaluation,
  evaluateExamOnServer,
  transcribeAudioOnServer,
} from '@/lib/ai-client';
import { mapAiCorrectionToInterferenceTag } from '@/lib/ai-learning-bridge';
import { playPolishAudio, stopPolishAudio } from '@/lib/audio';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
} from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import {
  DualSpeakingMode,
  isMediaRecorderSupported,
  isSpeechRecognitionSupported,
  startDualSpeakingCapture,
} from '@/lib/speech';
import { evaluateSpeakingResponse } from '@/lib/exam-evaluator';
import { AiEvaluationCard } from '@/components/AiEvaluationCard';
import { SpeakingSceneIllustration } from '@/components/SpeakingSceneIllustration';
import { useAppStore } from '@/store/useAppStore';

interface SpeakingExamRunnerProps {
  taskId: string;
}

const TASK_TYPE_LABEL: Record<'dialogue' | 'picture' | 'monologue', string> = {
  dialogue: 'Zadanie 3 • Ролевой диалог',
  picture: 'Zadanie 1 • Описание иллюстрации',
  monologue: 'Zadanie 2 • Монолог по тезисам',
};

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

export function SpeakingExamRunner({ taskId }: SpeakingExamRunnerProps) {
  const { setView, recordAttempt, markItemCompleted, logInterferenceError } =
    useAppStore();
  const task = getSpeakingTaskById(taskId);

  const [examMode, setExamMode] = useState<'training' | 'exam'>('training');
  const [stage, setStage] = useState<'prep' | 'recording' | 'review'>('prep');
  const [prepRemainingSec, setPrepRemainingSec] = useState<number>(
    task?.prepTimeSec ?? 45
  );
  const [elapsedSpeakSec, setElapsedSpeakSec] = useState<number>(0);

  const [speechMode, setSpeechMode] = useState<DualSpeakingMode>(
    isSpeechRecognitionSupported() ? 'dual' : 'recorder_only'
  );
  const [volumeLevel, setVolumeLevel] = useState<number>(0);
  const [committedTranscript, setCommittedTranscript] = useState<string>('');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [audioBlobUrl, setAudioBlobUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recordedDurationSec, setRecordedDurationSec] = useState<number>(0);

  const [serverCaps, setServerCaps] = useState(() => {
    const cached = getCachedServerCapabilities();
    return {
      stt: AI_FEATURES_ENABLED && Boolean(cached?.stt),
      aiEvaluate: AI_FEATURES_ENABLED && Boolean(cached?.aiEvaluate),
    };
  });
  const [isTranscribingAi, setIsTranscribingAi] = useState(false);
  const [isEvaluatingAi, setIsEvaluatingAi] = useState(false);
  const [aiEvaluation, setAiEvaluation] = useState<AiExamEvaluation | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const [noticeRu, setNoticeRu] = useState<string | null>(null);
  const [errorRu, setErrorRu] = useState<string | null>(null);
  const [manualCheckedIds, setManualCheckedIds] = useState<string[]>([]);
  const [showSampleText, setShowSampleText] = useState<boolean>(false);
  const [savedScore, setSavedScore] = useState<number | null>(null);

  const controllerRef = useRef<{ stop: () => void } | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const loggedCalquesRef = useRef<boolean>(false);
  const latestTranscriptRef = useRef<string>('');
  const speechModeRef = useRef<DualSpeakingMode>(speechMode);

  useEffect(() => {
    if (!AI_FEATURES_ENABLED) return;
    if (getCachedServerCapabilities() !== null) return;
    let active = true;
    void probeServerCapabilities().then((caps) => {
      if (active) {
        setServerCaps({
          stt: AI_FEATURES_ENABLED && caps.stt,
          aiEvaluate: AI_FEATURES_ENABLED && caps.aiEvaluate,
        });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    blobUrlRef.current = audioBlobUrl;
  }, [audioBlobUrl]);

  useEffect(() => {
    return () => {
      controllerRef.current?.stop();
      stopPolishAudio();
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
    };
  }, []);

  // Таймер этапа подготовки
  useEffect(() => {
    if (stage !== 'prep' || !task) return;
    if (prepRemainingSec <= 0) return;

    const timer = window.setInterval(() => {
      setPrepRemainingSec((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, prepRemainingSec, task]);

  // Секундомер этапа записи
  useEffect(() => {
    if (stage !== 'recording') return;
    const timer = window.setInterval(() => {
      setElapsedSpeakSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage]);

  const fullLiveTranscript = `${committedTranscript} ${interimTranscript}`.trim();

  const evaluation = useMemo(() => {
    if (!task) return null;
    return evaluateSpeakingResponse({
      task,
      transcript: fullLiveTranscript,
      durationSec: stage === 'recording' ? elapsedSpeakSec : recordedDurationSec,
      manualCheckedIds,
    });
  }, [
    task,
    fullLiveTranscript,
    stage,
    elapsedSpeakSec,
    recordedDurationSec,
    manualCheckedIds,
  ]);

  if (!task || !evaluation) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-3">
        <p className="text-sm font-bold text-slate-700">Задание не найдено.</p>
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

  const recorderSupported = isMediaRecorderSupported();

  const resetAudioBlob = () => {
    if (audioBlobUrl) {
      URL.revokeObjectURL(audioBlobUrl);
      setAudioBlobUrl(null);
    }
    setAudioBlob(null);
  };

  const handleTranscribeWithAi = async (blobToTranscribe: Blob) => {
    setIsTranscribingAi(true);
    setAiError(null);
    try {
      const res = await transcribeAudioOnServer(blobToTranscribe, task.promptPl);
      if (!res.ok) {
        setAiError(res.error);
        return;
      }
      if (res.transcript) {
        setCommittedTranscript(res.transcript);
        setInterimTranscript('');
        latestTranscriptRef.current = res.transcript;
      } else {
        setAiError('Речь не распознана на записи — попробуйте говорить громче и ближе к микрофону.');
      }
    } finally {
      setIsTranscribingAi(false);
    }
  };

  const handleEvaluateWithAi = async () => {
    const transcriptToCheck = fullLiveTranscript.trim();
    if (!transcriptToCheck) return;
    setIsEvaluatingAi(true);
    setAiError(null);
    try {
      const requirements = [
        ...(task.bulletPointsPl ?? []),
        ...(task.examinerQuestionsPl ?? []),
      ];
      const res = await evaluateExamOnServer({
        kind: 'speaking',
        level: task.level,
        taskTitlePl: task.titlePl,
        promptPl: task.promptPl,
        promptRu: task.promptRu,
        requirements,
        checkpoints: task.checkpoints.map((c) => ({
          id: c.id,
          labelRu: c.labelRu,
        })),
        sampleAnswerPl: task.sampleAnswer.textPl,
        userText: transcriptToCheck,
        minWords: task.minWords,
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

  const handleStartRecording = () => {
    stopPolishAudio();
    resetAudioBlob();
    setErrorRu(null);
    setNoticeRu(null);
    setCommittedTranscript('');
    setInterimTranscript('');
    latestTranscriptRef.current = '';
    setElapsedSpeakSec(0);
    setRecordedDurationSec(0);
    setManualCheckedIds([]);
    setSavedScore(null);
    setAiEvaluation(null);
    setAiError(null);
    loggedCalquesRef.current = false;

    if (!recorderSupported) {
      setErrorRu(
        'Запись с микрофона недоступна в этом браузере. Используйте Chrome, Edge или Safari.'
      );
      return;
    }

    setStage('recording');

    controllerRef.current = startDualSpeakingCapture({
      maxDurationMs: (task.speakTimeSec + 30) * 1000,
      onSpeechModeChange: (mode) => {
        speechModeRef.current = mode;
        setSpeechMode(mode);
      },
      onVolumeLevel: (lvl) => setVolumeLevel(lvl),
      onTranscriptUpdate: (committed, interim) => {
        latestTranscriptRef.current = `${committed} ${interim}`.trim();
        setCommittedTranscript(committed);
        setInterimTranscript(interim);
      },
      onRecorded: ({ audioBlobUrl: url, audioBlob: blob, durationSec }) => {
        setAudioBlobUrl(url);
        setAudioBlob(blob);
        setRecordedDurationSec(durationSec);
        setStage('review');
        if (
          serverCaps.stt &&
          (speechModeRef.current === 'recorder_only' ||
            latestTranscriptRef.current.length < 5)
        ) {
          void handleTranscribeWithAi(blob);
        }
      },
      onNotice: (msg) => setNoticeRu(msg),
      onError: (msg) => {
        setErrorRu(msg);
        setStage('prep');
      },
      onEnd: () => {
        controllerRef.current = null;
        setVolumeLevel(0);
      },
    });
  };

  const handleStopRecording = () => {
    controllerRef.current?.stop();
    setStage('review');
  };

  const handleRetry = () => {
    stopPolishAudio();
    resetAudioBlob();
    setPrepRemainingSec(task.prepTimeSec);
    setCommittedTranscript('');
    setInterimTranscript('');
    latestTranscriptRef.current = '';
    setElapsedSpeakSec(0);
    setRecordedDurationSec(0);
    setManualCheckedIds([]);
    setSavedScore(null);
    setAiEvaluation(null);
    setAiError(null);
    setNoticeRu(null);
    setErrorRu(null);
    setStage('prep');
  };

  const toggleManualCheckpoint = (cpId: string) => {
    setManualCheckedIds((prev) =>
      prev.includes(cpId) ? prev.filter((id) => id !== cpId) : [...prev, cpId]
    );
  };

  const handleSaveAndFinish = async () => {
    if (savedScore !== null) {
      setView({ mode: 'dashboard' });
      return;
    }

    if (!loggedCalquesRef.current && evaluation.caughtCalques.length > 0) {
      loggedCalquesRef.current = true;
      for (const calque of evaluation.caughtCalques) {
        await logInterferenceError(calque.tag, task.id, calque.matchedText);
      }
    }

    await recordAttempt(evaluation.passed, {
      exerciseId: task.id,
      moduleId: 'exam-b1',
      skill: 'speaking',
      grammarTag: `Mówienie B1 • ${TASK_TYPE_LABEL[task.type]}`,
    });
    await markItemCompleted(task.id, 'test', evaluation.scorePercent);
    setSavedScore(evaluation.scorePercent);
  };

  return (
    <div className="space-y-5">
      {/* Top Navigation & Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            controllerRef.current?.stop();
            stopPolishAudio();
            setView({ mode: 'dashboard' });
          }}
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
        {/* Task Header Card (left sticky column on tablets/desktops) */}
        <section className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 border border-red-200">
              {TASK_TYPE_LABEL[task.type]}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
              Уровень {task.level}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Ответ до {formatClock(task.speakTimeSec)} • ориентир ≥ {task.minWords} сл.
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {task.titlePl}
          </h1>
          <p className="text-sm text-slate-600">{task.titleRu}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
          <p className="text-sm sm:text-base font-semibold text-slate-900">
            {task.promptPl}
          </p>
          <p className="text-xs sm:text-sm text-slate-600">{task.promptRu}</p>

          {task.bulletPointsPl && (
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-800 pt-1">
              {task.bulletPointsPl.map((bp, i) => (
                <li key={i}>{bp}</li>
              ))}
            </ul>
          )}

          {task.examinerQuestionsPl && (
            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 space-y-1">
              <span className="text-xs font-bold text-amber-950 block">
                Вопросы экзаменатора после описания:
              </span>
              <ul className="space-y-0.5 text-xs text-amber-900">
                {task.examinerQuestionsPl.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {task.sceneId && <SpeakingSceneIllustration sceneId={task.sceneId} />}
      </section>

        <div className="lg:col-span-7 space-y-5">
      {errorRu && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs sm:text-sm font-medium text-rose-900"
        >
          {errorRu}
        </div>
      )}

      {/* STAGE 1: PREPARATION */}
      {stage === 'prep' && (
        <section className="rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Этап 1: Подготовка
              </div>
              <p className="text-sm text-slate-700">
                Таймер подготовки:{' '}
                <strong className="text-lg font-extrabold text-slate-900 tabular-nums">
                  {formatClock(prepRemainingSec)}
                </strong>{' '}
                — продумайте план ответа или начинайте говорить сразу.
              </p>
            </div>

            <button
              type="button"
              onClick={handleStartRecording}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-red-700 transition-colors shrink-0"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              Начать говорить сейчас
            </button>
          </div>

          {examMode === 'training' && (
            <details className="rounded-xl border border-slate-200 bg-slate-50">
              <summary className="cursor-pointer select-none px-4 py-3 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-100 rounded-xl">
                💡 Опорные фразы (клише) и чек-лист экзамена ({task.checkpoints.length})
              </summary>
              <div className="px-4 pb-4 space-y-2.5">
                {task.checkpoints.map((cp) => (
                  <div
                    key={cp.id}
                    className="rounded-lg border border-slate-200 bg-white p-3 text-xs space-y-1"
                  >
                    <span className="font-bold text-slate-900 block">
                      ✓ {cp.labelRu}
                    </span>
                    <span className="text-indigo-800 font-medium block">
                      «{cp.hintPl}»
                    </span>
                  </div>
                ))}
              </div>
            </details>
          )}
        </section>
      )}

      {/* STAGE 2: RECORDING WITH LIVE FEEDBACK */}
      {stage === 'recording' && (
        <div className="space-y-4">
          <section className="rounded-2xl border-2 border-red-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
            {noticeRu && (
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                {noticeRu}
              </p>
            )}

            {/* Live Transcript */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 min-h-[88px] space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Живой транскрипт (pl-PL)
              </span>
              {fullLiveTranscript ? (
                <p className="text-sm text-slate-900 leading-relaxed">
                  <span>{committedTranscript}</span>
                  {interimTranscript && (
                    <span className="text-slate-400 italic"> {interimTranscript}</span>
                  )}
                </p>
              ) : (
                <p className="text-xs text-slate-500">
                  {speechMode === 'dual'
                    ? 'Говорите по-польски спокойно и чётко — слова появятся здесь в реальном времени...'
                    : 'Голос записывается в память браузера. После остановки вы сможете прослушать запись и проверить пункты.'}
                </p>
              )}
            </div>

            {/* Live Interactive Checklist */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                Чек-лист коммуникативных задач ({evaluation.passedCheckpointsCount}/
                {evaluation.totalCheckpointsCount})
              </span>
              <div className="grid gap-2 sm:grid-cols-2">
                {evaluation.checkpointResults.map((cp) => (
                  <div
                    key={cp.id}
                    className={`rounded-xl border p-3 text-xs transition-colors ${
                      cp.passed
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700'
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
                          <span className="text-[11px] text-slate-500 block">
                            Подсказка: «{cp.hintPl}»
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Sticky Bottom Recording Control Bar */}
          <div className="sticky bottom-2 z-20 rounded-2xl border-2 border-red-300 bg-white/95 backdrop-blur-md p-3.5 pb-safe shadow-lg space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-3 w-3 rounded-full bg-[#C81E3A] animate-pulse shrink-0" />
                <div>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-900 block tabular-nums">
                    Запись • {formatClock(elapsedSpeakSec)} / {formatClock(task.speakTimeSec)}
                  </span>
                  <span className="text-[11px] text-slate-500 tabular-nums">
                    {speechMode === 'dual'
                      ? `Распознавание (pl-PL) • ${evaluation.wordCount} сл.`
                      : 'Запись голоса (самопроверка)'}
                  </span>
                </div>
              </div>

              {/* 9-bar Live Voice Equalizer */}
              <div
                className="flex h-7 items-center gap-1 px-2"
                aria-hidden="true"
                title="Уровень микрофона"
              >
                {[0.45, 0.72, 0.95, 0.65, 1.0, 0.8, 0.55, 0.85, 0.5].map((weight, idx) => {
                  const activeLevel = Math.max(0.14, Math.min(1, volumeLevel * weight * 1.15));
                  return (
                    <span
                      key={idx}
                      className="w-1 rounded-full bg-[#C81E3A] transition-[height] duration-75 motion-reduce:transition-none"
                      style={{ height: `${Math.round(activeLevel * 24)}px` }}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleStopRecording}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E3A] border-b-2 border-[#9B152B] px-5 py-3 sm:py-2.5 text-sm font-extrabold text-white hover:bg-[#A6162E] active:translate-y-px transition-all"
              >
                <Square className="h-4 w-4 fill-white" aria-hidden="true" />
                Стоп и разбор
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 3: REVIEW & SELF-CHECK */}
      {stage === 'review' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Этап 3: Разбор ответа
              </span>
              <h2 className="text-lg font-extrabold text-slate-900">
                Предварительная оценка: {evaluation.scorePercent}%
              </h2>
            </div>

            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Записать ещё раз
            </button>
          </div>

          <p
            className={`rounded-xl border p-3.5 text-xs sm:text-sm font-medium ${
              evaluation.passed && evaluation.caughtCalques.length === 0
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
          >
            {evaluation.feedbackRu}
          </p>

          {/* Metrics strip */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] font-medium text-slate-500 block">
                Объём речи
              </span>
              <span className="text-base font-extrabold text-slate-900">
                {evaluation.wordCount} / {task.minWords} сл.
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] font-medium text-slate-500 block">
                Длительность
              </span>
              <span className="text-base font-extrabold text-slate-900">
                {formatClock(evaluation.durationSec)}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] font-medium text-slate-500 block">
                Темп речи
              </span>
              <span className="text-base font-extrabold text-slate-900">
                {evaluation.wpm > 0 ? `${evaluation.wpm} сл/мин` : '—'}
              </span>
            </div>
          </div>

          {/* User Audio Recording + Sample Audio Comparison */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800">
                Ваша аудиозапись и сравнение с эталоном:
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => playPolishAudio(undefined, task.sampleAnswer.textPl)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <Volume2 className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                  Послушать эталон
                </button>
                <button
                  type="button"
                  onClick={() => setShowSampleText((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  {showSampleText ? 'Скрыть текст эталона' : 'Показать текст эталона'}
                </button>
              </div>
            </div>

            {audioBlobUrl ? (
              <audio controls src={audioBlobUrl} className="w-full h-10" />
            ) : (
              <p className="text-xs text-slate-500">
                Аудиодорожка не записана (возможно, запись была остановлена слишком быстро).
              </p>
            )}

            {(audioBlob && serverCaps.stt) ||
            (fullLiveTranscript.trim().length > 0 && serverCaps.aiEvaluate) ? (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {audioBlob && serverCaps.stt && (
                  <button
                    type="button"
                    disabled={isTranscribingAi}
                    onClick={() => void handleTranscribeWithAi(audioBlob)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-50 disabled:opacity-50"
                  >
                    {isTranscribingAi ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Mic className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                    )}
                    {isTranscribingAi
                      ? 'Расшифровываю запись...'
                      : 'Расшифровать запись (AI STT)'}
                  </button>
                )}

                {fullLiveTranscript.trim().length > 0 && serverCaps.aiEvaluate && (
                  <button
                    type="button"
                    disabled={isEvaluatingAi}
                    onClick={() => void handleEvaluateWithAi()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {isEvaluatingAi ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {isEvaluatingAi
                      ? 'Экзаменатор анализирует...'
                      : 'AI-разбор экзаменатора B1'}
                  </button>
                )}
              </div>
            ) : null}

            {isTranscribingAi && (
              <p role="status" className="text-xs font-medium text-indigo-800">
                ⏳ Расшифровываю вашу аудиозапись на сервере...
              </p>
            )}

            {aiError && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
              >
                {aiError}
              </p>
            )}

            {aiEvaluation && <AiEvaluationCard evaluation={aiEvaluation} />}

            <p className="text-[11px] text-slate-500">
              ℹ️ Автопроверка оценивает структуру и лексику по транскрипту: браузер может сглаживать падежные окончания, поэтому обязательно прослушайте свою запись.
            </p>

            {showSampleText && (
              <div className="rounded-lg border border-indigo-200 bg-white p-3.5 text-xs sm:text-sm space-y-1.5">
                <p className="font-semibold text-slate-900">
                  {task.sampleAnswer.textPl}
                </p>
                <p className="text-slate-600">{task.sampleAnswer.translationRu}</p>
              </div>
            )}
          </div>

          {/* Highlighted Transcript */}
          {evaluation.transcriptSegments.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                Разметка вашей речи (зелёный — целевые конструкции, красный — кальки)
              </span>
              <p className="text-sm leading-relaxed text-slate-900">
                {evaluation.transcriptSegments.map((seg, idx) => {
                  if (seg.kind === 'goal') {
                    return (
                      <mark
                        key={idx}
                        title={seg.tooltipRu}
                        className="rounded bg-emerald-100 px-1 py-0.5 text-emerald-950 font-semibold"
                      >
                        {seg.text}
                      </mark>
                    );
                  }
                  if (seg.kind === 'calque') {
                    return (
                      <mark
                        key={idx}
                        title={seg.tooltipRu}
                        className="rounded bg-rose-100 px-1 py-0.5 text-rose-900 font-bold underline decoration-rose-500"
                      >
                        {seg.text}
                      </mark>
                    );
                  }
                  return <span key={idx}>{seg.text}</span>;
                })}
              </p>
            </div>
          )}

          {/* Caught Calques Alert */}
          {evaluation.caughtCalques.length > 0 && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-900 uppercase">
                <AlertTriangle className="h-4 w-4 text-rose-600" aria-hidden="true" />
                Пойманные устные кальки ({evaluation.caughtCalques.length})
              </div>
              <ul className="space-y-1.5 text-xs text-rose-950">
                {evaluation.caughtCalques.map((c, i) => (
                  <li key={`${c.tag}-${i}`} className="rounded-lg bg-white/80 p-2.5 border border-rose-200">
                    <span className="font-bold block">
                      «{c.matchedText}» — {c.labelRu}
                    </span>
                    <span className="text-slate-700 block mt-0.5">{c.feedbackRu}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Interactive Checklist with Manual Confirmation */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
              Чек-лист самопроверки и автозачёта (можно отметить вручную после прослушивания записи)
            </span>
            <div className="space-y-2">
              {evaluation.checkpointResults.map((cp) => {
                const isChecked = cp.passed;
                const isManual = cp.source === 'manual';
                return (
                  <label
                    key={cp.id}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs cursor-pointer transition-colors ${
                      isChecked
                        ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      disabled={cp.source === 'auto'}
                      onChange={() => toggleManualCheckpoint(cp.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <div className="space-y-0.5">
                      <span className="font-bold block">
                        {cp.labelRu}{' '}
                        {cp.source === 'auto' && cp.matchedText && (
                          <span className="font-normal text-emerald-700">
                            (услышано: «{cp.matchedText}»)
                          </span>
                        )}
                        {isManual && (
                          <span className="font-normal text-emerald-700">
                            (отмечено вручную)
                          </span>
                        )}
                      </span>
                      <span className="text-[11px] text-slate-500 block">
                        Пример: «{cp.hintPl}»
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            {savedScore !== null ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Результат {savedScore}% сохранён в профиль и статистику навыка «Речь»!
              </span>
            ) : (
              <span className="text-xs text-slate-500">
                Нажмите, чтобы засчитать попытку в дневную цель и статистику B1.
              </span>
            )}

            <button
              type="button"
              onClick={handleSaveAndFinish}
              className="w-full sm:w-auto rounded-xl bg-red-600 px-5 py-3 sm:py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-red-700 transition-colors"
            >
              {savedScore !== null ? 'Готово • вернуться к заданиям →' : 'Завершить и сохранить результат'}
            </button>
          </div>
        </section>
      )}
        </div>
      </div>
    </div>
  );
}
