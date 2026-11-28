'use client';

let currentAudio: HTMLAudioElement | null = null;
let currentCancelResolver: (() => void) | null = null;

/**
 * Останавливает текущее воспроизведение MP3 и синтез речи Web Speech API,
 * а также корректно завершает ожидающий Promise от playPolishAudioAsync.
 */
export function stopPolishAudio(): void {
  if (typeof window === 'undefined') return;

  if (currentAudio) {
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio.pause();
    currentAudio = null;
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  if (currentCancelResolver) {
    const resolve = currentCancelResolver;
    currentCancelResolver = null;
    resolve();
  }
}

function resolveAudioUrl(audioUrl: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return audioUrl.startsWith('/') && basePath
    ? `${basePath}${audioUrl}`
    : audioUrl;
}

/**
 * Воспроизводит предгенерированный MP3-файл польской озвучки (Azure/Edge Neural TTS),
 * а если файл недоступен или нужно озвучить произвольную фразу — использует браузерный Web Speech API (pl-PL).
 */
export function playPolishAudio(
  audioUrl?: string,
  fallbackTextPl?: string,
  slow = false
): void {
  if (typeof window === 'undefined') return;

  stopPolishAudio();

  if (audioUrl) {
    const audio = new Audio(resolveAudioUrl(audioUrl));
    audio.playbackRate = slow ? 0.78 : 1.0;
    currentAudio = audio;
    audio.play().catch(() => {
      if (fallbackTextPl) {
        speakWithWebSpeech(fallbackTextPl, slow);
      }
    });
    return;
  }

  if (fallbackTextPl) {
    speakWithWebSpeech(fallbackTextPl, slow);
  }
}

/**
 * Асинхронное воспроизведение для последовательного проигрывания реплик диалога.
 * Завершается по окончании аудио, при ошибке (с fallback на Web Speech) или при вызове stopPolishAudio().
 */
export function playPolishAudioAsync(
  audioUrl?: string,
  fallbackTextPl?: string,
  slow = false
): Promise<void> {
  if (typeof window === 'undefined' || (!audioUrl && !fallbackTextPl)) {
    return Promise.resolve();
  }

  stopPolishAudio();

  return new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (currentCancelResolver === finish) {
        currentCancelResolver = null;
      }
      if (currentAudio) {
        currentAudio.onended = null;
        currentAudio.onerror = null;
      }
      resolve();
    };

    currentCancelResolver = finish;

    const runFallback = () => {
      if (settled) return;
      if (fallbackTextPl) {
        speakWithWebSpeechAsync(fallbackTextPl, slow, finish);
      } else {
        finish();
      }
    };

    if (audioUrl) {
      const audio = new Audio(resolveAudioUrl(audioUrl));
      audio.playbackRate = slow ? 0.78 : 1.0;
      currentAudio = audio;
      audio.onended = finish;
      audio.onerror = runFallback;
      audio.play().catch(runFallback);
      return;
    }

    runFallback();
  });
}

function speakWithWebSpeech(textPl: string, slow: boolean): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(textPl);
  utterance.lang = 'pl-PL';
  utterance.rate = slow ? 0.75 : 0.95;
  window.speechSynthesis.speak(utterance);
}

function speakWithWebSpeechAsync(
  textPl: string,
  slow: boolean,
  onFinish: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onFinish();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(textPl);
  utterance.lang = 'pl-PL';
  utterance.rate = slow ? 0.75 : 0.95;
  utterance.onend = onFinish;
  utterance.onerror = onFinish;
  window.speechSynthesis.speak(utterance);
}
