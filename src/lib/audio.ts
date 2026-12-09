'use client';

let currentAudio: HTMLAudioElement | null = null;
let currentCancelResolver: (() => void) | null = null;
let serverTtsAvailable = false;
let serverTtsBaseUrl = '';

export function setServerTtsAvailable(available: boolean, apiBase?: string): void {
  serverTtsAvailable = available;
  if (apiBase !== undefined) {
    serverTtsBaseUrl = apiBase.trim().replace(/\/+$/, '');
  } else if (!available) {
    serverTtsBaseUrl = '';
  }
}

export function isServerTtsAvailable(): boolean {
  return serverTtsAvailable;
}

export function resolveServerTtsUrl(
  textPl: string,
  voice?: 'female' | 'male'
): string | undefined {
  const trimmed = textPl.trim();
  if (!serverTtsAvailable || !trimmed || trimmed.length > 300) {
    return undefined;
  }
  const voiceParam = voice ? `&voice=${voice}` : '';
  return `${serverTtsBaseUrl}/api/tts?text=${encodeURIComponent(trimmed)}${voiceParam}`;
}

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

function resolveEffectiveAudioUrl(
  audioUrl?: string,
  fallbackTextPl?: string,
  voice?: 'female' | 'male'
): string | undefined {
  if (audioUrl) return audioUrl;
  if (!fallbackTextPl) return undefined;
  return resolveServerTtsUrl(fallbackTextPl, voice);
}

/**
 * Воспроизводит предгенерированный MP3-файл польской озвучки (Azure/Edge Neural TTS),
 * а для произвольных фраз на VPS использует серверный /api/tts с откатом на Web Speech API (pl-PL).
 */
export function playPolishAudio(
  audioUrl?: string,
  fallbackTextPl?: string,
  slow = false,
  voice?: 'female' | 'male'
): void {
  if (typeof window === 'undefined') return;

  stopPolishAudio();

  const effectiveAudioUrl = resolveEffectiveAudioUrl(
    audioUrl,
    fallbackTextPl,
    voice
  );

  if (effectiveAudioUrl) {
    const audio = new Audio(resolveAudioUrl(effectiveAudioUrl));
    audio.playbackRate = slow ? 0.78 : 1.0;
    currentAudio = audio;
    let fallbackCalled = false;
    const triggerFallback = () => {
      if (fallbackCalled || currentAudio !== audio) return;
      fallbackCalled = true;
      audio.onerror = null;
      if (fallbackTextPl) {
        speakWithWebSpeech(fallbackTextPl, slow);
      }
    };
    audio.onerror = triggerFallback;
    audio.play().catch(triggerFallback);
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
  slow = false,
  voice?: 'female' | 'male'
): Promise<void> {
  const effectiveAudioUrl = resolveEffectiveAudioUrl(
    audioUrl,
    fallbackTextPl,
    voice
  );
  if (typeof window === 'undefined' || (!effectiveAudioUrl && !fallbackTextPl)) {
    return Promise.resolve();
  }

  stopPolishAudio();

  return new Promise<void>((resolve) => {
    let settled = false;
    let fallbackCalled = false;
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
      if (settled || fallbackCalled) return;
      fallbackCalled = true;
      if (fallbackTextPl) {
        speakWithWebSpeechAsync(fallbackTextPl, slow, finish);
      } else {
        finish();
      }
    };

    if (effectiveAudioUrl) {
      const audio = new Audio(resolveAudioUrl(effectiveAudioUrl));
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
