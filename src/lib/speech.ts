import { normalizeText, stripPolishDiacritics } from '@/lib/validator';

export type WordMatchKind = 'exact' | 'close' | 'missed';

export interface SpeechWordResult {
  word: string;
  match: WordMatchKind;
}

export interface SpeechEvaluationResult {
  scorePercent: number;
  status: 'excellent' | 'good' | 'retry';
  transcript: string;
  wordResults: SpeechWordResult[];
  feedbackRu: string;
}

function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[b.length];
}

function classifyWordPair(expectedNorm: string, spokenNorm: string): WordMatchKind {
  if (!expectedNorm || !spokenNorm) return 'missed';
  if (expectedNorm === spokenNorm) return 'exact';

  if (stripPolishDiacritics(expectedNorm) === stripPolishDiacritics(spokenNorm)) {
    return 'close';
  }

  if (
    expectedNorm.length >= 4 &&
    spokenNorm.length >= 4 &&
    levenshteinDistance(expectedNorm, spokenNorm) <= 1
  ) {
    return 'close';
  }

  return 'missed';
}

function collectPolishPhoneticsHint(missedWords: readonly string[]): string {
  const joined = missedWords.join(' ').toLowerCase();
  const hints: string[] = [];

  if (/[ąę]/.test(joined)) {
    hints.push('носовые «ą / ę»');
  }
  if (/sz|cz|rz|ż/.test(joined)) {
    hints.push('твёрдые шипящие «sz, cz, rz, ż»');
  }
  if (/[śźćń]|si|ci|zi|ni/.test(joined)) {
    hints.push('мягкие «ś, ć, ź, ń»');
  }
  if (/ł/.test(joined)) {
    hints.push('звук «ł» (как английский [w])');
  }

  return hints.length > 0
    ? ` Обратите особое внимание на ${hints.join(', ')}.`
    : '';
}

/**
 * Оценивает точность произнесённой по-польски фразы путём пословного выравнивания
 * с допуском пропуска слова и мягким учётом диакритики / фонетической близости.
 */
export function evaluatePolishSpeech(
  expectedPl: string,
  spokenTranscript: string
): SpeechEvaluationResult {
  const displayWords = expectedPl
    .trim()
    .split(/\s+/)
    .filter((w) => normalizeText(w).length > 0);

  const spokenTokens = normalizeText(spokenTranscript)
    .split(' ')
    .filter(Boolean);

  if (displayWords.length === 0) {
    return {
      scorePercent: 0,
      status: 'retry',
      transcript: spokenTranscript.trim(),
      wordResults: [],
      feedbackRu: 'Не задана эталонная польская фраза.',
    };
  }

  if (spokenTokens.length === 0) {
    return {
      scorePercent: 0,
      status: 'retry',
      transcript: '',
      wordResults: displayWords.map((word) => ({ word, match: 'missed' })),
      feedbackRu:
        'Речь не распознана. Нажмите на микрофон, говорите чуть громче и чётко проговаривайте окончания.',
    };
  }

  const wordResults: SpeechWordResult[] = [];
  let spokenCursor = 0;
  let weightedSum = 0;

  for (const displayWord of displayWords) {
    const expNorm = normalizeText(displayWord);
    let matchedKind: WordMatchKind = 'missed';
    let matchedAt = -1;

    const searchLimit = Math.min(spokenTokens.length, spokenCursor + 4);
    for (let j = spokenCursor; j < searchLimit; j++) {
      const kind = classifyWordPair(expNorm, spokenTokens[j]);
      if (kind === 'exact') {
        matchedKind = 'exact';
        matchedAt = j;
        break;
      }
      if (kind === 'close' && matchedAt === -1) {
        matchedKind = 'close';
        matchedAt = j;
      }
    }

    if (matchedAt !== -1) {
      spokenCursor = matchedAt + 1;
      weightedSum += matchedKind === 'exact' ? 1.0 : 0.75;
    }

    wordResults.push({ word: displayWord, match: matchedKind });
  }

  const scorePercent = Math.round((weightedSum / displayWords.length) * 100);
  const status: SpeechEvaluationResult['status'] =
    scorePercent >= 85 ? 'excellent' : scorePercent >= 60 ? 'good' : 'retry';

  const missedOrClose = wordResults
    .filter((w) => w.match !== 'exact')
    .map((w) => w.word);

  let feedbackRu: string;
  if (status === 'excellent' && missedOrClose.length === 0) {
    feedbackRu = 'Отличное произношение! Все слова распознаны чисто.';
  } else if (status === 'excellent') {
    feedbackRu = `Очень хорошо! Почти идеально, чуть чётче выделите: ${missedOrClose.join(', ')}.`;
  } else if (status === 'good') {
    feedbackRu = `Хороший результат! Потренируйте ещё слова: ${missedOrClose.join(', ')}.${collectPolishPhoneticsHint(missedOrClose)}`;
  } else {
    feedbackRu = `Пока не все слова распознаны чётко. Прослушайте эталон на скорости 0.78x и повторите: ${missedOrClose.slice(0, 4).join(', ')}.${collectPolishPhoneticsHint(missedOrClose)}`;
  }

  return {
    scorePercent,
    status,
    transcript: spokenTranscript.trim(),
    wordResults,
    feedbackRu,
  };
}

/**
 * Выбирает лучшую из нескольких гипотез распознавания Web Speech API (maxAlternatives).
 */
export function pickBestSpeechEvaluation(
  expectedPl: string,
  alternatives: readonly string[]
): SpeechEvaluationResult {
  const nonEmpty = alternatives.map((a) => a.trim()).filter(Boolean);
  if (nonEmpty.length === 0) {
    return evaluatePolishSpeech(expectedPl, '');
  }

  let best = evaluatePolishSpeech(expectedPl, nonEmpty[0]);
  for (let i = 1; i < nonEmpty.length; i++) {
    const candidate = evaluatePolishSpeech(expectedPl, nonEmpty[i]);
    if (candidate.scorePercent > best.scorePercent) {
      best = candidate;
    }
  }
  return best;
}

// ============================================================================
// Браузерные обёртки SpeechRecognition (pl-PL) и MediaRecorder fallback
// ============================================================================

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtorLike = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtorLike | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtorLike;
    webkitSpeechRecognition?: SpeechRecognitionCtorLike;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function isMediaRecorderSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia)
  );
}

function mapSpeechErrorToRu(errorCode: string): string {
  switch (errorCode) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Доступ к микрофону запрещён. Разрешите доступ к микрофону в настройках браузера.';
    case 'no-speech':
      return 'Микрофон не услышал речь. Попробуйте ещё раз чуть ближе к микрофону.';
    case 'audio-capture':
      return 'Не найден рабочий микрофон. Проверьте подключение аудиоустройства.';
    case 'network':
      return 'Для распознавания речи в этом браузере требуется подключение к интернету (или используйте запись голоса ниже).';
    default:
      return 'Не удалось распознать речь. Попробуйте повторить запись.';
  }
}

export function startPolishSpeechRecognition(options: {
  onInterim?: (text: string) => void;
  onResult: (alternatives: string[]) => void;
  onError: (messageRu: string) => void;
  onEnd?: () => void;
}): { stop: () => void } {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    options.onError(
      'Распознавание речи не поддерживается этим браузером.'
    );
    options.onEnd?.();
    return { stop: () => {} };
  }

  const recognition = new Ctor();
  recognition.lang = 'pl-PL';
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;
  recognition.continuous = false;

  let hasDeliveredFinal = false;
  let stoppedManually = false;

  recognition.onresult = (event) => {
    const finalAlts: string[] = [];
    let interimText = '';

    for (let i = 0; i < event.results.length; i++) {
      const result = event.results[i];
      if (result.isFinal) {
        for (let a = 0; a < result.length; a++) {
          const t = result[a]?.transcript?.trim();
          if (t) finalAlts.push(t);
        }
      } else if (result[0]?.transcript) {
        interimText += `${result[0].transcript} `;
      }
    }

    if (interimText.trim()) {
      options.onInterim?.(interimText.trim());
    }

    if (finalAlts.length > 0) {
      hasDeliveredFinal = true;
      options.onResult(finalAlts);
    }
  };

  recognition.onerror = (event) => {
    if (stoppedManually && event.error === 'aborted') return;
    options.onError(mapSpeechErrorToRu(event.error));
  };

  recognition.onend = () => {
    if (!hasDeliveredFinal && stoppedManually) {
      // Stopped manually before a final result
    }
    options.onEnd?.();
  };

  try {
    recognition.start();
  } catch {
    options.onError('Не удалось запустить микрофон. Попробуйте ещё раз.');
    options.onEnd?.();
  }

  return {
    stop: () => {
      stoppedManually = true;
      try {
        recognition.stop();
      } catch {
        // Ignore already-stopped instance errors
      }
    },
  };
}

export function startVoiceRecording(options: {
  maxDurationMs?: number;
  onRecorded: (audioBlobUrl: string, audioBlob: Blob) => void;
  onError: (messageRu: string) => void;
  onEnd?: () => void;
}): { stop: () => void } {
  if (!isMediaRecorderSupported()) {
    options.onError('Запись с микрофона не поддерживается этим браузером.');
    options.onEnd?.();
    return { stop: () => {} };
  }

  let mediaRecorder: MediaRecorder | null = null;
  let mediaStream: MediaStream | null = null;
  let autoStopTimer: number | null = null;
  let cancelledBeforeStart = false;

  const stopTracks = () => {
    if (autoStopTimer !== null) {
      window.clearTimeout(autoStopTimer);
      autoStopTimer = null;
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      mediaStream = null;
    }
  };

  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((stream) => {
      if (cancelledBeforeStart) {
        stream.getTracks().forEach((track) => track.stop());
        options.onEnd?.();
        return;
      }
      mediaStream = stream;
      const chunks: Blob[] = [];
      const mimeType = pickSupportedAudioMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      mediaRecorder = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunks.push(ev.data);
        }
      };

      recorder.onstop = () => {
        stopTracks();
        if (chunks.length > 0) {
          const blob = new Blob(chunks, {
            type: recorder.mimeType || mimeType || 'audio/webm',
          });
          options.onRecorded(URL.createObjectURL(blob), blob);
        }
        options.onEnd?.();
      };

      recorder.onerror = () => {
        stopTracks();
        options.onError('Ошибка записи звука с микрофона.');
        options.onEnd?.();
      };

      recorder.start();
      autoStopTimer = window.setTimeout(() => {
        if (recorder.state === 'recording') {
          recorder.stop();
        }
      }, options.maxDurationMs ?? 15_000);
    })
    .catch(() => {
      stopTracks();
      options.onError(
        'Не удалось получить доступ к микрофону. Проверьте разрешения браузера.'
      );
      options.onEnd?.();
    });

  return {
    stop: () => {
      cancelledBeforeStart = true;
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        try {
          mediaRecorder.stop();
          return;
        } catch {
          // Fallback to cleanup
        }
      }
      stopTracks();
    },
  };
}

export type DualSpeakingMode = 'dual' | 'recorder_only';

function pickSupportedAudioMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return undefined;
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  return candidates.find((mime) => MediaRecorder.isTypeSupported(mime));
}

/**
 * Запускает двойной захват речи для экзаменационного тренажёра Mówienie:
 * 1) MediaRecorder + Web Audio AnalyserNode (запись голоса в память + живой индикатор громкости);
 * 2) SpeechRecognition (pl-PL, continuous, interimResults) с контроллером авто-перезапуска на паузах.
 * Если распознавание недоступно (Firefox, офлайн или конфликт аудио на мобильном),
 * запись голоса продолжает работать в режиме самопроверки ('recorder_only').
 */
export function startDualSpeakingCapture(options: {
  maxDurationMs?: number;
  onSpeechModeChange?: (mode: DualSpeakingMode) => void;
  onVolumeLevel?: (level01: number) => void;
  onTranscriptUpdate?: (committedText: string, interimText: string) => void;
  onRecorded: (payload: {
    audioBlobUrl: string;
    audioBlob: Blob;
    durationSec: number;
  }) => void;
  onNotice?: (messageRu: string) => void;
  onError: (messageRu: string) => void;
  onEnd?: () => void;
}): { stop: () => void } {
  if (!isMediaRecorderSupported()) {
    options.onError('Запись с микрофона не поддерживается этим браузером.');
    options.onEnd?.();
    return { stop: () => {} };
  }

  let stoppedManually = false;
  let speechDisabled = false;
  let fastErrorCount = 0;
  let restartTimer: number | null = null;
  let maxDurationTimer: number | null = null;
  let rafId: number | null = null;

  let mediaStream: MediaStream | null = null;
  let mediaRecorder: MediaRecorder | null = null;
  let audioCtx: AudioContext | null = null;
  let recognition: SpeechRecognitionInstanceLike | null = null;

  let committedTranscript = '';
  let latestInterim = '';
  const startedAtMs = Date.now();

  const cleanupAudioPipeline = () => {
    if (maxDurationTimer !== null) {
      window.clearTimeout(maxDurationTimer);
      maxDurationTimer = null;
    }
    if (restartTimer !== null) {
      window.clearTimeout(restartTimer);
      restartTimer = null;
    }
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    options.onVolumeLevel?.(0);
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      mediaStream = null;
    }
  };

  const stopSpeechOnly = () => {
    speechDisabled = true;
    if (restartTimer !== null) {
      window.clearTimeout(restartTimer);
      restartTimer = null;
    }
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        // Ignore stopped instance
      }
      recognition = null;
    }
  };

  const launchRecognitionLoop = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      options.onSpeechModeChange?.('recorder_only');
      options.onNotice?.(
        'Ваш браузер не поддерживает авто-распознавание польской речи — звук записывается для самопроверки.'
      );
      return;
    }

    options.onSpeechModeChange?.('dual');

    const startInstance = () => {
      if (stoppedManually || speechDisabled) return;

      const rec = new Ctor();
      rec.lang = 'pl-PL';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      recognition = rec;

      rec.onresult = (event) => {
        fastErrorCount = 0;
        let newFinalChunk = '';
        let interim = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res?.[0]?.transcript?.trim();
          if (!text) continue;
          if (res.isFinal) {
            newFinalChunk = `${newFinalChunk} ${text}`.trim();
          } else {
            interim = `${interim} ${text}`.trim();
          }
        }

        if (newFinalChunk) {
          committedTranscript = `${committedTranscript} ${newFinalChunk}`.trim();
        }
        latestInterim = interim;
        options.onTranscriptUpdate?.(committedTranscript, latestInterim);
      };

      rec.onerror = (event) => {
        if (stoppedManually || speechDisabled) return;

        if (event.error === 'no-speech' || event.error === 'aborted') {
          return;
        }

        if (
          event.error === 'network' ||
          event.error === 'not-allowed' ||
          event.error === 'service-not-allowed' ||
          event.error === 'audio-capture'
        ) {
          speechDisabled = true;
          options.onSpeechModeChange?.('recorder_only');
          options.onNotice?.(
            'Авто-распознавание отключилось (офлайн или ограничение браузера) — продолжается аудиозапись для самопроверки.'
          );
          return;
        }

        fastErrorCount += 1;
        if (fastErrorCount >= 3) {
          speechDisabled = true;
          options.onSpeechModeChange?.('recorder_only');
        }
      };

      rec.onend = () => {
        if (latestInterim) {
          committedTranscript = `${committedTranscript} ${latestInterim}`.trim();
          latestInterim = '';
          options.onTranscriptUpdate?.(committedTranscript, '');
        }
        if (!stoppedManually && !speechDisabled) {
          restartTimer = window.setTimeout(startInstance, 180);
        }
      };

      try {
        rec.start();
      } catch {
        fastErrorCount += 1;
        if (fastErrorCount >= 3) {
          speechDisabled = true;
          options.onSpeechModeChange?.('recorder_only');
        }
      }
    };

    startInstance();
  };

  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((stream) => {
      if (stoppedManually) {
        stream.getTracks().forEach((t) => t.stop());
        options.onEnd?.();
        return;
      }

      mediaStream = stream;

      // AnalyserNode для живой шкалы громкости микрофона
      try {
        const AudioCtxCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtxCtor) {
          const ctx = new AudioCtxCtor();
          audioCtx = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          source.connect(analyser);
          const dataArray = new Uint8Array(analyser.frequencyBinCount);

          const tickVolume = () => {
            if (stoppedManually || !audioCtx) return;
            analyser.getByteTimeDomainData(dataArray);
            let sumSquares = 0;
            for (let i = 0; i < dataArray.length; i++) {
              const norm = (dataArray[i] - 128) / 128;
              sumSquares += norm * norm;
            }
            const rms = Math.sqrt(sumSquares / dataArray.length);
            options.onVolumeLevel?.(Math.min(1, rms * 3.5));
            rafId = window.requestAnimationFrame(tickVolume);
          };
          rafId = window.requestAnimationFrame(tickVolume);
        }
      } catch {
        // Ignore AudioContext errors if unsupported
      }

      const chunks: Blob[] = [];
      const mimeType = pickSupportedAudioMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      mediaRecorder = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunks.push(ev.data);
        }
      };

      recorder.onstop = () => {
        stopSpeechOnly();
        cleanupAudioPipeline();
        const durationSec = Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));
        if (chunks.length > 0) {
          const blob = new Blob(chunks, {
            type: recorder.mimeType || mimeType || 'audio/webm',
          });
          options.onRecorded({
            audioBlobUrl: URL.createObjectURL(blob),
            audioBlob: blob,
            durationSec,
          });
        }
        options.onEnd?.();
      };

      recorder.onerror = () => {
        stopSpeechOnly();
        cleanupAudioPipeline();
        options.onError('Ошибка записи аудио с микрофона.');
        options.onEnd?.();
      };

      recorder.start(250);
      launchRecognitionLoop();

      maxDurationTimer = window.setTimeout(() => {
        stoppedManually = true;
        stopSpeechOnly();
        if (recorder.state === 'recording') {
          recorder.stop();
        }
      }, options.maxDurationMs ?? 150_000);
    })
    .catch(() => {
      stopSpeechOnly();
      cleanupAudioPipeline();
      options.onError(
        'Не удалось получить доступ к микрофону. Проверьте разрешения браузера.'
      );
      options.onEnd?.();
    });

  return {
    stop: () => {
      stoppedManually = true;
      stopSpeechOnly();
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        try {
          mediaRecorder.stop();
          return;
        } catch {
          // Fallback cleanup below
        }
      }
      cleanupAudioPipeline();
      options.onEnd?.();
    },
  };
}
