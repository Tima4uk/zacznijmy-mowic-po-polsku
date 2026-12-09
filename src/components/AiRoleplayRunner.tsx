'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Languages,
  Lightbulb,
  Loader2,
  MessageSquare,
  Mic,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ROLEPLAY_SCENARIOS,
  RoleplayScenario,
  getRoleplayScenarioById,
} from '@/content/roleplay-scenarios';
import {
  AiRoleplayResponse,
  sendRoleplayTurnOnServer,
  transcribeAudioOnServer,
} from '@/lib/ai-client';
import { buildCustomWordFromAiCorrection } from '@/lib/ai-learning-bridge';
import { playPolishAudio, stopPolishAudio } from '@/lib/audio';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
} from '@/lib/cloud-sync';
import {
  isMediaRecorderSupported,
  isSpeechRecognitionSupported,
  startPolishSpeechRecognition,
  startVoiceRecording,
} from '@/lib/speech';
import { useAppStore } from '@/store/useAppStore';
import { PolishDiacriticBar, insertTextAtCursor } from './PolishDiacriticBar';

interface RoleplayTurn {
  id: string;
  role: 'assistant' | 'user';
  textPl: string;
  textRu?: string;
  feedback?: AiRoleplayResponse['userFeedback'];
}

interface AiRoleplayRunnerProps {
  initialScenarioId?: string;
}

function buildInitialTurns(scenario: RoleplayScenario): RoleplayTurn[] {
  return [
    {
      id: `init-${scenario.id}`,
      role: 'assistant',
      textPl: scenario.openingLinePl,
      textRu: scenario.openingLineRu,
    },
  ];
}

export function AiRoleplayRunner({ initialScenarioId }: AiRoleplayRunnerProps) {
  const { setView, recordAttempt, customWords, addCustomWord } = useAppStore();
  const [savedTurnIds, setSavedTurnIds] = useState<Record<string, boolean>>({});

  const [scenario, setScenario] = useState<RoleplayScenario>(() =>
    getRoleplayScenarioById(initialScenarioId)
  );
  const [level, setLevel] = useState<'A1' | 'A2' | 'B1'>(
    () => getRoleplayScenarioById(initialScenarioId).defaultLevel
  );
  const [turns, setTurns] = useState<RoleplayTurn[]>(() =>
    buildInitialTurns(getRoleplayScenarioById(initialScenarioId))
  );
  const [completedGoalIndices, setCompletedGoalIndices] = useState<number[]>(
    []
  );
  const [suggestedReplies, setSuggestedReplies] = useState<string[]>(
    () => getRoleplayScenarioById(initialScenarioId).suggestedOpenersPl
  );

  const [inputText, setInputText] = useState('');
  const [showTranslations, setShowTranslations] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showDiacritics, setShowDiacritics] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);

  const [serverCaps, setServerCaps] = useState(() => {
    const cached = getCachedServerCapabilities();
    return {
      loaded: cached !== null,
      aiEvaluate: Boolean(cached?.aiEvaluate),
      stt: Boolean(cached?.stt),
    };
  });

  const [isSending, setIsSending] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedToProgress, setSavedToProgress] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const voiceHandleRef = useRef<{ stop: () => void } | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const speechSupported = isSpeechRecognitionSupported();
  const recorderSupported = isMediaRecorderSupported();

  useEffect(() => {
    if (getCachedServerCapabilities() !== null) return;
    let active = true;
    void probeServerCapabilities().then((caps) => {
      if (active) {
        setServerCaps({
          loaded: true,
          aiEvaluate: caps.aiEvaluate,
          stt: caps.stt,
        });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      voiceHandleRef.current?.stop();
      stopPolishAudio();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [turns.length, isSending]);

  const selectScenario = (nextScenario: RoleplayScenario) => {
    voiceHandleRef.current?.stop();
    stopPolishAudio();
    setScenario(nextScenario);
    setLevel(nextScenario.defaultLevel);
    setTurns(buildInitialTurns(nextScenario));
    setCompletedGoalIndices([]);
    setSuggestedReplies(nextScenario.suggestedOpenersPl);
    setInputText('');
    setErrorMsg(null);
    setSavedToProgress(false);
  };

  const handleRestart = () => {
    selectScenario(scenario);
  };

  const handleSendMessage = async (textOverride?: string) => {
    const messagePl = (textOverride ?? inputText).trim();
    if (!messagePl || isSending) return;

    setErrorMsg(null);
    setInputText('');
    const userTurnId = `u-${Date.now()}`;
    const nextUserTurn: RoleplayTurn = {
      id: userTurnId,
      role: 'user',
      textPl: messagePl,
    };

    const historyForApi = turns.map((t) => ({
      role: t.role,
      textPl: t.textPl,
    }));

    setTurns((prev) => [...prev, nextUserTurn]);
    setIsSending(true);

    try {
      const res = await sendRoleplayTurnOnServer({
        scenarioTitlePl: scenario.titlePl,
        scenarioRoleRu: scenario.npcRoleRu,
        level,
        goalsRu: scenario.goalsRu,
        history: historyForApi,
        userMessagePl: messagePl,
      });

      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }

      const data = res.data;
      setTurns((prev) => {
        const updated = prev.map((t) =>
          t.id === userTurnId ? { ...t, feedback: data.userFeedback } : t
        );
        return [
          ...updated,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            textPl: data.replyPl,
            textRu: data.replyRu,
          },
        ];
      });

      if (data.suggestedRepliesPl.length > 0) {
        setSuggestedReplies(data.suggestedRepliesPl);
      }

      if (data.goalCompletedIndices.length > 0) {
        setCompletedGoalIndices((prev) => {
          const merged = new Set([...prev, ...data.goalCompletedIndices]);
          return Array.from(merged);
        });
      }

      if (autoSpeak) {
        playPolishAudio(undefined, data.replyPl, false, scenario.voice);
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleToggleVoiceInput = () => {
    if (isRecording) {
      voiceHandleRef.current?.stop();
      setIsRecording(false);
      return;
    }

    stopPolishAudio();
    setErrorMsg(null);

    if (recorderSupported && serverCaps.stt) {
      setIsRecording(true);
      voiceHandleRef.current = startVoiceRecording({
        maxDurationMs: 25_000,
        onRecorded: (_url, blob) => {
          setIsTranscribing(true);
          void transcribeAudioOnServer(blob, scenario.titlePl)
            .then((res) => {
              if (res.ok && res.transcript) {
                setInputText((prev) =>
                  prev ? `${prev.trim()} ${res.transcript}` : res.transcript
                );
                inputRef.current?.focus();
              } else if (!res.ok) {
                setErrorMsg(res.error);
              }
            })
            .finally(() => setIsTranscribing(false));
        },
        onError: (msg) => setErrorMsg(msg),
        onEnd: () => {
          setIsRecording(false);
          voiceHandleRef.current = null;
        },
      });
      return;
    }

    if (speechSupported) {
      setIsRecording(true);
      voiceHandleRef.current = startPolishSpeechRecognition({
        onResult: (alts) => {
          const best = alts[0]?.trim();
          if (best) {
            setInputText((prev) => (prev ? `${prev.trim()} ${best}` : best));
            inputRef.current?.focus();
          }
        },
        onError: (msg) => setErrorMsg(msg),
        onEnd: () => {
          setIsRecording(false);
          voiceHandleRef.current = null;
        },
      });
    }
  };

  const userTurnsCount = turns.filter((t) => t.role === 'user').length;

  const handleFinishAndSave = async () => {
    if (savedToProgress || userTurnsCount === 0) return;
    await recordAttempt(true, {
      exerciseId: scenario.id,
      moduleId: 'ai-roleplay',
      skill: 'speaking',
      grammarTag: `AI Roleplay • ${scenario.titlePl}`,
    });
    setSavedToProgress(true);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            stopPolishAudio();
            voiceHandleRef.current?.stop();
            setView({ mode: 'dashboard' });
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          На главный экран
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoSpeak((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
              autoSpeak
                ? 'border-indigo-200 bg-indigo-50 text-indigo-800'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {autoSpeak ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {autoSpeak ? 'Автоозвучка вкл' : 'Автоозвучка выкл'}
          </button>

          <button
            type="button"
            onClick={() => setShowTranslations((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
              showTranslations
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            Перевод
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Сначала
          </button>
        </div>
      </div>

      {/* Scenario Switcher Strip */}
      <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-2 pb-1">
        {ROLEPLAY_SCENARIOS.map((sc) => {
          const active = sc.id === scenario.id;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => selectScenario(sc)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{sc.iconEmoji}</span>
              <span>{sc.titlePl.split('•')[0].trim()}</span>
            </button>
          );
        })}
      </div>

      {serverCaps.loaded && !serverCaps.aiEvaluate && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950">
          Живой AI-собеседник работает только при подключении к VPS с активным `GEMINI_API_KEY` (в офлайне или на статическом GitHub Pages серверный диалог недоступен).
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
        {/* Left Sidebar: Scenario Context & Goals */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-2xl block mb-1">{scenario.iconEmoji}</span>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900">
                {scenario.titlePl}
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">{scenario.titleRu}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs space-y-1">
            <span className="font-bold text-slate-900 block">
              Собеседник: {scenario.npcName}
            </span>
            <span className="text-slate-600 block">{scenario.npcRoleRu}</span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              Сложность речи
            </span>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-bold">
              {(['A1', 'A2', 'B1'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`rounded-lg px-3 py-1 transition-colors ${
                    level === lvl
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              Цели диалога ({completedGoalIndices.length}/{scenario.goalsRu.length})
            </span>
            <ul className="space-y-1.5 text-xs">
              {scenario.goalsRu.map((goal, idx) => {
                const done = completedGoalIndices.includes(idx);
                return (
                  <li
                    key={idx}
                    className={`flex items-start gap-2 rounded-xl border p-2.5 transition-colors ${
                      done
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {done ? (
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
                    <span>{goal}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {userTurnsCount > 0 && (
            <button
              type="button"
              disabled={savedToProgress}
              onClick={() => void handleFinishAndSave()}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {savedToProgress
                ? 'Засчитано в дневную цель!'
                : 'Завершить и засчитать в прогресс'}
            </button>
          )}
        </aside>

        {/* Right Chat Column */}
        <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white shadow-2xs flex flex-col overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50/80 px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <MessageSquare className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span>Живой диалог с {scenario.npcName}</span>
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              Реплик: {userTurnsCount}
            </span>
          </div>

          <div className="p-4 sm:p-5 space-y-4 max-h-[460px] overflow-y-auto">
            {turns.map((turn) => {
              const isNpc = turn.role === 'assistant';
              return (
                <div
                  key={turn.id}
                  className={`flex flex-col gap-1.5 ${
                    isNpc ? 'items-start' : 'items-end'
                  }`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed border ${
                      isNpc
                        ? 'border-slate-200 bg-slate-50 text-slate-900 rounded-tl-sm'
                        : 'border-indigo-600 bg-indigo-600 text-white rounded-tr-sm'
                    }`}
                  >
                    <p className="font-medium">{turn.textPl}</p>

                    {isNpc && showTranslations && turn.textRu && (
                      <p className="mt-1.5 pt-1.5 border-t border-slate-200/80 text-xs text-slate-600">
                        {turn.textRu}
                      </p>
                    )}

                    {isNpc && (
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            playPolishAudio(
                              undefined,
                              turn.textPl,
                              false,
                              scenario.voice
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                        >
                          <Volume2 className="h-3 w-3 text-red-600" aria-hidden="true" />
                          Озвучить
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            playPolishAudio(
                              undefined,
                              turn.textPl,
                              true,
                              scenario.voice
                            )
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-100"
                        >
                          0.78x
                        </button>
                      </div>
                    )}
                  </div>

                  {!isNpc && turn.feedback && (() => {
                    const correctedPl = turn.feedback.correctedPl?.trim();
                    const alreadySaved =
                      Boolean(savedTurnIds[turn.id]) ||
                      Boolean(
                        correctedPl &&
                          customWords.some(
                            (w) =>
                              w.pl.trim().toLowerCase() ===
                              correctedPl.toLowerCase()
                          )
                      );
                    return (
                      <div
                        className={`max-w-[90%] sm:max-w-[82%] rounded-xl border px-3 py-2 text-xs space-y-1.5 ${
                          turn.feedback.isNatural
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                            : 'border-amber-200 bg-amber-50 text-amber-950'
                        }`}
                      >
                        {turn.feedback.isNatural ? (
                          <span className="font-bold block">
                            ✓ Естественно и понятно
                          </span>
                        ) : (
                          correctedPl && (
                            <span className="block">
                              <strong className="font-bold">Лучше сказать:</strong>{' '}
                              <span className="font-semibold text-emerald-900">
                                {correctedPl}
                              </span>
                            </span>
                          )
                        )}
                        {turn.feedback.noteRu && (
                          <span className="block text-slate-700">
                            {turn.feedback.noteRu}
                          </span>
                        )}
                        {!turn.feedback.isNatural && correctedPl && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                playPolishAudio(
                                  undefined,
                                  correctedPl,
                                  false,
                                  scenario.voice
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-amber-100/60"
                            >
                              <Volume2 className="h-3 w-3 text-red-600" aria-hidden="true" />
                              Озвучить
                            </button>
                            {alreadySaved ? (
                              <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-800">
                                ✓ В SRS
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setSavedTurnIds((prev) => ({
                                    ...prev,
                                    [turn.id]: true,
                                  }));
                                  void addCustomWord(
                                    buildCustomWordFromAiCorrection({
                                      original: turn.textPl,
                                      corrected: correctedPl,
                                      explanationRu: turn.feedback?.noteRu,
                                    })
                                  );
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-50"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />В мой SRS
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              );
            })}

            {isSending && (
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{scenario.npcName} отвечает...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {errorMsg && (
            <div className="mx-4 mb-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
              {errorMsg}
            </div>
          )}

          {/* Suggested Replies (collapsible) */}
          {suggestedReplies.length > 0 && (
            <div className="border-t border-slate-100 px-4 py-2 bg-slate-50/50 space-y-2">
              <button
                type="button"
                onClick={() => setShowHints((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline"
              >
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                {showHints
                  ? 'Скрыть подсказки'
                  : 'Не знаете, что ответить? Показать варианты'}
              </button>

              {showHints && (
                <div className="flex flex-wrap gap-2 pb-1">
                  {suggestedReplies.map((suggestion, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setInputText(suggestion);
                        inputRef.current?.focus();
                      }}
                      className="rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-slate-800 hover:bg-indigo-50 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSendMessage();
            }}
            className="border-t border-slate-200 bg-white p-3 sm:p-4 space-y-2.5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                lang="pl"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isSending || !serverCaps.aiEvaluate}
                placeholder="Напишите или надиктуйте ответ по-польски..."
                className="flex-1 min-w-[180px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden disabled:bg-slate-50"
              />

              {(recorderSupported && serverCaps.stt) || speechSupported ? (
                <button
                  type="button"
                  disabled={isSending || isTranscribing || !serverCaps.aiEvaluate}
                  onClick={handleToggleVoiceInput}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors disabled:opacity-50 ${
                    isRecording
                      ? 'border-red-500 bg-red-600 text-white animate-pulse'
                      : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                  title="Надиктовать по-польски"
                >
                  {isRecording ? (
                    <>
                      <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      Стоп
                    </>
                  ) : isTranscribing ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ...
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4 text-red-600" aria-hidden="true" />
                      Голос
                    </>
                  )}
                </button>
              ) : null}

              <button
                type="submit"
                disabled={
                  !inputText.trim() || isSending || !serverCaps.aiEvaluate
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-45 transition-colors"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Отправить
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowDiacritics((v) => !v)}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-800"
              >
                {showDiacritics
                  ? 'Скрыть польские буквы'
                  : 'ąćęłńóśźż • Польские буквы'}
              </button>
              {isTranscribing && (
                <span className="text-[11px] font-semibold text-indigo-700">
                  ⏳ Расшифровываю голос...
                </span>
              )}
            </div>

            {showDiacritics && (
              <PolishDiacriticBar
                onInsert={(ch) =>
                  insertTextAtCursor(
                    inputRef.current,
                    inputText,
                    ch,
                    setInputText
                  )
                }
                buttonClassName="h-7 w-7 rounded-md border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 hover:bg-indigo-50"
              />
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
