'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Brain,
  Headphones,
  Loader2,
  PenTool,
  Plus,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { ALL_MODULES, getModuleById } from '@/content/modules';
import { THEMATIC_VOCAB_PACKS, getAllPackWords } from '@/content/vocab-packs';
import { useAppStore } from '@/store/useAppStore';
import {
  AiEnrichWordResponse,
  enrichWordOnServer,
} from '@/lib/ai-client';
import { playPolishAudio } from '@/lib/audio';
import {
  getCachedServerCapabilities,
  probeServerCapabilities,
} from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import { PolishDiacriticBar, insertTextAtCursor } from '../PolishDiacriticBar';

const VOCAB_PAGE_SIZE = 40;

interface VocabStudioTabProps {
  activeModuleId: string;
  totalBuiltInWords: number;
}

export function VocabStudioTab({
  activeModuleId,
  totalBuiltInWords,
}: VocabStudioTabProps) {
  const activeModule = getModuleById(activeModuleId);
  const {
    srsCards,
    customWords,
    addCustomWord,
    deleteCustomWord,
    setView,
  } = useAppStore();

  const [newWordPl, setNewWordPl] = useState('');
  const [newWordRu, setNewWordRu] = useState('');
  const [enrichedDraft, setEnrichedDraft] =
    useState<AiEnrichWordResponse | null>(null);
  const [isEnriching, setIsEnriching] = useState(false);
  const [enrichError, setEnrichError] = useState<string | null>(null);
  const [aiAvailable, setAiAvailable] = useState(
    () =>
      AI_FEATURES_ENABLED &&
      Boolean(getCachedServerCapabilities()?.aiEvaluate)
  );
  const [vocabFilterSource, setVocabFilterSource] = useState<string>('all_course');
  const [vocabSearchQuery, setVocabSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(VOCAB_PAGE_SIZE);
  const customWordPlRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!AI_FEATURES_ENABLED) return;
    if (getCachedServerCapabilities() !== null) return;
    let active = true;
    void probeServerCapabilities().then((caps) => {
      if (active) setAiAvailable(AI_FEATURES_ENABLED && caps.aiEvaluate);
    });
    return () => {
      active = false;
    };
  }, []);

  const displayedVocabItems = useMemo(() => {
    let base =
      vocabFilterSource === 'active_module'
        ? activeModule.vocabulary
        : vocabFilterSource === 'all_course'
        ? [...ALL_MODULES.flatMap((m) => m.vocabulary), ...getAllPackWords()]
        : THEMATIC_VOCAB_PACKS.find((p) => p.id === vocabFilterSource)?.words ??
          activeModule.vocabulary;

    const q = vocabSearchQuery.trim().toLowerCase();
    if (q) {
      base = base.filter(
        (item) =>
          item.pl.toLowerCase().includes(q) ||
          item.ru.toLowerCase().includes(q) ||
          item.examples.some(
            (ex) =>
              ex.pl.toLowerCase().includes(q) || ex.ru.toLowerCase().includes(q)
          )
      );
    }
    return base;
  }, [vocabFilterSource, vocabSearchQuery, activeModule]);

  const visibleVocabItems = displayedVocabItems.slice(0, visibleCount);
  const remainingCount = Math.max(0, displayedVocabItems.length - visibleCount);

  async function handleEnrichWithAi() {
    const seed = newWordPl.trim() || newWordRu.trim();
    if (!seed || isEnriching) return;
    setIsEnriching(true);
    setEnrichError(null);
    try {
      const res = await enrichWordOnServer(seed);
      if (!res.ok) {
        setEnrichError(res.error);
        return;
      }
      setNewWordPl(res.data.pl);
      setNewWordRu(res.data.ru);
      setEnrichedDraft(res.data);
    } finally {
      setIsEnriching(false);
    }
  }

  async function handleAddCustomWord(e: React.FormEvent) {
    e.preventDefault();
    if (!newWordPl.trim() || !newWordRu.trim()) return;
    await addCustomWord({
      pl: newWordPl,
      ru: newWordRu,
      pronunciationHint: enrichedDraft?.pronunciationHint,
      governmentHint: enrichedDraft?.governmentHint,
      examplePl: enrichedDraft?.examplePl,
      exampleRu: enrichedDraft?.exampleRu,
      srsPromptSentence: enrichedDraft?.srsPromptSentence,
      srsAcceptedAnswers: enrichedDraft?.srsAcceptedAnswers,
    });
    setNewWordPl('');
    setNewWordRu('');
    setEnrichedDraft(null);
    setEnrichError(null);
  }

  return (
    <section className="space-y-6">
      {/* 1. Три режима активного расширения словарного запаса */}
      <div className="editorial-card rounded-2xl border p-5 space-y-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Тренажёр активного словарного запаса (A0 → B2)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Чтобы уверенно перейти с A1 на B1/B2 и сдать письменную и устную части экзамена, недостаточно узнавать слова глазами — нужно понимать их на слух и уметь безошибочно прописывать по памяти.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                <Headphones className="h-4 w-4 text-red-600" aria-hidden="true" />
                1. На слух (Аудиодиктант)
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Диктор произносит польское слово и пример (обычно и медленно 0.78x). Запишите услышанное без подглядывания в текст.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setView({ mode: 'srs_session', drillMode: 'dictation' })
              }
              className="w-full rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              Запустить аудиодиктант →
            </button>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-950">
                <PenTool className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                2. Прописать (RU → PL)
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Перевод с русского на польский по памяти. Тренирует орфографию (rz/ż, ch/h, ą/ę, ś/ć) и защищает от восточнославянских калек.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setView({ mode: 'srs_session', drillMode: 'spelling' })
              }
              className="w-full rounded-xl bg-indigo-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
            >
              Тренировать правописание →
            </button>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50/40 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-red-950">
                <Brain className="h-4 w-4 text-red-600" aria-hidden="true" />
                3. В контексте (Морфология SRS)
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Двухступенчатое интервальное повторение: от узнавания слова до вставки нужного падежа или лица глагола в живую фразу.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setView({ mode: 'srs_session', drillMode: 'context' })
              }
              className="w-full rounded-xl bg-red-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-red-700"
            >
              Открыть морфологию SRS →
            </button>
          </div>
        </div>
      </div>

      {/* 2. Тематические пакеты расширения словаря */}
      <div className="editorial-card rounded-2xl border p-5 space-y-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            Тематические наборы слов для жизни в Польше ({getAllPackWords().length} слов с озвучкой)
          </h3>
          <p className="text-xs text-slate-500">
            Дополнительные лексические блоки сверх базовых уроков: числа и дни недели, покупки в супермаркете и пекарне, документы и ориентация в ужонде.
          </p>
        </div>

        <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {THEMATIC_VOCAB_PACKS.map((pack) => (
            <article
              key={pack.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg">{pack.iconEmoji}</span>
                  <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700 border border-slate-200">
                    Уровень {pack.level} • {pack.words.length} слов
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{pack.titleRu}</h4>
                <p className="text-xs text-slate-600">{pack.descriptionRu}</p>
                <p className="text-[11px] text-slate-500 pt-1 line-clamp-2">
                  Слова:{' '}
                  <span className="font-medium text-slate-700">
                    {pack.words.map((i) => i.pl).join(', ')}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setView({
                      mode: 'srs_session',
                      drillMode: 'dictation',
                      packId: pack.id,
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-slate-900 px-2.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                  На слух
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setView({
                      mode: 'srs_session',
                      drillMode: 'spelling',
                      packId: pack.id,
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                  Прописать
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 3. Личный словарь пользователя */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              ⭐ Мои личные слова ({customWords.length})
            </h3>
            <p className="text-xs text-slate-500">
              Услышали новое слово на работе, в магазине или в ужонде? Добавьте его сюда — оно получит польскую нейроозвучку (с откатом на Web Speech API), пример и попадёт в тренажёр диктанта, правописания и SRS.
            </p>
          </div>
          {customWords.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setView({
                    mode: 'srs_session',
                    drillMode: 'dictation',
                    packId: 'custom_words',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                Диктант по моим словам
              </button>
              <button
                type="button"
                onClick={() =>
                  setView({
                    mode: 'srs_session',
                    drillMode: 'spelling',
                    packId: 'custom_words',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                Прописать мои слова
              </button>
            </div>
          )}
        </div>

        <form
          onSubmit={handleAddCustomWord}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="custom-word-pl"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Слово или фраза по-польски *
              </label>
              <input
                ref={customWordPlRef}
                id="custom-word-pl"
                type="text"
                lang="pl"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                required
                value={newWordPl}
                onChange={(e) => setNewWordPl(e.target.value)}
                placeholder="Напр.: zaświadczenie / umowa najmu"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-red-600 focus:outline-hidden"
              />
            </div>
            <div>
              <label
                htmlFor="custom-word-ru"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Перевод на русский *
              </label>
              <input
                id="custom-word-ru"
                type="text"
                required
                value={newWordRu}
                onChange={(e) => setNewWordRu(e.target.value)}
                placeholder="Напр.: справка / договор аренды"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-red-600 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <PolishDiacriticBar
              onInsert={(ch) =>
                insertTextAtCursor(
                  customWordPlRef.current,
                  newWordPl,
                  ch,
                  setNewWordPl
                )
              }
              buttonClassName="h-7 w-7 rounded-md border border-slate-200 bg-white text-xs font-bold text-slate-800 hover:bg-red-50 hover:border-red-300"
            />
            <div className="flex flex-wrap items-center gap-2">
              {aiAvailable && (
                <button
                  type="button"
                  disabled={(!newWordPl.trim() && !newWordRu.trim()) || isEnriching}
                  onClick={() => void handleEnrichWithAi()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 disabled:opacity-45 transition-colors"
                >
                  {isEnriching ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {isEnriching ? 'AI заполняет...' : 'Заполнить через AI'}
                </button>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Добавить в мой словарь
              </button>
            </div>
          </div>

          {enrichError && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
              {enrichError}
            </p>
          )}

          {enrichedDraft && (
            <div className="rounded-xl border border-indigo-200 bg-white p-3.5 space-y-1.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-extrabold text-indigo-800">
                  ✨ Карточка заполнена через AI
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  [{enrichedDraft.pronunciationHint}]
                </span>
              </div>
              {enrichedDraft.governmentHint && (
                <p className="text-indigo-900 font-medium">
                  💡 {enrichedDraft.governmentHint}
                </p>
              )}
              <p className="text-slate-900 font-semibold">
                {enrichedDraft.examplePl}{' '}
                <span className="font-normal text-slate-600">
                  — {enrichedDraft.exampleRu}
                </span>
              </p>
            </div>
          )}
        </form>

        {customWords.length > 0 && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {customWords.map((cw) => (
              <div
                key={cw.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <p className="text-sm font-extrabold text-slate-900">{cw.pl}</p>
                    {cw.pronunciationHint && (
                      <span className="text-[11px] text-slate-400">
                        [{cw.pronunciationHint}]
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-emerald-800">{cw.ru}</p>
                  {cw.governmentHint && (
                    <p className="text-[11px] text-indigo-700">{cw.governmentHint}</p>
                  )}
                  {cw.examplePl && (
                    <p className="text-[11px] text-slate-600 pt-0.5">
                      {cw.examplePl}
                      {cw.exampleRu ? ` — ${cw.exampleRu}` : ''}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => playPolishAudio(undefined, cw.pl, false)}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 border border-red-200 hover:bg-red-100"
                    title="Озвучить по-польски"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Слушать
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCustomWord(cw.id)}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:text-red-600 hover:border-red-200"
                    title="Удалить слово"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Полный словарь курса и пакетов с поиском и пагинацией */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Полный словарь с нейроголосами ({displayedVocabItems.length} из {totalBuiltInWords} слов)
            </h2>
            <p className="text-xs text-slate-500">
              Ищите слова по-польски или по-русски, фильтруйте по темам и слушайте эталонное произношение.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setView({
                  mode: 'srs_session',
                  drillMode: 'dictation',
                  packId: vocabFilterSource,
                })
              }
              className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              На слух ({displayedVocabItems.length})
            </button>
            <button
              type="button"
              onClick={() =>
                setView({
                  mode: 'srs_session',
                  drillMode: 'spelling',
                  packId: vocabFilterSource,
                })
              }
              className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              Прописать ({displayedVocabItems.length})
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="search"
            value={vocabSearchQuery}
            onChange={(e) => {
              setVocabSearchQuery(e.target.value);
              setVisibleCount(VOCAB_PAGE_SIZE);
            }}
            placeholder="🔍 Поиск слова по-польски или по-русски (напр.: umowa, врач, sklep)..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs sm:text-sm text-slate-900 focus:border-red-600 focus:bg-white focus:outline-hidden"
          />
          <select
            value={vocabFilterSource}
            onChange={(e) => {
              setVocabFilterSource(e.target.value);
              setVisibleCount(VOCAB_PAGE_SIZE);
            }}
            aria-label="Фильтр словаря по набору"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800 focus:border-red-600 focus:outline-hidden"
          >
            <option value="all_course">
              🌐 Вся база курса и пакетов ({totalBuiltInWords} слова)
            </option>
            <option value="active_module">
              📦 Только текущий Модуль {activeModule.releaseNumber} ({activeModule.vocabulary.length} слов)
            </option>
            {THEMATIC_VOCAB_PACKS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.iconEmoji} [{p.level}] {p.titleRu} ({p.words.length} слов)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {visibleVocabItems.map((item, idx) => {
          const card = srsCards[item.id];
          // Apply content-visibility: auto only to off-screen below-the-fold cards per performance guidance
          const deferredVisibilityClass =
            idx >= 6
              ? '[content-visibility:auto] [contain-intrinsic-size:auto_220px]'
              : '';
          return (
            <article
              key={item.id}
              className={`rounded-2xl border border-slate-200 bg-white p-4 space-y-2 shadow-2xs ${deferredVisibilityClass}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {item.pl}
                  </h3>
                  <p className="text-xs font-mono text-slate-500">
                    [{item.pronunciationHint}]
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => playPolishAudio(item.audioUrl, item.pl, false)}
                  aria-label={`Прослушать ${item.pl}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 border border-red-200 hover:bg-red-100"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  Аудио
                </button>
              </div>

              <p className="text-sm font-semibold text-emerald-800">{item.ru}</p>

              {item.falseFriendWarning && (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-900">
                  ⚠️ {item.falseFriendWarning}
                </p>
              )}

              {item.governmentHint && (
                <p className="text-xs text-slate-600 font-medium">
                  📌 {item.governmentHint}
                </p>
              )}

              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 text-xs space-y-0.5">
                <p className="font-semibold text-slate-800">
                  «{item.examples[0]?.pl}»
                </p>
                <p className="text-slate-500">{item.examples[0]?.ru}</p>
              </div>

              <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                <span>
                  Статус SRS:{' '}
                  <strong className="text-slate-700">
                    {card?.stage === 'production'
                      ? 'Ступень 2 (Морфология)'
                      : 'Ступень 1 (Узнавание)'}
                  </strong>
                </span>
                <span>Интервал: {card?.intervalDays ?? 0} дн.</span>
              </div>
            </article>
          );
        })}
      </div>

      {remainingCount > 0 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + VOCAB_PAGE_SIZE)}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-50 shadow-2xs"
          >
            Показать ещё {Math.min(VOCAB_PAGE_SIZE, remainingCount)} (осталось{' '}
            {remainingCount})
          </button>
        </div>
      )}
    </section>
  );
}
