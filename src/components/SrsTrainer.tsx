'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Volume2,
  Brain,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Headphones,
  PenTool,
  Layers,
  Eye,
  Shuffle,
  Clock,
  Mic,
  ChevronDown,
} from 'lucide-react';
import { ALL_MODULES, getModuleById } from '@/content/modules';
import { THEMATIC_VOCAB_PACKS, getAllPackWords } from '@/content/vocab-packs';
import { useAppStore, VocabDrillMode } from '@/store/useAppStore';
import { playPolishAudio } from '@/lib/audio';
import { validatePolishAnswer, extractSpellingTargets } from '@/lib/validator';
import {
  SrsRating,
  filterDueVocabItems,
  isLeechCard,
  sortVocabBySrsPriority,
} from '@/lib/srs';
import { deterministicShuffle } from '@/lib/shuffle';
import { VocabItem } from '@/types/curriculum';
import { CustomWordRecord } from '@/lib/db';
import { PolishDiacriticBar, insertTextAtCursor } from './PolishDiacriticBar';
import { SpeechShadowingWidget } from './SpeechShadowingWidget';

function customWordToVocabItem(cw: CustomWordRecord): VocabItem {
  const accepted =
    cw.srsAcceptedAnswers && cw.srsAcceptedAnswers.length > 0
      ? cw.srsAcceptedAnswers
      : extractSpellingTargets(cw.pl);

  const promptSentence =
    cw.srsPromptSentence && cw.srsPromptSentence.includes('{{0}}')
      ? cw.srsPromptSentence
      : `Запишите по-польски: {{0}} (${cw.ru})`;

  return {
    id: cw.id,
    pl: cw.pl,
    ru: cw.ru,
    pronunciationHint: cw.pronunciationHint || cw.pl,
    audioUrl: '',
    partOfSpeech: 'phrase',
    governmentHint: cw.governmentHint,
    examples: [
      {
        pl: cw.examplePl || cw.pl,
        ru: cw.exampleRu || cw.ru,
      },
    ],
    srsPromptSentence: promptSentence,
    srsAcceptedAnswers: accepted,
    srsBaseHint: cw.ru,
  };
}

export function SrsTrainer() {
  const {
    isHydrated,
    selectedModuleId,
    activeView,
    setView,
    srsCards,
    customWords,
    reviewSrsCard,
    recordAttempt,
  } = useAppStore();

  const activeModule = getModuleById(selectedModuleId);

  const initialDrillMode: VocabDrillMode =
    activeView.mode === 'srs_session' && activeView.drillMode
      ? activeView.drillMode
      : 'spelling';

  const initialSource =
    activeView.mode === 'srs_session' && activeView.packId
      ? activeView.packId
      : 'active_module';

  const [drillMode, setDrillMode] = useState<VocabDrillMode>(initialDrillMode);
  const [sourceDeck, setSourceDeck] = useState<string>(initialSource);
  const [batchLimit, setBatchLimit] = useState<number>(20);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [sessionNonce, setSessionNonce] = useState<number>(0);
  const [strictDiacritics, setStrictDiacritics] = useState<boolean>(false);

  // Держим ref к актуальным SRS-карточкам, чтобы пересчитывать приоритет только на старте сессии,
  // а не на каждом ответе (иначе карточка выпадает из середины списка прямо во время прохождения).
  const srsCardsRef = useRef(srsCards);
  srsCardsRef.current = srsCards;

  const customVocabItems = useMemo(
    () => customWords.map(customWordToVocabItem),
    [customWords]
  );

  const allAvailableVocab = useMemo(
    () => [
      ...ALL_MODULES.flatMap((m) => m.vocabulary),
      ...getAllPackWords(),
      ...customVocabItems,
    ],
    [customVocabItems]
  );

  const dueCount = useMemo(
    () => filterDueVocabItems(allAvailableVocab, srsCards).length,
    [allAvailableVocab, srsCards]
  );

  const leechCount = useMemo(
    () => allAvailableVocab.filter((v) => isLeechCard(srsCards[v.id])).length,
    [allAvailableVocab, srsCards]
  );

  // Формируем список карточек на основе выбранного источника, SRS-приоритета/перемешивания и лимита порции
  const vocabList: VocabItem[] = useMemo(() => {
    const snapshot = srsCardsRef.current;
    let rawList: VocabItem[] = [];

    if (sourceDeck === 'due_srs') {
      rawList = filterDueVocabItems(allAvailableVocab, snapshot);
    } else if (sourceDeck === 'leech_srs') {
      rawList = allAvailableVocab.filter((v) => isLeechCard(snapshot[v.id]));
    } else if (sourceDeck === 'active_module') {
      rawList = activeModule.vocabulary;
    } else if (sourceDeck === 'all_modules') {
      rawList = ALL_MODULES.flatMap((m) => m.vocabulary);
    } else if (sourceDeck === 'all_course') {
      rawList = [
        ...ALL_MODULES.flatMap((m) => m.vocabulary),
        ...getAllPackWords(),
      ];
    } else if (sourceDeck === 'custom_words') {
      rawList = customVocabItems;
    } else {
      const foundPack = THEMATIC_VOCAB_PACKS.find((p) => p.id === sourceDeck);
      rawList = foundPack ? foundPack.words : activeModule.vocabulary;
    }

    let ordered: VocabItem[];
    if (shuffleSeed > 0) {
      ordered = deterministicShuffle(rawList, `${sourceDeck}:${shuffleSeed}`);
    } else if (sourceDeck === 'due_srs') {
      ordered = rawList;
    } else {
      ordered = sortVocabBySrsPriority(rawList, snapshot);
    }

    return batchLimit > 0 ? ordered.slice(0, batchLimit) : ordered;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isHydrated,
    sourceDeck,
    activeModule,
    customVocabItems,
    allAvailableVocab,
    batchLimit,
    shuffleSeed,
    sessionNonce,
  ]);

  const [sessionQueue, setSessionQueue] = useState<VocabItem[]>(vocabList);
  const [failedInSessionIds, setFailedInSessionIds] = useState<Record<string, boolean>>({});
  const [requeuedIds, setRequeuedIds] = useState<Record<string, boolean>>({});
  const [requeuedTotalCount, setRequeuedTotalCount] = useState<number>(0);

  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSpeakingPad, setShowSpeakingPad] = useState(false);
  const [checkResult, setCheckResult] = useState<{
    isCorrect: boolean;
    isWarning: boolean;
    message: string;
    canonicalPl: string;
  } | null>(null);
  const [sessionDone, setSessionDone] = useState(false);

  const writtenInputRef = useRef<HTMLInputElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setSessionQueue(vocabList);
    setFailedInSessionIds({});
    setRequeuedIds({});
    setRequeuedTotalCount(0);
  }, [vocabList]);

  const currentVocab = sessionQueue[cardIndex];
  const cardState = currentVocab ? srsCards[currentVocab.id] : undefined;
  const stage = cardState?.stage ?? 'recognition';
  const isLeech = isLeechCard(cardState);
  const isRetryCard = currentVocab ? Boolean(requeuedIds[currentVocab.id]) : false;
  const wasCurrentFailedEarlier = currentVocab
    ? Boolean(failedInSessionIds[currentVocab.id])
    : false;

  const spellingTargets = useMemo(
    () => (currentVocab ? extractSpellingTargets(currentVocab.pl) : []),
    [currentVocab]
  );

  // Автоматически воспроизводим аудио при открытии карточки в режиме «На слух (Диктант)»
  useEffect(() => {
    if (drillMode === 'dictation' && currentVocab && !sessionDone) {
      const primaryWord =
        extractSpellingTargets(currentVocab.pl)[0] || currentVocab.pl;
      playPolishAudio(currentVocab.audioUrl || undefined, primaryWord, false);
    }
  }, [drillMode, cardIndex, currentVocab, sessionDone]);

  // Переносим фокус на кнопку «Далее» после проверки ответа, чтобы Enter сразу переходил к следующему слову
  useEffect(() => {
    if (checkResult) {
      nextBtnRef.current?.focus();
    }
  }, [checkResult]);

  // Автофокус поля ввода только на десктопах с мышью/тачпадом (на мобильных не поднимаем экранную клавиатуру поверх карточки)
  useEffect(() => {
    if (typeof window === 'undefined' || checkResult || sessionDone) return;
    const isPointerFine = window.matchMedia?.('(pointer: fine)').matches;
    if (isPointerFine && (drillMode === 'dictation' || drillMode === 'spelling' || stage === 'production')) {
      writtenInputRef.current?.focus();
    }
  }, [drillMode, stage, cardIndex, checkResult, sessionDone]);

  const resetCardState = () => {
    setIsFlipped(false);
    setUserInput('');
    setShowHint(false);
    setShowSpeakingPad(false);
    setCheckResult(null);
  };

  const handleSelectMode = (nextMode: VocabDrillMode) => {
    setDrillMode(nextMode);
    setCardIndex(0);
    setSessionDone(false);
    setSessionNonce((n) => n + 1);
    resetCardState();
  };

  const handleSelectDeck = (nextDeck: string) => {
    setSourceDeck(nextDeck);
    setCardIndex(0);
    setSessionDone(false);
    setSessionNonce((n) => n + 1);
    resetCardState();
  };

  const handleNextCard = async (rating: SrsRating) => {
    if (!currentVocab) return;
    const wasFailedEarlier = Boolean(failedInSessionIds[currentVocab.id]);
    let nextQueue = sessionQueue;

    if (rating === 'again') {
      if (!wasFailedEarlier) {
        await reviewSrsCard(currentVocab.id, 'again');
        setFailedInSessionIds((prev) => ({
          ...prev,
          [currentVocab.id]: true,
        }));
      }

      const alreadyQueuedAhead = sessionQueue
        .slice(cardIndex + 1)
        .some((item) => item.id === currentVocab.id);

      if (!alreadyQueuedAhead) {
        const insertAt = Math.min(cardIndex + 4, sessionQueue.length);
        nextQueue = [
          ...sessionQueue.slice(0, insertAt),
          currentVocab,
          ...sessionQueue.slice(insertAt),
        ];
        setSessionQueue(nextQueue);
        setRequeuedIds((prev) => ({
          ...prev,
          [currentVocab.id]: true,
        }));
        setRequeuedTotalCount((c) => c + 1);
      }
    } else if (!wasFailedEarlier) {
      await reviewSrsCard(currentVocab.id, rating);
    }

    resetCardState();

    if (cardIndex + 1 < nextQueue.length) {
      setCardIndex(cardIndex + 1);
    } else {
      setSessionDone(true);
    }
  };

  // Проверка письменного ввода для режимов «На слух (Диктант)», «Правописание (RU -> PL)» и «Контекст (SRS Ступень 2)»
  const handleWrittenCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentVocab || !userInput.trim()) return;

    let accepted: string[];
    if (drillMode === 'context') {
      accepted = currentVocab.srsAcceptedAnswers;
    } else if (drillMode === 'dictation') {
      const examplePl = currentVocab.examples[0]?.pl?.trim();
      const headword = spellingTargets[0] ?? currentVocab.pl;
      accepted = Array.from(
        new Set([
          ...spellingTargets,
          ...(examplePl ? [examplePl, `${headword}. ${examplePl}`] : []),
        ])
      );
    } else {
      accepted = spellingTargets;
    }

    const res = validatePolishAnswer(
      userInput,
      accepted,
      undefined,
      strictDiacritics
    );
    await recordAttempt(res.isCorrect);

    const canonical =
      drillMode === 'context'
        ? accepted[0] ?? currentVocab.pl
        : spellingTargets[0] ?? accepted[0] ?? currentVocab.pl;
    setCheckResult({
      isCorrect: res.isCorrect,
      isWarning: res.isDiacriticWarning,
      canonicalPl: canonical,
      message: res.isCorrect
        ? res.diacriticFeedbackRu ?? `Отлично! Правильное написание: «${canonical}»`
        : res.isDiacriticWarning && res.diacriticFeedbackRu
        ? res.diacriticFeedbackRu
        : `Обратите внимание на написание: «${canonical}» (${currentVocab.ru})`,
    });

    // Озвучиваем слово после проверки для закрепления связки «звук ↔ буквы»
    playPolishAudio(currentVocab.audioUrl || undefined, canonical, false);
  };

  const handleInsertDiacritic = (ch: string) => {
    insertTextAtCursor(writtenInputRef.current, userInput, ch, (nextVal) => {
      setUserInput(nextVal);
      setCheckResult(null);
    });
  };

  const renderLeechBadge = () =>
    isLeech ? (
      <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-1 text-xs font-bold text-rose-900 border border-rose-300">
        🩸 Сложное слово ({cardState?.lapses ?? 3} ош.)
      </span>
    ) : null;

  const renderLeechPreTip = () =>
    isLeech && !checkResult ? (
      <div className="rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2.5 text-xs text-rose-950 space-y-1">
        <span className="font-bold block">
          💡 Слово часто забывалось ({cardState?.lapses ?? 3} ош.) — проговорите вслух и проверьте падеж/окончание перед вводом.
        </span>
        {currentVocab?.falseFriendWarning && (
          <span className="block text-amber-900 font-medium">
            ⚠️ {currentVocab.falseFriendWarning}
          </span>
        )}
      </div>
    ) : null;

  const renderLeechBreakdown = () =>
    isLeech && currentVocab ? (
      <div className="rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-950 space-y-1 text-left">
        <span className="font-extrabold uppercase tracking-wider text-rose-800 block">
          🩸 Разбор сложного слова ({cardState?.lapses ?? 3} ошибок в SRS)
        </span>
        <p className="text-slate-700">
          Произношение: <span className="font-mono">[{currentVocab.pronunciationHint}]</span>
        </p>
        {currentVocab.governmentHint && (
          <p className="font-semibold text-indigo-900">
            📌 Управление/форма: {currentVocab.governmentHint}
          </p>
        )}
        {currentVocab.falseFriendWarning && (
          <p className="font-semibold text-amber-900">
            ⚠️ Ловушка: {currentVocab.falseFriendWarning}
          </p>
        )}
        {currentVocab.examples[0] && (
          <p className="text-slate-800">
            Пример: «<strong>{currentVocab.examples[0].pl}</strong>» — {currentVocab.examples[0].ru}
          </p>
        )}
      </div>
    ) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setView({ mode: 'dashboard' })}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          На главный экран
        </button>

        <span className="text-xs font-bold text-slate-500 tabular-nums">
          {sessionQueue.length > 0
            ? `Слово ${Math.min(cardIndex + 1, sessionQueue.length)} из ${sessionQueue.length}`
            : '0 слов к повторению'}
        </span>
      </div>

      {sessionQueue.length > 0 && !sessionDone && (
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-[#C81E3A] transition-[width] duration-300 ease-out"
            style={{
              width: `${Math.round(
                ((cardIndex + 1) / Math.max(1, sessionQueue.length)) * 100
              )}%`,
            }}
          />
        </div>
      )}

      {/* Компактная панель выбора режима и сворачиваемых настроек колоды */}
      <section className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-5 shadow-2xs space-y-3">
        {/* 3 вкладки режимов тренировки в компактной 3-колоночной строке */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => handleSelectMode('dictation')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl border px-2 sm:px-3.5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-bold transition-all ${
              drillMode === 'dictation'
                ? 'border-red-600 bg-red-600 text-white shadow-2xs'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              На слух <span className="hidden sm:inline">(Диктант)</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectMode('spelling')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl border px-2 sm:px-3.5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-bold transition-all ${
              drillMode === 'spelling'
                ? 'border-red-600 bg-red-600 text-white shadow-2xs'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <PenTool className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Прописать <span className="hidden sm:inline">(RU → PL)</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectMode('context')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl border px-2 sm:px-3.5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-bold transition-all ${
              drillMode === 'context'
                ? 'border-red-600 bg-red-600 text-white shadow-2xs'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Brain className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Контекст <span className="hidden sm:inline">(SRS)</span>
            </span>
          </button>
        </div>

        <details className="group rounded-xl border border-slate-200 bg-slate-50/80">
          <summary className="flex cursor-pointer select-none items-center justify-between gap-2 px-3 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 list-none">
            <span className="inline-flex items-center gap-1.5 truncate">
              <Layers className="h-3.5 w-3.5 text-red-600 shrink-0" aria-hidden="true" />
              <span>Настройки колоды</span>
              <span className="text-slate-500 font-medium">
                • {batchLimit > 0 ? `${batchLimit} сл.` : 'все'}
                {strictDiacritics ? ' • строгая диакритика' : ''}
              </span>
            </span>
            <ChevronDown
              className="h-4 w-4 text-slate-500 shrink-0 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 p-3">
            <select
              value={sourceDeck}
              onChange={(e) => handleSelectDeck(e.target.value)}
              aria-label="Выбор набора слов"
              className="w-full sm:w-auto rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 focus:border-red-600 focus:outline-none sm:max-w-xs"
            >
              <option value="due_srs">
                ⏰ К повторению по SRS сейчас ({dueCount})
              </option>
              {leechCount > 0 && (
                <option value="leech_srs">
                  🩸 Сложные слова (≥3 ошибок) ({leechCount})
                </option>
              )}
              <option value="active_module">
                Текущий Модуль {activeModule.releaseNumber} ({activeModule.vocabulary.length} слов)
              </option>
              <option value="all_course">
                🌐 Вся база курса A0–B2 ({ALL_MODULES.flatMap((m) => m.vocabulary).length + getAllPackWords().length} слова)
              </option>
              <option value="all_modules">
                Все открытые модули ({ALL_MODULES.flatMap((m) => m.vocabulary).length} слова)
              </option>
              {THEMATIC_VOCAB_PACKS.map((pack) => (
                <option key={pack.id} value={pack.id}>
                  {pack.iconEmoji} [{pack.level}] {pack.titleRu} ({pack.words.length})
                </option>
              ))}
              {customWords.length > 0 && (
                <option value="custom_words">
                  ⭐ Мои добавленные слова ({customWords.length})
                </option>
              )}
            </select>

            <select
              value={batchLimit}
              onChange={(e) => {
                setBatchLimit(Number(e.target.value));
                setCardIndex(0);
                setSessionDone(false);
                setSessionNonce((n) => n + 1);
                resetCardState();
              }}
              aria-label="Размер сессии"
              className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 focus:border-red-600 focus:outline-none"
            >
              <option value={10}>По 10 слов</option>
              <option value={20}>По 20 слов</option>
              <option value={50}>По 50 слов</option>
              <option value={0}>Все сразу</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setCardIndex(0);
                setSessionDone(false);
                setSessionNonce((n) => n + 1);
                resetCardState();
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
              title="Перемешать карточки"
            >
              <Shuffle className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
              Перемешать
            </button>

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
              <input
                type="checkbox"
                checked={strictDiacritics}
                onChange={(e) => {
                  setStrictDiacritics(e.target.checked);
                  setCheckResult(null);
                }}
                className="h-3.5 w-3.5 rounded border-slate-300 accent-red-600"
              />
              <span>Строгая диакритика B1/B2</span>
            </label>
          </div>
        </details>
      </section>

      {!sessionDone && sourceDeck === 'due_srs' && vocabList.length === 0 && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center space-y-4">
          <Clock className="h-10 w-10 text-emerald-600 mx-auto" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">
            На данный момент просроченных карточек SRS нет!
          </h2>
          <p className="text-sm text-slate-700 max-w-md mx-auto">
            Все слова из вашего активного расписания уже повторены. Можете взять новую порцию слов из текущего модуля или из всей базы курса.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleSelectDeck('active_module')}
              className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
            >
              Учить слова Модуля {activeModule.releaseNumber} →
            </button>
            <button
              type="button"
              onClick={() => handleSelectDeck('all_course')}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              Открыть всю базу A0–B2
            </button>
          </div>
        </div>
      )}

      {!sessionDone && currentVocab && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-6">
          {/* Режим 1: НА СЛУХ (АУДИОДИКТАНТ) */}
          {drillMode === 'dictation' && (
            <form onSubmit={handleWrittenCheck} className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-800 border border-indigo-200">
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    Режим «На слух»: прослушайте и пропишите по-польски
                  </span>
                  {isRetryCard && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-xs font-bold text-amber-900 border border-amber-300">
                      🔁 Повтор ошибки
                    </span>
                  )}
                  {renderLeechBadge()}
                </div>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  {showHint ? 'Скрыть перевод' : 'Показать перевод-подсказку'}
                </button>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-50 p-6 border border-slate-200 space-y-3 text-center">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      playPolishAudio(
                        currentVocab.audioUrl || undefined,
                        spellingTargets[0] || currentVocab.pl,
                        false
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-red-700"
                  >
                    <Volume2 className="h-5 w-5" aria-hidden="true" />
                    Прослушать слово (1.0x)
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      playPolishAudio(
                        currentVocab.audioUrl || undefined,
                        spellingTargets[0] || currentVocab.pl,
                        true
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Медленно (0.78x)
                  </button>
                </div>

                {showHint && (
                  <p className="text-sm font-semibold text-emerald-800 pt-1">
                    Перевод: «{currentVocab.ru}»
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {renderLeechPreTip()}
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Диктор произнесёт заглавное слово и пример с ним — запишите само заглавное слово (или всю услышанную фразу):
                </label>
                <input
                  ref={writtenInputRef}
                  type="text"
                  lang="pl"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={userInput}
                  onChange={(e) => {
                    setUserInput(e.target.value);
                    setCheckResult(null);
                  }}
                  placeholder="Введите услышанное слово..."
                  className="w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-base sm:text-lg font-bold text-slate-900 focus:border-red-600 focus:outline-none"
                />

                <PolishDiacriticBar onInsert={handleInsertDiacritic} />
              </div>

              {checkResult && (
                <div
                  className={`animate-fade-up rounded-xl border p-4 space-y-2.5 text-sm ${
                    checkResult.isCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'animate-shake border-red-300 bg-red-50 text-red-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold">
                      {checkResult.isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-red-600 shrink-0" />
                      )}
                      <span>{checkResult.message}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowSpeakingPad((prev) => !prev)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold border transition-colors ${
                        showSpeakingPad
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-50'
                      }`}
                    >
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                      Произнести вслух
                    </button>
                  </div>
                  <p className="text-xs text-slate-700">
                    Транскрипция: <span className="font-mono">[{currentVocab.pronunciationHint}]</span> • Пример: «{currentVocab.examples[0]?.pl}» ({currentVocab.examples[0]?.ru})
                  </p>
                  {renderLeechBreakdown()}
                  {showSpeakingPad && (
                    <SpeechShadowingWidget
                      key={currentVocab.id}
                      targetPl={spellingTargets[0] || currentVocab.pl}
                      audioUrl={currentVocab.audioUrl || undefined}
                      compact
                    />
                  )}
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-2">
                {!checkResult ? (
                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-xl bg-slate-900 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    Проверить диктант
                  </button>
                ) : !checkResult.isCorrect ? (
                  <button
                    ref={nextBtnRef}
                    type="button"
                    onClick={() => handleNextCard('again')}
                    className="w-full sm:w-auto rounded-xl bg-amber-600 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-amber-700"
                  >
                    Повторить позже в сессии →
                  </button>
                ) : wasCurrentFailedEarlier ? (
                  <button
                    ref={nextBtnRef}
                    type="button"
                    onClick={() => handleNextCard('good')}
                    className="w-full sm:w-auto rounded-xl bg-emerald-600 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                  >
                    Закреплено →
                  </button>
                ) : (
                  <div className="grid grid-cols-3 gap-2 w-full sm:flex sm:w-auto sm:justify-end">
                    <button
                      type="button"
                      onClick={() => handleNextCard('hard')}
                      className="rounded-xl border border-amber-300 bg-amber-50 px-3 sm:px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-amber-900 hover:bg-amber-100"
                    >
                      Трудно
                    </button>
                    <button
                      ref={nextBtnRef}
                      type="button"
                      onClick={() => handleNextCard('good')}
                      className="rounded-xl bg-emerald-600 px-3 sm:px-5 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700"
                    >
                      Хорошо →
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNextCard('easy')}
                      className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 sm:px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      Легко
                    </button>
                  </div>
                )}
              </div>
            </form>
          )}

          {/* Режим 2: ПРАВОПИСАНИЕ (RU -> PL) */}
          {drillMode === 'spelling' && (
            <form onSubmit={handleWrittenCheck} className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900 border border-amber-200">
                    <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                    Режим «Правописание»: переведите и пропишите по-польски
                  </span>
                  {isRetryCard && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-xs font-bold text-amber-900 border border-amber-300">
                      🔁 Повтор ошибки
                    </span>
                  )}
                  {renderLeechBadge()}
                </div>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  {showHint ? 'Скрыть первую букву' : 'Подсказать первую букву'}
                </button>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200 space-y-2">
                <span className="text-xs font-bold uppercase text-slate-400 block">
                  По-русски:
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {currentVocab.ru}
                </h2>
                {currentVocab.falseFriendWarning && (
                  <p className="text-xs font-medium text-amber-900 bg-amber-100/70 border border-amber-200 rounded-lg px-3 py-1.5 inline-block">
                    ⚠️ {currentVocab.falseFriendWarning}
                  </p>
                )}
                {showHint && (
                  <p className="text-xs font-mono font-bold text-red-700 pt-1">
                    Подсказка: начинается на «{(spellingTargets[0] || currentVocab.pl).slice(0, 2)}...» (произношение: [{currentVocab.pronunciationHint}])
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {renderLeechPreTip()}
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Напишите это слово по-польски:
                </label>
                <input
                  ref={writtenInputRef}
                  type="text"
                  lang="pl"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={userInput}
                  onChange={(e) => {
                    setUserInput(e.target.value);
                    setCheckResult(null);
                  }}
                  placeholder="Введите слово по-польски..."
                  className="w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-base sm:text-lg font-bold text-slate-900 focus:border-red-600 focus:outline-none"
                />

                <PolishDiacriticBar onInsert={handleInsertDiacritic} />
              </div>

              {checkResult && (
                <div
                  className={`animate-fade-up rounded-xl border p-4 space-y-2.5 text-sm ${
                    checkResult.isCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'animate-shake border-red-300 bg-red-50 text-red-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold">
                      {checkResult.isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-red-600 shrink-0" />
                      )}
                      <span>{checkResult.message}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          playPolishAudio(
                            currentVocab.audioUrl || undefined,
                            checkResult.canonicalPl,
                            false
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-red-700 border border-slate-200"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Озвучить
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowSpeakingPad((prev) => !prev)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold border transition-colors ${
                          showSpeakingPad
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-50'
                        }`}
                      >
                        <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                        Произнести вслух
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700">
                    Пример: «{currentVocab.examples[0]?.pl}» — {currentVocab.examples[0]?.ru}
                  </p>
                  {renderLeechBreakdown()}
                  {showSpeakingPad && (
                    <SpeechShadowingWidget
                      key={currentVocab.id}
                      targetPl={spellingTargets[0] || currentVocab.pl}
                      audioUrl={currentVocab.audioUrl || undefined}
                      compact
                    />
                  )}
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-2">
                {!checkResult ? (
                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-xl bg-slate-900 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    Проверить правописание
                  </button>
                ) : !checkResult.isCorrect ? (
                  <button
                    ref={nextBtnRef}
                    type="button"
                    onClick={() => handleNextCard('again')}
                    className="w-full sm:w-auto rounded-xl bg-amber-600 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-amber-700"
                  >
                    Повторить позже в сессии →
                  </button>
                ) : wasCurrentFailedEarlier ? (
                  <button
                    ref={nextBtnRef}
                    type="button"
                    onClick={() => handleNextCard('good')}
                    className="w-full sm:w-auto rounded-xl bg-emerald-600 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                  >
                    Закреплено →
                  </button>
                ) : (
                  <div className="grid grid-cols-3 gap-2 w-full sm:flex sm:w-auto sm:justify-end">
                    <button
                      type="button"
                      onClick={() => handleNextCard('hard')}
                      className="rounded-xl border border-amber-300 bg-amber-50 px-3 sm:px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-amber-900 hover:bg-amber-100"
                    >
                      Трудно
                    </button>
                    <button
                      ref={nextBtnRef}
                      type="button"
                      onClick={() => handleNextCard('good')}
                      className="rounded-xl bg-emerald-600 px-3 sm:px-5 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700"
                    >
                      Хорошо →
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNextCard('easy')}
                      className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 sm:px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      Легко
                    </button>
                  </div>
                )}
              </div>
            </form>
          )}

          {/* Режим 3: В КОНТЕКСТЕ (ДВУХСТУПЕНЧАТЫЙ SRS) */}
          {drillMode === 'context' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 border border-red-200">
                    <Brain className="h-3.5 w-3.5" aria-hidden="true" />
                    {stage === 'recognition'
                      ? 'Ступень 1: Пассивное узнавание'
                      : 'Ступень 2: Активная морфология в предложении'}
                  </span>
                  {isRetryCard && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-xs font-bold text-amber-900 border border-amber-300">
                      🔁 Повтор ошибки
                    </span>
                  )}
                  {renderLeechBadge()}
                </div>
                <span className="text-xs text-slate-500">
                  Интервал SRS: {cardState?.intervalDays ?? 0} дн.
                </span>
              </div>

              {stage === 'recognition' ? (
                <div className="space-y-5 text-center py-4">
                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {currentVocab.pl}
                    </h2>
                    <p className="text-sm font-mono text-slate-500">
                      [{currentVocab.pronunciationHint}]
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          playPolishAudio(
                            currentVocab.audioUrl || undefined,
                            currentVocab.pl,
                            false
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200"
                      >
                        <Volume2 className="h-4 w-4 text-red-600" aria-hidden="true" />
                        Прослушать произношение
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowSpeakingPad((prev) => !prev)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                          showSpeakingPad
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                        }`}
                      >
                        <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                        Произнести вслух
                      </button>
                    </div>
                  </div>

                  {showSpeakingPad && (
                    <div className="text-left">
                      <SpeechShadowingWidget
                        key={currentVocab.id}
                        targetPl={spellingTargets[0] || currentVocab.pl}
                        audioUrl={currentVocab.audioUrl || undefined}
                        compact
                      />
                    </div>
                  )}

                  {!isFlipped ? (
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => setIsFlipped(true)}
                        className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-slate-800"
                      >
                        Показать перевод и контекст
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 border-t border-slate-100 pt-5 text-left">
                      <div className="text-center space-y-1">
                        <p className="text-lg font-bold text-emerald-800">
                          {currentVocab.ru}
                        </p>
                        {currentVocab.falseFriendWarning && (
                          <p className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 inline-block">
                            ⚠️ {currentVocab.falseFriendWarning}
                          </p>
                        )}
                      </div>

                      <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 space-y-1">
                        <p className="text-sm font-bold text-slate-900">
                          «{currentVocab.examples[0]?.pl}»
                        </p>
                        <p className="text-xs text-slate-600">
                          {currentVocab.examples[0]?.ru}
                        </p>
                      </div>

                      {renderLeechBreakdown()}

                      <div className="grid grid-cols-3 gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => handleNextCard('again')}
                          className="rounded-xl border border-red-200 bg-red-50 py-2.5 text-xs font-bold text-red-800 hover:bg-red-100"
                        >
                          Снова (Забыл)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNextCard('good')}
                          className="rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          Помню (На Ступень 2 →)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNextCard('easy')}
                          className="rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                        >
                          Легко (3 дня)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleWrittenCheck} className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase text-slate-500">
                      Значение: {currentVocab.ru}
                    </span>
                    <p className="text-base sm:text-lg font-semibold text-slate-900">
                      Вставьте слово в правильной грамматической форме (
                      {currentVocab.srsBaseHint}):
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 text-base sm:text-lg leading-loose text-slate-900">
                    {currentVocab.srsPromptSentence
                      .split('{{0}}')
                      .map((chunk, i, arr) => (
                        <React.Fragment key={i}>
                          <span>{chunk}</span>
                          {i < arr.length - 1 && (
                            <input
                              ref={writtenInputRef}
                              type="text"
                              lang="pl"
                              autoComplete="off"
                              autoCorrect="off"
                              autoCapitalize="none"
                              spellCheck={false}
                              value={userInput}
                              onChange={(e) => {
                                setUserInput(e.target.value);
                                setCheckResult(null);
                              }}
                              placeholder={currentVocab.srsBaseHint}
                              aria-label={currentVocab.srsBaseHint}
                              className="mx-1.5 w-36 sm:w-44 max-w-full rounded-lg border-2 border-slate-300 bg-white px-2.5 py-1 text-base font-bold text-red-700 focus:border-red-600 focus:outline-none"
                            />
                          )}
                        </React.Fragment>
                      ))}
                  </div>

                  <PolishDiacriticBar onInsert={handleInsertDiacritic} />

                  {checkResult && (
                    <div
                      className={`rounded-xl border p-3.5 space-y-2.5 text-sm ${
                        checkResult.isCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                          : 'border-red-300 bg-red-50 text-red-950'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          {checkResult.isCorrect ? (
                            <CheckCircle2
                              className="h-5 w-5 text-emerald-600 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <AlertTriangle
                              className="h-5 w-5 text-red-600 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-semibold">{checkResult.message}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowSpeakingPad((prev) => !prev)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold border transition-colors ${
                            showSpeakingPad
                              ? 'border-indigo-600 bg-indigo-600 text-white'
                              : 'border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-50'
                          }`}
                        >
                          <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                          Произнести вслух
                        </button>
                      </div>
                      {showSpeakingPad && (
                        <SpeechShadowingWidget
                          key={currentVocab.id}
                          targetPl={spellingTargets[0] || currentVocab.pl}
                          audioUrl={currentVocab.audioUrl || undefined}
                          compact
                        />
                      )}
                      {renderLeechBreakdown()}
                    </div>
                  )}

                  {!checkResult ? (
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="w-full sm:w-auto rounded-xl bg-slate-900 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                      >
                        Проверить форму
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap justify-end gap-2">
                      {!checkResult.isCorrect ? (
                        <button
                          ref={nextBtnRef}
                          type="button"
                          onClick={() => handleNextCard('again')}
                          className="w-full sm:w-auto rounded-xl bg-amber-600 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-amber-700"
                        >
                          Повторить позже в сессии →
                        </button>
                      ) : wasCurrentFailedEarlier ? (
                        <button
                          ref={nextBtnRef}
                          type="button"
                          onClick={() => handleNextCard('good')}
                          className="w-full sm:w-auto rounded-xl bg-emerald-600 px-5 py-3 sm:py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                        >
                          Закреплено →
                        </button>
                      ) : (
                        <div className="grid grid-cols-3 gap-2 w-full sm:flex sm:w-auto sm:justify-end">
                          <button
                            type="button"
                            onClick={() => handleNextCard('hard')}
                            className="rounded-xl border border-amber-300 bg-amber-50 px-3 sm:px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-amber-900 hover:bg-amber-100"
                          >
                            Трудно
                          </button>
                          <button
                            ref={nextBtnRef}
                            type="button"
                            onClick={() => handleNextCard('good')}
                            className="rounded-xl bg-emerald-600 px-3 sm:px-5 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700"
                          >
                            Хорошо →
                          </button>
                          <button
                            type="button"
                            onClick={() => handleNextCard('easy')}
                            className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 sm:px-4 py-3 sm:py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-100"
                          >
                            Легко
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </form>
              )}
            </>
          )}
        </div>
      )}

      {sessionDone && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 text-center space-y-4">
          <Sparkles className="h-10 w-10 text-emerald-600 mx-auto" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">
            Тренировка набора завершена!
          </h2>
          <p className="text-sm text-slate-700 max-w-md mx-auto">
            Вы проработали все {vocabList.length} слов выбранного набора
            {requeuedTotalCount > 0
              ? ` и дожали ${requeuedTotalCount} ошиб. в повторных кругах до правильного воспроизведения`
              : ''}
            . Можете сразу переключить режим (например, с «Правописания» на «Аудиодиктант») или выбрать другой тематический пакет выше.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCardIndex(0);
                setSessionDone(false);
                setSessionNonce((n) => n + 1);
                resetCardState();
              }}
              className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
            >
              Пройти этот набор ещё раз
            </button>
            <button
              type="button"
              onClick={() => setView({ mode: 'dashboard' })}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              Вернуться на главный экран
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
