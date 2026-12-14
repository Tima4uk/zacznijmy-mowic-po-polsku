'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Mic, MicOff, Sparkles, Square, Volume2 } from 'lucide-react';
import { transcribeAudioOnServer } from '@/lib/ai-client';
import { playPolishAudio, stopPolishAudio } from '@/lib/audio';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
} from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import {
  evaluatePolishSpeech,
  isMediaRecorderSupported,
  isSpeechRecognitionSupported,
  pickBestSpeechEvaluation,
  SpeechEvaluationResult,
  startPolishSpeechRecognition,
  startVoiceRecording,
} from '@/lib/speech';

interface SpeechShadowingWidgetProps {
  targetPl: string;
  audioUrl?: string;
  compact?: boolean;
  onEvaluated?: (result: SpeechEvaluationResult) => void;
}

export function SpeechShadowingWidget({
  targetPl,
  audioUrl,
  compact = false,
  onEvaluated,
}: SpeechShadowingWidgetProps) {
  const [speechSupported] = useState(() => isSpeechRecognitionSupported());
  const [recorderSupported] = useState(() => isMediaRecorderSupported());
  const [serverSttAvailable, setServerSttAvailable] = useState(
    () => AI_FEATURES_ENABLED && Boolean(getCachedServerCapabilities()?.stt)
  );

  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [evaluation, setEvaluation] = useState<SpeechEvaluationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [isAiRecordingMode, setIsAiRecordingMode] = useState(false);
  const [isTranscribingAi, setIsTranscribingAi] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);

  const recognitionHandleRef = useRef<{ stop: () => void } | null>(null);
  const recorderHandleRef = useRef<{ stop: () => void } | null>(null);
  const prevRecordedUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!AI_FEATURES_ENABLED) return;
    if (getCachedServerCapabilities() !== null) return;
    let active = true;
    void probeServerCapabilities().then((caps) => {
      if (active) setServerSttAvailable(AI_FEATURES_ENABLED && caps.stt);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      recognitionHandleRef.current?.stop();
      recorderHandleRef.current?.stop();
      if (prevRecordedUrlRef.current) {
        URL.revokeObjectURL(prevRecordedUrlRef.current);
      }
    };
  }, []);

  const runAiTranscription = async (blob: Blob) => {
    setIsTranscribingAi(true);
    setErrorMsg(null);
    try {
      const res = await transcribeAudioOnServer(blob, targetPl);
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      const result = evaluatePolishSpeech(targetPl, res.transcript);
      setEvaluation(result);
      onEvaluated?.(result);
    } finally {
      setIsTranscribingAi(false);
    }
  };

  const handleToggleSpeech = () => {
    if (isListening) {
      recognitionHandleRef.current?.stop();
      setIsListening(false);
      return;
    }

    recorderHandleRef.current?.stop();
    setIsRecordingVoice(false);
    setIsAiRecordingMode(false);
    stopPolishAudio();
    setErrorMsg(null);
    setInterimText('');
    setIsListening(true);

    recognitionHandleRef.current = startPolishSpeechRecognition({
      onInterim: (text) => setInterimText(text),
      onResult: (alternatives) => {
        const result = pickBestSpeechEvaluation(targetPl, alternatives);
        setEvaluation(result);
        setInterimText('');
        onEvaluated?.(result);
      },
      onError: (msgRu) => setErrorMsg(msgRu),
      onEnd: () => {
        setIsListening(false);
        recognitionHandleRef.current = null;
      },
    });
  };

  const handleToggleVoiceRecord = (autoTranscribeWithAi: boolean) => {
    if (isRecordingVoice) {
      recorderHandleRef.current?.stop();
      setIsRecordingVoice(false);
      return;
    }

    recognitionHandleRef.current?.stop();
    setIsListening(false);
    stopPolishAudio();
    setErrorMsg(null);
    setIsAiRecordingMode(autoTranscribeWithAi);
    setIsRecordingVoice(true);

    recorderHandleRef.current = startVoiceRecording({
      maxDurationMs: 15_000,
      onRecorded: (url, blob) => {
        if (prevRecordedUrlRef.current) {
          URL.revokeObjectURL(prevRecordedUrlRef.current);
        }
        prevRecordedUrlRef.current = url;
        setRecordedAudioUrl(url);
        setRecordedBlob(blob);
        if (autoTranscribeWithAi) {
          void runAiTranscription(blob);
        }
      },
      onError: (msgRu) => setErrorMsg(msgRu),
      onEnd: () => {
        setIsRecordingVoice(false);
        setIsAiRecordingMode(false);
        recorderHandleRef.current = null;
      },
    });
  };

  if (!speechSupported && !recorderSupported) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 flex items-center gap-2">
        <MicOff className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
        <span>
          Проверка произношения с микрофона доступна в современных браузерах (Chrome, Edge, Safari).
        </span>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border border-indigo-200 bg-indigo-50/50 ${
        compact ? 'p-3 space-y-2.5' : 'p-4 space-y-3'
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {speechSupported && (
          <button
            type="button"
            onClick={handleToggleSpeech}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              isListening
                ? 'bg-red-600 text-white animate-pulse shadow-xs'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {isListening ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Слушаю... (Стоп)
              </>
            ) : (
              <>
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                Произнести вслух (pl-PL)
              </>
            )}
          </button>
        )}

        {!speechSupported && recorderSupported && serverSttAvailable && (
          <button
            type="button"
            disabled={isTranscribingAi}
            onClick={() => handleToggleVoiceRecord(true)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all disabled:opacity-60 ${
              isRecordingVoice && isAiRecordingMode
                ? 'bg-red-600 text-white animate-pulse shadow-xs'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {isRecordingVoice && isAiRecordingMode ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Слушаю... (Стоп)
              </>
            ) : isTranscribingAi ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                Проверяю речь...
              </>
            ) : (
              <>
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                Произнести вслух (AI • pl-PL)
              </>
            )}
          </button>
        )}

        {recorderSupported && (speechSupported || !serverSttAvailable) && (
          <button
            type="button"
            onClick={() => handleToggleVoiceRecord(false)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              isRecordingVoice && !isAiRecordingMode
                ? 'border-red-500 bg-red-600 text-white animate-pulse'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {isRecordingVoice && !isAiRecordingMode ? (
              <>
                <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                Стоп записи
              </>
            ) : (
              <>
                <Mic className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                {speechSupported ? 'Записать себя' : 'Записать голос'}
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={() => playPolishAudio(audioUrl, targetPl, true)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          <Volume2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
          Эталон (0.78x)
        </button>
      </div>

      {isListening && (
        <p role="status" className="text-xs font-medium text-indigo-900">
          {interimText ? `Слышу: «${interimText}»...` : 'Говорите по-польски в микрофон...'}
        </p>
      )}

      {isTranscribingAi && (
        <p role="status" className="text-xs font-medium text-indigo-900 inline-flex items-center gap-1.5">
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          Распознаю вашу польскую речь через сервер...
        </p>
      )}

      {errorMsg && (
        <p role="status" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
          {errorMsg}
        </p>
      )}

      {evaluation && (
        <div
          role="status"
          className={`rounded-lg border p-3 space-y-2 text-xs ${
            evaluation.status === 'excellent'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : evaluation.status === 'good'
              ? 'border-amber-300 bg-amber-50 text-amber-950'
              : 'border-rose-300 bg-rose-50 text-rose-950'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-extrabold text-sm">
              Точность: {evaluation.scorePercent}% •{' '}
              {evaluation.status === 'excellent'
                ? 'Отлично!'
                : evaluation.status === 'good'
                ? 'Хорошо'
                : 'Попробуйте ещё раз'}
            </span>
            {evaluation.transcript && (
              <span className="text-[11px] text-slate-600">
                Распознано: «{evaluation.transcript}»
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {evaluation.wordResults.map((wr, idx) => (
              <span
                key={`${wr.word}-${idx}`}
                className={`rounded-md px-2 py-0.5 text-xs font-bold border ${
                  wr.match === 'exact'
                    ? 'border-emerald-300 bg-emerald-100 text-emerald-900'
                    : wr.match === 'close'
                    ? 'border-amber-300 bg-amber-100 text-amber-900'
                    : 'border-rose-300 bg-rose-100 text-rose-800 line-through'
                }`}
              >
                {wr.word}
              </span>
            ))}
          </div>

          <p className="leading-relaxed text-slate-800">{evaluation.feedbackRu}</p>
        </div>
      )}

      {recordedAudioUrl && (
        <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-600">
              Ваша запись (сравните с эталоном 0.78x):
            </span>
            {speechSupported && serverSttAvailable && recordedBlob && (
              <button
                type="button"
                disabled={isTranscribingAi}
                onClick={() => void runAiTranscription(recordedBlob)}
                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 disabled:opacity-50"
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {isTranscribingAi ? 'Проверяю...' : 'Оценить запись через AI'}
              </button>
            )}
          </div>
          <audio controls src={recordedAudioUrl} className="w-full h-9" />
        </div>
      )}
    </div>
  );
}
