'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ArrowRight,
  RotateCcw,
  Link2,
  Grid,
  Search,
  Lock,
  Eye,
} from 'lucide-react';
import { Exercise } from '@/types/curriculum';
import { validatePolishAnswer } from '@/lib/validator';
import { playPolishAudio } from '@/lib/audio';
import {
  deterministicShuffle,
  hasExplicitOptionLabels,
  shuffleDerangement,
} from '@/lib/shuffle';
import { useAppStore } from '@/store/useAppStore';
import { PolishDiacriticBar, insertTextAtCursor } from './PolishDiacriticBar';

const PAIR_BADGE_COLORS = [
  'bg-indigo-600 text-white border-indigo-700',
  'bg-emerald-600 text-white border-emerald-700',
  'bg-amber-600 text-white border-amber-700',
  'bg-rose-600 text-white border-rose-700',
  'bg-violet-600 text-white border-violet-700',
  'bg-cyan-700 text-white border-cyan-800',
];

interface ExerciseCardProps {
  exercise: Exercise;
  moduleId?: string;
  strictDiacritics?: boolean;
  onComplete: (wasCorrectFirstTry: boolean) => void;
}

export function ExerciseCard({
  exercise,
  moduleId,
  strictDiacritics = false,
  onComplete,
}: ExerciseCardProps) {
  const { recordAttempt, logInterferenceError } = useAppStore();

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [clozeValues, setClozeValues] = useState<string[]>(
    exercise.type === 'cloze_input' ? exercise.blanks.map(() => '') : []
  );
  const [activeBlankIndex, setActiveBlankIndex] = useState<number>(0);
  const [selectedTokens, setSelectedTokens] = useState<string[]>([]);
  const [freeInput, setFreeInput] = useState<string>('');
  const [showHintTokens, setShowHintTokens] = useState<boolean>(false);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);

  // State for matching_pairs
  const [activeLeftPairId, setActiveLeftPairId] = useState<string | null>(
    exercise.type === 'matching_pairs' ? (exercise.pairs[0]?.id ?? null) : null
  );
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});

  // State for conjugation_matrix
  const firstEditableCellIdx =
    exercise.type === 'conjugation_matrix'
      ? Math.max(
          0,
          exercise.cells.findIndex((c) => !c.prefilledValue)
        )
      : 0;
  const [matrixValues, setMatrixValues] = useState<string[]>(
    exercise.type === 'conjugation_matrix'
      ? exercise.cells.map((c) => c.prefilledValue ?? '')
      : []
  );
  const [activeMatrixCellIndex, setActiveMatrixCellIndex] =
    useState<number>(firstEditableCellIdx);

  // State for error_detector
  const [selectedErrorWordIdx, setSelectedErrorWordIdx] = useState<number | null>(null);
  const [errorCorrectionInput, setErrorCorrectionInput] = useState<string>('');

  // Refs for inserting Polish letters at cursor & keyboard Enter navigation
  const clozeInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const freeTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const matrixInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const errorInputRef = useRef<HTMLInputElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

  const shuffledMcOptions = useMemo(() => {
    if (exercise.type !== 'multiple_choice') return [];
    if (hasExplicitOptionLabels(exercise.options.map((o) => o.text))) {
      return exercise.options;
    }
    return deterministicShuffle(exercise.options, exercise.id);
  }, [exercise]);

  const shuffledWordBankTokens = useMemo(() => {
    if (exercise.type !== 'word_bank') return [];
    return deterministicShuffle(exercise.tokens, exercise.id);
  }, [exercise]);

  const shuffledHintTokens = useMemo(() => {
    if (exercise.type !== 'free_translation' || !exercise.hintTokens) return [];
    return deterministicShuffle(exercise.hintTokens, `${exercise.id}:hints`);
  }, [exercise]);

  const shuffledRightPairs = useMemo(() => {
    if (exercise.type !== 'matching_pairs') return [];
    return shuffleDerangement(exercise.pairs, exercise.id);
  }, [exercise]);

  const [hasAttemptedOnce, setHasAttemptedOnce] = useState(false);
  const [wasFirstTrySuccess, setWasFirstTrySuccess] = useState(true);
  const [feedback, setFeedback] = useState<{
    status: 'correct' | 'warning' | 'error';
    title: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (
      feedback &&
      (feedback.status === 'correct' || feedback.status === 'warning')
    ) {
      nextBtnRef.current?.focus();
    }
  }, [feedback]);

  const insertDiacritic = (char: string) => {
    if (exercise.type === 'cloze_input') {
      const currentVal = clozeValues[activeBlankIndex] ?? '';
      insertTextAtCursor(
        clozeInputRefs.current[activeBlankIndex] ?? null,
        currentVal,
        char,
        (nextVal) => {
          const next = [...clozeValues];
          next[activeBlankIndex] = nextVal;
          setClozeValues(next);
          setFeedback(null);
        }
      );
    } else if (exercise.type === 'free_translation') {
      insertTextAtCursor(freeTextareaRef.current, freeInput, char, (nextVal) => {
        setFreeInput(nextVal);
        setFeedback(null);
      });
    } else if (exercise.type === 'conjugation_matrix') {
      const cell = exercise.cells[activeMatrixCellIndex];
      if (cell && !cell.prefilledValue) {
        const currentVal = matrixValues[activeMatrixCellIndex] ?? '';
        insertTextAtCursor(
          matrixInputRefs.current[activeMatrixCellIndex] ?? null,
          currentVal,
          char,
          (nextVal) => {
            const next = [...matrixValues];
            next[activeMatrixCellIndex] = nextVal;
            setMatrixValues(next);
            setFeedback(null);
          }
        );
      }
    } else if (exercise.type === 'error_detector') {
      insertTextAtCursor(
        errorInputRef.current,
        errorCorrectionInput,
        char,
        (nextVal) => {
          setErrorCorrectionInput(nextVal);
          setFeedback(null);
        }
      );
    }
  };

  const handleInsertHintToken = (token: string) => {
    const el = freeTextareaRef.current;
    const caretPos = el?.selectionStart ?? freeInput.length;
    const prefix = freeInput.slice(0, caretPos);
    const needsLeadingSpace = prefix.length > 0 && !/\s$/.test(prefix);
    insertTextAtCursor(
      el,
      freeInput,
      `${needsLeadingSpace ? ' ' : ''}${token}`,
      (nextVal) => {
        setFreeInput(nextVal);
        setFeedback(null);
      }
    );
  };

  const handleCheckAnswer = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      feedback &&
      (feedback.status === 'correct' || feedback.status === 'warning')
    ) {
      onComplete(wasFirstTrySuccess);
      return;
    }

    let isCorrect = false;
    let isWarning = false;
    let feedbackTitle = '';
    let feedbackMessage = exercise.explanationRu;

    if (exercise.type === 'multiple_choice') {
      const chosen = exercise.options.find((o) => o.id === selectedOptionId);
      if (!chosen) return;
      isCorrect = chosen.isCorrect;
      feedbackTitle = isCorrect ? 'Правильно!' : 'Обратите внимание на ловушку';
      feedbackMessage = chosen.feedbackRu;
    } else if (exercise.type === 'cloze_input') {
      if (clozeValues.some((v) => !v.trim())) return;
      let allCorrect = true;
      let anyDiacriticWarning = false;
      let customErrorMsg = '';

      for (let i = 0; i < exercise.blanks.length; i++) {
        const blank = exercise.blanks[i];
        const val = clozeValues[i] ?? '';
        const res = validatePolishAnswer(
          val,
          blank.acceptedAnswers,
          exercise.interferenceChecks,
          strictDiacritics
        );

        if (!res.isCorrect) {
          allCorrect = false;
          if (res.interferenceTriggered) {
            customErrorMsg = res.interferenceTriggered.feedbackRu;
            await logInterferenceError(
              res.interferenceTriggered.tag,
              exercise.id,
              val
            );
          } else if (res.isDiacriticWarning && res.diacriticFeedbackRu) {
            customErrorMsg = res.diacriticFeedbackRu;
          } else {
            customErrorMsg = `Ожидалось: «${blank.acceptedAnswers[0]}». ${exercise.explanationRu}`;
          }
          break;
        }
        if (res.isDiacriticWarning) {
          anyDiacriticWarning = true;
          feedbackMessage =
            res.diacriticFeedbackRu ?? exercise.explanationRu;
        }
      }

      isCorrect = allCorrect;
      isWarning = allCorrect && anyDiacriticWarning;
      feedbackTitle = isWarning
        ? 'Верно, но проверьте диакритику!'
        : isCorrect
        ? 'Безупречно!'
        : 'Ошибка в форме слова';
      if (!isCorrect && customErrorMsg) {
        feedbackMessage = customErrorMsg;
      }
    } else if (exercise.type === 'word_bank') {
      const assembled = selectedTokens.join(' ');
      if (!assembled.trim()) return;
      const res = validatePolishAnswer(
        assembled,
        exercise.targetSentences,
        exercise.interferenceChecks,
        strictDiacritics
      );
      isCorrect = res.isCorrect;
      feedbackTitle = isCorrect ? 'Фраза собрана верно!' : 'Неверный порядок или лишнее слово';
      if (!isCorrect) {
        feedbackMessage = `Правильный вариант: «${exercise.targetSentences[0]}». ${exercise.explanationRu}`;
      }
    } else if (exercise.type === 'free_translation') {
      if (!freeInput.trim()) return;
      const res = validatePolishAnswer(
        freeInput,
        exercise.acceptedAnswers,
        exercise.interferenceChecks,
        strictDiacritics
      );
      isCorrect = res.isCorrect;
      isWarning = res.isCorrect && res.isDiacriticWarning;
      feedbackTitle = isWarning
        ? 'Засчитано (с подсказкой по диакритике)'
        : isCorrect
        ? 'Отличный перевод!'
        : 'Есть ошибка в конструкции';

      if (!isCorrect) {
        if (res.interferenceTriggered) {
          feedbackMessage = res.interferenceTriggered.feedbackRu;
          await logInterferenceError(
            res.interferenceTriggered.tag,
            exercise.id,
            freeInput
          );
        } else if (res.isDiacriticWarning && res.diacriticFeedbackRu) {
          feedbackMessage = res.diacriticFeedbackRu;
        } else {
          feedbackMessage = `Эталонный ответ: «${exercise.acceptedAnswers[0]}». ${exercise.explanationRu}`;
        }
      } else if (isWarning && res.diacriticFeedbackRu) {
        feedbackMessage = res.diacriticFeedbackRu;
      }
    } else if (exercise.type === 'matching_pairs') {
      const totalPairs = exercise.pairs.length;
      const connectedCount = Object.keys(matchedPairs).length;
      if (connectedCount < totalPairs) return;

      let allMatched = true;
      const wrongDetails: string[] = [];
      for (const pair of exercise.pairs) {
        const chosenRightId = matchedPairs[pair.id];
        if (chosenRightId !== pair.id) {
          allMatched = false;
          wrongDetails.push(`«${pair.leftText}» → «${pair.rightText}»`);
        }
      }

      isCorrect = allMatched;
      feedbackTitle = isCorrect
        ? 'Все пары соединены безупречно!'
        : 'Есть неверно сопоставленные пары';
      if (!isCorrect) {
        feedbackMessage = `Проверьте правильные соответствия: ${wrongDetails.join('; ')}. ${exercise.explanationRu}`;
      }
    } else if (exercise.type === 'conjugation_matrix') {
      const hasEmptyEditable = exercise.cells.some(
        (c, idx) => !c.prefilledValue && !(matrixValues[idx] ?? '').trim()
      );
      if (hasEmptyEditable) return;

      let allCellsCorrect = true;
      let anyDiacriticWarning = false;
      let customErrorMsg = '';

      for (let i = 0; i < exercise.cells.length; i++) {
        const cell = exercise.cells[i];
        if (cell.prefilledValue) continue;
        const val = matrixValues[i] ?? '';
        const accepted = cell.acceptedAnswers ?? [];
        const res = validatePolishAnswer(
          val,
          accepted,
          exercise.interferenceChecks,
          strictDiacritics
        );

        if (!res.isCorrect) {
          allCellsCorrect = false;
          if (res.interferenceTriggered) {
            customErrorMsg = res.interferenceTriggered.feedbackRu;
            await logInterferenceError(
              res.interferenceTriggered.tag,
              exercise.id,
              val
            );
          } else if (res.isDiacriticWarning && res.diacriticFeedbackRu) {
            customErrorMsg = res.diacriticFeedbackRu;
          } else {
            customErrorMsg = `Для лица «${cell.personLabel}» правильная форма: «${accepted[0]}» (вы ввели «${val}»). ${exercise.explanationRu}`;
          }
          break;
        }
        if (res.isDiacriticWarning) {
          anyDiacriticWarning = true;
          feedbackMessage = res.diacriticFeedbackRu ?? exercise.explanationRu;
        }
      }

      isCorrect = allCellsCorrect;
      isWarning = allCellsCorrect && anyDiacriticWarning;
      feedbackTitle = isWarning
        ? 'Таблица заполнена верно (проверьте диакритику)!'
        : isCorrect
        ? 'Матрица спряжения заполнена идеально!'
        : 'Ошибка в таблице спряжения';
      if (!isCorrect && customErrorMsg) {
        feedbackMessage = customErrorMsg;
      }
    } else if (exercise.type === 'error_detector') {
      if (selectedErrorWordIdx === null || !errorCorrectionInput.trim()) return;

      if (selectedErrorWordIdx !== exercise.errorWordIndex) {
        isCorrect = false;
        feedbackTitle = 'Это слово написано правильно!';
        const clickedWord = exercise.words[selectedErrorWordIdx];
        feedbackMessage = `В слове «${clickedWord}» ошибки нет. ${
          exercise.errorHintRu ??
          'Посмотрите внимательно на окончание глагола или падежную форму в другом слове предложения.'
        }`;
      } else {
        const res = validatePolishAnswer(
          errorCorrectionInput,
          exercise.acceptedCorrections,
          exercise.interferenceChecks,
          strictDiacritics
        );
        isCorrect = res.isCorrect;
        isWarning = res.isCorrect && res.isDiacriticWarning;
        feedbackTitle = isWarning
          ? 'Ошибка найдена и исправлена (обратите внимание на диакритику)!'
          : isCorrect
          ? 'Ловушка обезврежена!'
          : 'Слово с ошибкой найдено верно, но исправление неточное';

        if (!isCorrect) {
          if (res.interferenceTriggered) {
            feedbackMessage = res.interferenceTriggered.feedbackRu;
            await logInterferenceError(
              res.interferenceTriggered.tag,
              exercise.id,
              errorCorrectionInput
            );
          } else if (res.isDiacriticWarning && res.diacriticFeedbackRu) {
            feedbackMessage = res.diacriticFeedbackRu;
          } else {
            feedbackMessage = `Ошибочное слово «${exercise.words[exercise.errorWordIndex]}» нужно заменить на «${exercise.acceptedCorrections[0]}». ${exercise.explanationRu}`;
          }
        } else if (isWarning && res.diacriticFeedbackRu) {
          feedbackMessage = res.diacriticFeedbackRu;
        }
      }
    }

    if (!hasAttemptedOnce) {
      setHasAttemptedOnce(true);
      setWasFirstTrySuccess(isCorrect);
      await recordAttempt(isCorrect, {
        exerciseId: exercise.id,
        moduleId,
        skill: exercise.skill,
        grammarTag: exercise.grammarTag,
      });
    }

    setFeedback({
      status: isWarning ? 'warning' : isCorrect ? 'correct' : 'error',
      title: feedbackTitle,
      message: feedbackMessage,
    });
  };

  return (
    <form
      onSubmit={handleCheckAnswer}
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {exercise.grammarTag}
        </span>
        <span className="text-xs font-medium text-slate-500">
          Сложность: {exercise.difficulty === 1 ? 'Узнавание' : exercise.difficulty === 2 ? 'Конструктор' : 'Свободный ввод'}
        </span>
      </div>

      <div className="space-y-3">
        <p className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
          {exercise.promptRu}
        </p>

        {(exercise.audioUrl || exercise.promptPl) && (
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-3 border border-slate-200">
            <button
              type="button"
              onClick={() => playPolishAudio(exercise.audioUrl, exercise.promptPl, false)}
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 transition-colors"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              Слушать (1.0x)
            </button>
            <button
              type="button"
              onClick={() => playPolishAudio(exercise.audioUrl, exercise.promptPl, true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Медленно (0.78x)
            </button>
            {exercise.audioTranscriptPl && (
              <button
                type="button"
                onClick={() => setShowTranscript((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                {showTranscript ? 'Скрыть текст аудио' : 'Показать текст аудио'}
              </button>
            )}
            {exercise.promptPl && (
              <span className="text-sm font-medium text-slate-700 ml-1">
                «{exercise.promptPl}»
              </span>
            )}
            {showTranscript && exercise.audioTranscriptPl && (
              <p className="w-full text-xs text-slate-700 bg-white rounded-lg border border-slate-200 px-3 py-2">
                <strong>Текст аудио:</strong> «{exercise.audioTranscriptPl}»
              </p>
            )}
          </div>
        )}
      </div>

      {/* 1. Multiple Choice */}
      {exercise.type === 'multiple_choice' && (
        <div className="space-y-2.5" role="radiogroup" aria-label={exercise.promptRu}>
          {shuffledMcOptions.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <label
                key={option.id}
                className={`flex items-center gap-3 rounded-xl border p-3.5 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-red-600 bg-red-50/50 ring-2 ring-red-600/20'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name={exercise.id}
                  value={option.id}
                  checked={isSelected}
                  onChange={() => {
                    setSelectedOptionId(option.id);
                    setFeedback(null);
                  }}
                  className="h-4 w-4 accent-red-600"
                />
                <span className="text-sm sm:text-base font-medium text-slate-900">
                  {option.text}
                </span>
              </label>
            );
          })}
        </div>
      )}

      {/* 2. Cloze Input */}
      {exercise.type === 'cloze_input' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 text-base sm:text-lg leading-loose text-slate-900">
            {exercise.sentenceTemplate.split(/(\{\{\d+\}\})/g).map((part, idx) => {
              const match = part.match(/^\{\{(\d+)\}\}$/);
              if (!match) return <span key={idx}>{part}</span>;
              const blankIdx = Number(match[1]);
              const blank = exercise.blanks[blankIdx];
              return (
                <span key={idx} className="inline-flex items-baseline mx-1">
                  <input
                    ref={(el) => {
                      clozeInputRefs.current[blankIdx] = el;
                    }}
                    type="text"
                    lang="pl"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={clozeValues[blankIdx] ?? ''}
                    onFocus={() => setActiveBlankIndex(blankIdx)}
                    onChange={(e) => {
                      const next = [...clozeValues];
                      next[blankIdx] = e.target.value;
                      setClozeValues(next);
                      setFeedback(null);
                    }}
                    placeholder={blank?.baseWordHint}
                    aria-label={blank?.baseWordHint ?? `Пропуск ${blankIdx + 1}`}
                    className="w-36 sm:w-48 max-w-full rounded-lg border-2 border-slate-300 bg-white px-2.5 py-1 text-base font-semibold text-red-700 placeholder:font-normal placeholder:text-xs placeholder:text-slate-400 focus:border-red-600 focus:outline-none"
                  />
                </span>
              );
            })}
          </div>

          <PolishDiacriticBar onInsert={insertDiacritic} />
        </div>
      )}

      {/* 3. Word Bank */}
      {exercise.type === 'word_bank' && (
        <div className="space-y-4">
          <div className="min-h-14 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-3 flex flex-wrap items-center gap-2">
            {selectedTokens.length === 0 ? (
              <span className="text-xs text-slate-400">
                Нажимайте на слова ниже, чтобы собрать польскую фразу...
              </span>
            ) : (
              selectedTokens.map((tok, idx) => (
                <button
                  key={`${tok}-${idx}`}
                  type="button"
                  onClick={() => {
                    setSelectedTokens(selectedTokens.filter((_, i) => i !== idx));
                    setFeedback(null);
                  }}
                  className="rounded-lg bg-[#C81E3A] border-b-2 border-[#9B152B] px-3 py-1.5 text-sm font-semibold text-white shadow-2xs hover:bg-[#A6162E] active:translate-y-px transition-all"
                >
                  {tok}
                </button>
              ))
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {shuffledWordBankTokens.map((token, idx) => {
              const usedCount = selectedTokens.filter((t) => t === token).length;
              const availableCount = shuffledWordBankTokens.filter(
                (t) => t === token
              ).length;
              const isDisabled = usedCount >= availableCount;
              return (
                <button
                  key={`${token}-${idx}`}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    setSelectedTokens([...selectedTokens, token]);
                    setFeedback(null);
                  }}
                  className="rounded-lg border border-slate-300 border-b-2 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-100 active:translate-y-px transition-all disabled:opacity-35 disabled:pointer-events-none"
                >
                  {token}
                </button>
              );
            })}
            {selectedTokens.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTokens([]);
                  setFeedback(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Сбросить
              </button>
            )}
          </div>
        </div>
      )}

      {/* 4. Free Translation */}
      {exercise.type === 'free_translation' && (
        <div className="space-y-3">
          <textarea
            ref={freeTextareaRef}
            rows={2}
            lang="pl"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={freeInput}
            onChange={(e) => {
              setFreeInput(e.target.value);
              setFeedback(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
            placeholder="Введите перевод по-польски (Enter — проверить, Shift+Enter — новая строка)..."
            aria-label="Перевод на польский язык"
            className="w-full rounded-xl border-2 border-slate-300 p-3 text-base font-medium text-slate-900 focus:border-red-600 focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <PolishDiacriticBar onInsert={insertDiacritic} />

            {shuffledHintTokens.length > 0 && (
              <button
                type="button"
                onClick={() => setShowHintTokens((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                {showHintTokens ? 'Скрыть опорные слова' : 'Показать опорные слова'}
              </button>
            )}
          </div>

          {showHintTokens && shuffledHintTokens.length > 0 && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 space-y-2">
              <p className="text-[11px] font-bold text-indigo-900">
                Опорные слова (нажмите, чтобы вставить в поле):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {shuffledHintTokens.map((tok, i) => (
                  <button
                    key={`${tok}-${i}`}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleInsertHintToken(tok)}
                    className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-950 hover:bg-indigo-100"
                  >
                    {tok}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. Matching Pairs (Сопоставление пар в двух колонках) */}
      {exercise.type === 'matching_pairs' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-xs text-indigo-950">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Link2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              Выберите карточку слева, а затем нажмите на подходящую пару справа ({Object.keys(matchedPairs).length} / {exercise.pairs.length})
            </span>
            {Object.keys(matchedPairs).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMatchedPairs({});
                  setActiveLeftPairId(exercise.pairs[0]?.id ?? null);
                  setFeedback(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Сбросить пары
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            {/* Left Column */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
                {exercise.leftColumnLabel ?? 'Элемент / Глагол'}
              </p>
              {exercise.pairs.map((pair, idx) => {
                const isSelectedLeft = activeLeftPairId === pair.id;
                const linkedRightId = matchedPairs[pair.id];
                const badgeColor =
                  PAIR_BADGE_COLORS[idx % PAIR_BADGE_COLORS.length];

                return (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() => {
                      if (linkedRightId) {
                        const next = { ...matchedPairs };
                        delete next[pair.id];
                        setMatchedPairs(next);
                      }
                      setActiveLeftPairId(pair.id);
                      setFeedback(null);
                    }}
                    className={`w-full flex items-center justify-between gap-1.5 sm:gap-2 rounded-xl border p-2.5 sm:p-3 text-left text-xs sm:text-sm font-semibold leading-snug transition-all ${
                      isSelectedLeft
                        ? 'border-red-600 bg-red-50/70 ring-2 ring-red-600/20 text-slate-900'
                        : linkedRightId
                        ? 'border-slate-300 bg-slate-50 text-slate-900'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span>{pair.leftText}</span>
                    <span
                      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border px-1.5 text-xs font-bold ${
                        linkedRightId
                          ? badgeColor
                          : isSelectedLeft
                          ? 'border-red-600 bg-red-600 text-white'
                          : 'border-slate-300 bg-slate-100 text-slate-600'
                      }`}
                    >
                      #{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Column */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
                {exercise.rightColumnLabel ?? 'Пара / Окончание'}
              </p>
              {shuffledRightPairs.map((rightItem) => {
                const linkedLeftEntry = Object.entries(matchedPairs).find(
                  ([, rId]) => rId === rightItem.id
                );
                const linkedLeftId = linkedLeftEntry?.[0];
                const linkedLeftIdx = linkedLeftId
                  ? exercise.pairs.findIndex((p) => p.id === linkedLeftId)
                  : -1;
                const badgeColor =
                  linkedLeftIdx >= 0
                    ? PAIR_BADGE_COLORS[linkedLeftIdx % PAIR_BADGE_COLORS.length]
                    : '';

                return (
                  <button
                    key={rightItem.id}
                    type="button"
                    onClick={() => {
                      const targetLeftId =
                        activeLeftPairId ??
                        exercise.pairs.find((p) => !matchedPairs[p.id])?.id ??
                        null;
                      if (!targetLeftId) return;

                      const next: Record<string, string> = {};
                      for (const [lId, rId] of Object.entries(matchedPairs)) {
                        if (rId !== rightItem.id && lId !== targetLeftId) {
                          next[lId] = rId;
                        }
                      }
                      next[targetLeftId] = rightItem.id;
                      setMatchedPairs(next);
                      setFeedback(null);

                      const nextUnmatched = exercise.pairs.find(
                        (p) => !next[p.id]
                      );
                      setActiveLeftPairId(nextUnmatched?.id ?? null);
                    }}
                    className={`w-full flex items-center justify-between gap-1.5 sm:gap-2 rounded-xl border p-2.5 sm:p-3 text-left text-xs sm:text-sm font-medium leading-snug transition-all ${
                      linkedLeftIdx >= 0
                        ? 'border-slate-400 bg-slate-50 text-slate-900 font-semibold'
                        : 'border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800'
                    }`}
                  >
                    <span>{rightItem.rightText}</span>
                    {linkedLeftIdx >= 0 && (
                      <span
                        className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border px-1.5 text-xs font-bold ${badgeColor}`}
                      >
                        #{linkedLeftIdx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 6. Conjugation Matrix (Интерактивная матрица спряжения по 6 лицам) */}
      {exercise.type === 'conjugation_matrix' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Grid className="h-4 w-4 text-red-400" aria-hidden="true" />
              <span className="text-sm sm:text-base font-extrabold tracking-wide">
                {exercise.verbInfinitivePl}
              </span>
              <span className="text-xs sm:text-sm text-slate-300">
                ({exercise.verbTranslationRu})
              </span>
            </div>
            <span className="rounded-lg bg-red-600/90 px-2.5 py-1 text-xs font-bold text-white">
              {exercise.conjugationGroup}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exercise.cells.map((cell, idx) => {
              const isPrefilled = Boolean(cell.prefilledValue);
              const isFocused = activeMatrixCellIndex === idx && !isPrefilled;

              return (
                <div
                  key={`${cell.personLabel}-${idx}`}
                  className={`rounded-xl border p-3 space-y-1.5 transition-all ${
                    isPrefilled
                      ? 'border-slate-200 bg-slate-50/80'
                      : isFocused
                      ? 'border-red-500 bg-red-50/30 ring-2 ring-red-500/15'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700">
                      {cell.personLabel}
                    </span>
                    {cell.endingHint && (
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                        {cell.endingHint}
                      </span>
                    )}
                  </div>

                  {isPrefilled ? (
                    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-bold text-slate-700">
                      <span>{cell.prefilledValue}</span>
                      <Lock
                        className="h-3.5 w-3.5 text-slate-400"
                        aria-hidden="true"
                      />
                    </div>
                  ) : (
                    <input
                      ref={(el) => {
                        matrixInputRefs.current[idx] = el;
                      }}
                      type="text"
                      lang="pl"
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={matrixValues[idx] ?? ''}
                      onFocus={() => setActiveMatrixCellIndex(idx)}
                      onChange={(e) => {
                        const next = [...matrixValues];
                        next[idx] = e.target.value;
                        setMatrixValues(next);
                        setFeedback(null);
                      }}
                      placeholder={`Форма для «${cell.personLabel}»...`}
                      aria-label={`Форма глагола ${exercise.verbInfinitivePl} для ${cell.personLabel}`}
                      className="w-full rounded-lg border-2 border-slate-300 bg-white px-3 py-1.5 text-base sm:text-sm font-bold text-red-700 placeholder:font-normal placeholder:text-xs placeholder:text-slate-400 focus:border-red-600 focus:outline-none"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <PolishDiacriticBar onInsert={insertDiacritic} />
        </div>
      )}

      {/* 7. Error Detector (Охотник за ошибками: найди кальку и исправь) */}
      {exercise.type === 'error_detector' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
              <Search className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
              Шаг 1: Нажмите на слово с грамматической ошибкой в предложении
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {exercise.words.map((word, idx) => {
                const isPicked = selectedErrorWordIdx === idx;
                return (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    onClick={() => {
                      setSelectedErrorWordIdx(idx);
                      setFeedback(null);
                    }}
                    className={`rounded-xl border px-3.5 py-2 text-sm sm:text-base font-bold transition-all ${
                      isPicked
                        ? 'border-red-600 bg-red-600 text-white shadow-xs ring-2 ring-red-600/25 line-through decoration-white/80'
                        : 'border-slate-300 bg-white text-slate-900 hover:border-red-400 hover:bg-red-50/50'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedErrorWordIdx !== null && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <label className="block text-xs sm:text-sm font-bold text-slate-800">
                Шаг 2: Замените выбранное слово{' '}
                <span className="rounded-md bg-red-100 px-2 py-0.5 text-red-800 line-through">
                  {exercise.words[selectedErrorWordIdx]}
                </span>{' '}
                на правильную польскую форму:
              </label>
              <input
                ref={errorInputRef}
                type="text"
                lang="pl"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={errorCorrectionInput}
                onChange={(e) => {
                  setErrorCorrectionInput(e.target.value);
                  setFeedback(null);
                }}
                placeholder="Введите исправленное слово..."
                aria-label="Исправленное польское слово"
                className="w-full sm:w-80 rounded-xl border-2 border-slate-300 bg-white px-3.5 py-2 text-base font-bold text-emerald-800 focus:border-red-600 focus:outline-none"
              />
              <PolishDiacriticBar
                onInsert={insertDiacritic}
                buttonClassName="h-10 min-w-10 sm:h-8 sm:w-8 rounded-lg border border-slate-300 bg-white text-base sm:text-sm font-semibold text-slate-800 hover:bg-red-50 hover:border-red-400 active:scale-95 touch-manipulation"
              />
            </div>
          )}
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className={`animate-fade-up rounded-xl border p-4 flex items-start gap-3 ${
            feedback.status === 'correct'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : feedback.status === 'warning'
              ? 'border-amber-300 bg-amber-50 text-amber-950'
              : 'animate-shake border-red-300 bg-red-50 text-red-950'
          }`}
        >
          {feedback.status === 'correct' && (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
          )}
          {feedback.status === 'warning' && (
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" aria-hidden="true" />
          )}
          {feedback.status === 'error' && (
            <XCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
          )}
          <div className="space-y-1 text-sm">
            <p className="font-bold">{feedback.title}</p>
            <p className="leading-relaxed">{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="flex items-center justify-end gap-3 pt-2">
        {feedback && (feedback.status === 'correct' || feedback.status === 'warning') ? (
          <button
            ref={nextBtnRef}
            type="button"
            onClick={() => onComplete(wasFirstTrySuccess)}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-600 border-b-2 border-emerald-800 px-5 py-3 sm:py-2.5 text-sm font-bold text-white shadow-xs hover:bg-emerald-700 active:translate-y-px transition-all"
          >
            Далее
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C81E3A] border-b-2 border-[#9B152B] px-5 py-3 sm:py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#A6162E] active:translate-y-px transition-all"
          >
            Проверить ответ
          </button>
        )}
      </div>
    </form>
  );
}
