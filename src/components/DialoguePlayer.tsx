'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  Headphones,
  MessageSquare,
  Mic,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import { Lesson } from '@/types/curriculum';
import {
  playPolishAudio,
  playPolishAudioAsync,
  stopPolishAudio,
} from '@/lib/audio';
import { SpeechShadowingWidget } from './SpeechShadowingWidget';

type DialogueVisibilityMode = 'blind' | 'pl_only' | 'pl_ru';

interface DialoguePlayerProps {
  dialogue: NonNullable<Lesson['dialogue']>;
}

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function DialoguePlayer({ dialogue }: DialoguePlayerProps) {
  const [visibilityMode, setVisibilityMode] =
    useState<DialogueVisibilityMode>('pl_ru');
  const [isSlow, setIsSlow] = useState(false);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [peekedLines, setPeekedLines] = useState<Record<number, boolean>>({});
  const [openShadowIdx, setOpenShadowIdx] = useState<number | null>(null);
  const [practicedLines, setPracticedLines] = useState<Record<number, boolean>>({});

  const playbackRunIdRef = useRef(0);

  useEffect(() => {
    return () => {
      playbackRunIdRef.current += 1;
      stopPolishAudio();
    };
  }, []);

  const handleStopAll = () => {
    playbackRunIdRef.current += 1;
    stopPolishAudio();
    setIsPlayingAll(false);
    setActiveLineIdx(null);
  };

  const handlePlayAll = async () => {
    if (isPlayingAll) {
      handleStopAll();
      return;
    }

    const runId = playbackRunIdRef.current + 1;
    playbackRunIdRef.current = runId;
    setIsPlayingAll(true);

    for (let i = 0; i < dialogue.lines.length; i++) {
      if (playbackRunIdRef.current !== runId) break;
      const line = dialogue.lines[i];
      setActiveLineIdx(i);
      await playPolishAudioAsync(line.audioUrl, line.pl, isSlow);
      if (playbackRunIdRef.current !== runId) break;
      if (i + 1 < dialogue.lines.length) {
        await waitMs(550);
      }
    }

    if (playbackRunIdRef.current === runId) {
      setIsPlayingAll(false);
      setActiveLineIdx(null);
    }
  };

  const handlePlaySingleLine = (idx: number) => {
    playbackRunIdRef.current += 1;
    setIsPlayingAll(false);
    setActiveLineIdx(idx);
    const line = dialogue.lines[idx];
    void playPolishAudioAsync(line.audioUrl, line.pl, isSlow).then(() => {
      setActiveLineIdx((curr) => (curr === idx ? null : curr));
    });
  };

  const practicedCount = Object.values(practicedLines).filter(Boolean).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-slate-900">{dialogue.title}</h2>
            <p className="text-xs text-slate-500">{dialogue.contextRu}</p>
          </div>
        </div>

        {practicedCount > 0 && (
          <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">
            🎙️ Произнесено: {practicedCount} / {dialogue.lines.length}
          </span>
        )}
      </div>

      {/* Панель аудио-плеера и режимов аудирования */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePlayAll}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition-colors ${
              isPlayingAll
                ? 'bg-slate-900 hover:bg-slate-800'
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {isPlayingAll ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Остановить
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Прослушать диалог целиком
              </>
            )}
          </button>

          <button
            type="button"
            aria-pressed={isSlow}
            onClick={() => setIsSlow((s) => !s)}
            className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
              isSlow
                ? 'border-amber-400 bg-amber-100 text-amber-950'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Скорость: {isSlow ? '0.78x' : '1.0x'}
          </button>
        </div>

        <div
          role="group"
          aria-label="Режим отображения текста диалога"
          className="flex flex-wrap items-center gap-1"
        >
          <button
            type="button"
            onClick={() => setVisibilityMode('blind')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
              visibilityMode === 'blind'
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            Только звук
          </button>
          <button
            type="button"
            onClick={() => setVisibilityMode('pl_only')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
              visibilityMode === 'pl_only'
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
            Только PL
          </button>
          <button
            type="button"
            onClick={() => setVisibilityMode('pl_ru')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
              visibilityMode === 'pl_ru'
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            PL + перевод
          </button>
        </div>
      </div>

      {visibilityMode === 'blind' && (
        <p className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2 text-xs text-indigo-950">
          🎧 <strong>Экзаменационный режим «Только звук»:</strong> прослушайте диалог целиком и попробуйте понять смысл без текста. Нажмите «Подсмотреть», если захотите проверить конкретную реплику.
        </p>
      )}

      {/* Список реплик */}
      <div className="space-y-3">
        {dialogue.lines.map((line, idx) => {
          const isLinePlaying = activeLineIdx === idx;
          const isPeeked = Boolean(peekedLines[idx]);
          const showPlText = visibilityMode !== 'blind' || isPeeked;
          const showRuText = visibilityMode === 'pl_ru' || isPeeked;
          const isShadowOpen = openShadowIdx === idx;
          const isPracticed = Boolean(practicedLines[idx]);

          return (
            <div
              key={idx}
              className={`rounded-xl border p-3.5 space-y-2 transition-all ${
                isLinePlaying
                  ? 'border-red-500 ring-2 ring-red-500/25 bg-red-50/60'
                  : line.role === 'user'
                  ? 'border-red-200 bg-red-50/40 ml-2 sm:ml-8'
                  : 'border-slate-200 bg-slate-50 mr-2 sm:mr-8'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    {line.speaker}
                  </span>
                  {line.role === 'user' && (
                    <span className="rounded-md bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-800">
                      Ваша реплика
                    </span>
                  )}
                  {isPracticed && (
                    <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      ✓ Произнесено
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {visibilityMode === 'blind' && (
                    <button
                      type="button"
                      onClick={() =>
                        setPeekedLines((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-2 sm:py-1.5 text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      {isPeeked ? 'Скрыть' : 'Подсмотреть'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handlePlaySingleLine(idx)}
                    className="inline-flex items-center gap-1 rounded-md bg-white px-3 py-2 sm:py-1.5 text-xs font-semibold text-red-700 border border-slate-200 hover:bg-red-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Слушать
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      stopPolishAudio();
                      setOpenShadowIdx((curr) => (curr === idx ? null : idx));
                    }}
                    className={`inline-flex items-center gap-1 rounded-md px-3 py-2 sm:py-1.5 text-xs font-semibold border transition-colors ${
                      isShadowOpen
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-50'
                    }`}
                  >
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    Вслух
                  </button>
                </div>
              </div>

              {showPlText ? (
                <>
                  <p className="text-base font-bold text-slate-900">{line.pl}</p>
                  {line.pronunciationHint && (
                    <p className="text-xs font-mono text-slate-500">
                      [{line.pronunciationHint}]
                    </p>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => playPolishAudio(line.audioUrl, line.pl, isSlow)}
                  className="text-xs font-semibold text-indigo-700 hover:underline"
                >
                  🔊 Реплика скрыта в режиме «Только звук» — нажмите, чтобы прослушать
                </button>
              )}

              {showRuText && (
                <>
                  <p className="text-sm text-slate-700">{line.ru}</p>
                  {line.grammarNote && (
                    <p className="text-xs text-amber-800 bg-amber-50 rounded-md px-2 py-1 border border-amber-200">
                      💡 {line.grammarNote}
                    </p>
                  )}
                </>
              )}

              {isShadowOpen && (
                <div className="pt-1">
                  <SpeechShadowingWidget
                    targetPl={line.pl}
                    audioUrl={line.audioUrl}
                    compact
                    onEvaluated={(result) => {
                      if (result.scorePercent >= 75) {
                        setPracticedLines((prev) => ({ ...prev, [idx]: true }));
                      }
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
