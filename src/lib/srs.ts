export type SrsStage = 'recognition' | 'production';

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

export interface SrsCardState {
  profileId: string;
  vocabId: string;
  moduleId: string;
  stage: SrsStage;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  dueTimestamp: number;
  lastReviewedAt?: number;
  lapses: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function createInitialSrsCard(
  vocabId: string,
  moduleId: string,
  profileId: string,
  now = Date.now()
): SrsCardState {
  return {
    profileId,
    vocabId,
    moduleId,
    stage: 'recognition', // Сначала Ступень 1: узнавание, затем Ступень 2: морфологический ввод в контексте
    intervalDays: 0,
    easeFactor: 2.5,
    repetitions: 0,
    dueTimestamp: now,
    lapses: 0,
  };
}

/**
 * Алгоритм интервального повторения с двухступенчатой прогрессией:
 * - На ступени 'recognition' после первого успешного ответа карточка переходит в 'production' (активный ввод в предложении).
 * - Слово считается вошедшим в Активный Словарь (Active Lexicon), когда stage === 'production' и intervalDays >= 14.
 */
export function scheduleNextReview(
  card: SrsCardState,
  rating: SrsRating,
  now = Date.now()
): SrsCardState {
  let { stage, intervalDays, easeFactor, repetitions, lapses } = card;

  if (rating === 'again') {
    repetitions = 0;
    intervalDays = 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    lapses += 1;
    return {
      ...card,
      stage,
      intervalDays,
      easeFactor,
      repetitions,
      lapses,
      lastReviewedAt: now,
      dueTimestamp: now + DAY_MS * 0.5, // повтор через 12 часов при ошибке
    };
  }

  // Если карточка была на этапе пассивного узнавания и отвечена верно — переводим на этап активной морфологии
  if (stage === 'recognition') {
    stage = 'production';
    repetitions = 1;
    intervalDays = rating === 'easy' ? 3 : 1;
    return {
      ...card,
      stage,
      intervalDays,
      easeFactor,
      repetitions,
      lastReviewedAt: now,
      dueTimestamp: now + intervalDays * DAY_MS,
    };
  }

  // Этап 'production' (Active Recall + Morphology)
  repetitions += 1;
  if (repetitions === 1) {
    intervalDays = 1;
  } else if (repetitions === 2) {
    intervalDays = 4;
  } else if (repetitions === 3) {
    intervalDays = 10;
  } else {
    const multiplier = rating === 'hard' ? 1.2 : rating === 'easy' ? easeFactor * 1.3 : easeFactor;
    intervalDays = Math.round(intervalDays * multiplier);
  }

  if (rating === 'hard') {
    easeFactor = Math.max(1.3, easeFactor - 0.15);
  } else if (rating === 'easy') {
    easeFactor = Math.min(3.0, easeFactor + 0.15);
  }

  return {
    ...card,
    stage,
    intervalDays,
    easeFactor,
    repetitions,
    lastReviewedAt: now,
    dueTimestamp: now + intervalDays * DAY_MS,
  };
}

export function isActiveLexiconMastered(card: SrsCardState): boolean {
  return card.stage === 'production' && card.intervalDays >= 14;
}

export const LEECH_LAPSE_THRESHOLD = 3;

export function isLeechCard(card?: SrsCardState): boolean {
  return Boolean(card && card.lapses >= LEECH_LAPSE_THRESHOLD);
}

/**
 * Возвращает true, если ученик уже хотя бы раз сталкивался с карточкой:
 * либо успешно повторял (repetitions > 0), либо ошибался (lapses > 0), либо есть lastReviewedAt.
 * Важно: при ошибке ('again') repetitions сбрасывается в 0, но карточка остаётся изученной!
 */
export function isCardReviewed(card: SrsCardState): boolean {
  return (
    card.repetitions > 0 ||
    card.lapses > 0 ||
    typeof card.lastReviewedAt === 'number'
  );
}

function compareDueCards(
  a: { card: SrsCardState; dueTimestamp: number },
  b: { card: SrsCardState; dueTimestamp: number }
): number {
  const aLapsed = a.card.lapses > 0 && a.card.repetitions === 0 ? 1 : 0;
  const bLapsed = b.card.lapses > 0 && b.card.repetitions === 0 ? 1 : 0;
  if (aLapsed !== bLapsed) {
    return bLapsed - aLapsed;
  }
  return a.dueTimestamp - b.dueTimestamp;
}

/**
 * Сортирует слова по приоритету интервального повторения:
 * 1) просроченные изученные (isCardReviewed && dueTimestamp <= now: сначала забытые с lapses > 0, затем самые давние);
 * 2) ещё не встречавшиеся (!isCardReviewed) в исходном порядке;
 * 3) запланированные на будущее (isCardReviewed && dueTimestamp > now, сначала ближайшие).
 */
export function sortVocabBySrsPriority<T extends { id: string }>(
  items: readonly T[],
  srsCards: Record<string, SrsCardState>,
  now = Date.now()
): T[] {
  const due: Array<{ item: T; card: SrsCardState; dueTimestamp: number }> = [];
  const unseen: T[] = [];
  const upcoming: Array<{ item: T; dueTimestamp: number }> = [];

  for (const item of items) {
    const card = srsCards[item.id];
    if (!card || !isCardReviewed(card)) {
      unseen.push(item);
    } else if (card.dueTimestamp <= now) {
      due.push({ item, card, dueTimestamp: card.dueTimestamp });
    } else {
      upcoming.push({ item, dueTimestamp: card.dueTimestamp });
    }
  }

  due.sort(compareDueCards);
  upcoming.sort((a, b) => a.dueTimestamp - b.dueTimestamp);

  return [
    ...due.map((entry) => entry.item),
    ...unseen,
    ...upcoming.map((entry) => entry.item),
  ];
}

/**
 * Возвращает только просматривавшиеся карточки (isCardReviewed), у которых уже наступил срок повторения,
 * отсортированные: сначала проблемные (lapses > 0 && repetitions === 0), затем от самых просроченных к более свежим.
 */
export function filterDueVocabItems<T extends { id: string }>(
  items: readonly T[],
  srsCards: Record<string, SrsCardState>,
  now = Date.now()
): T[] {
  const due: Array<{ item: T; card: SrsCardState; dueTimestamp: number }> = [];
  for (const item of items) {
    const card = srsCards[item.id];
    if (card && isCardReviewed(card) && card.dueTimestamp <= now) {
      due.push({ item, card, dueTimestamp: card.dueTimestamp });
    }
  }
  due.sort(compareDueCards);
  return due.map((entry) => entry.item);
}
