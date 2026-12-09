import { describe, it, expect } from 'vitest';
import {
  createInitialSrsCard,
  scheduleNextReview,
  isActiveLexiconMastered,
  isCardReviewed,
  isLeechCard,
  LEECH_LAPSE_THRESHOLD,
  sortVocabBySrsPriority,
  filterDueVocabItems,
} from '../srs';

describe('SRS Scheduler', () => {
  it('promotes card from recognition to production on first good review', () => {
    const initial = createInitialSrsCard('voc-a0-01', 'mod-a0-01', 'prof-test', 1000);
    expect(initial.stage).toBe('recognition');
    expect(isCardReviewed(initial)).toBe(false);

    const afterFirst = scheduleNextReview(initial, 'good', 2000);
    expect(afterFirst.stage).toBe('production');
    expect(afterFirst.intervalDays).toBe(1);
    expect(isCardReviewed(afterFirst)).toBe(true);
  });

  it('grows intervals in production stage and marks active lexicon mastery at >= 14 days', () => {
    let card = createInitialSrsCard('voc-a0-04', 'mod-a0-01', 'prof-test', 0);
    card = scheduleNextReview(card, 'good', 1000); // -> production, 1d
    card = scheduleNextReview(card, 'good', 2000); // rep 2 -> 4d
    card = scheduleNextReview(card, 'good', 3000); // rep 3 -> 10d
    expect(isActiveLexiconMastered(card)).toBe(false);

    card = scheduleNextReview(card, 'good', 4000); // rep 4 -> 25d
    expect(card.intervalDays).toBeGreaterThanOrEqual(14);
    expect(isActiveLexiconMastered(card)).toBe(true);
  });

  it('orders vocab into due reviewed (lapsed first) -> unseen -> future reviewed without mutating unseen order', () => {
    const now = 1_000_000;
    const items = [
      { id: 'future-far' },
      { id: 'unseen-1' },
      { id: 'due-newer' },
      { id: 'unseen-2' },
      { id: 'due-oldest' },
      { id: 'lapsed-due' },
      { id: 'future-near' },
    ];
    const cards = {
      'future-far': { ...createInitialSrsCard('future-far', 'm', 'p', 0), repetitions: 2, dueTimestamp: now + 50_000 },
      'unseen-1': { ...createInitialSrsCard('unseen-1', 'm', 'p', 0), repetitions: 0, dueTimestamp: 0 },
      'due-newer': { ...createInitialSrsCard('due-newer', 'm', 'p', 0), repetitions: 1, dueTimestamp: now - 100 },
      'due-oldest': { ...createInitialSrsCard('due-oldest', 'm', 'p', 0), repetitions: 3, dueTimestamp: now - 5_000 },
      'lapsed-due': {
        ...createInitialSrsCard('lapsed-due', 'm', 'p', 0),
        repetitions: 0,
        lapses: 1,
        lastReviewedAt: now - 50_000,
        dueTimestamp: now - 50,
      },
      'future-near': { ...createInitialSrsCard('future-near', 'm', 'p', 0), repetitions: 1, dueTimestamp: now + 500 },
    };

    const sorted = sortVocabBySrsPriority(items, cards, now);
    expect(sorted.map((x) => x.id)).toEqual([
      'lapsed-due',
      'due-oldest',
      'due-newer',
      'unseen-1',
      'unseen-2',
      'future-near',
      'future-far',
    ]);

    const onlyDue = filterDueVocabItems(items, cards, now);
    expect(onlyDue.map((x) => x.id)).toEqual(['lapsed-due', 'due-oldest', 'due-newer']);
  });

  it('keeps an again-rated lapsed card due after 12h instead of treating it as unseen', () => {
    const t0 = 10_000;
    const initial = createInitialSrsCard('voc-again', 'mod-a0-01', 'p1', t0);
    const failed = scheduleNextReview(initial, 'again', t0);
    expect(failed.repetitions).toBe(0);
    expect(failed.lapses).toBe(1);
    expect(isCardReviewed(failed)).toBe(true);

    // До истечения 12ч карточка запланирована в будущем (upcoming)
    expect(filterDueVocabItems([{ id: 'voc-again' }], { 'voc-again': failed }, t0 + 1000)).toEqual([]);

    // После 12ч карточка снова попадает в просроченные к повторению
    const after12h = failed.dueTimestamp + 1;
    expect(filterDueVocabItems([{ id: 'voc-again' }], { 'voc-again': failed }, after12h)).toEqual([
      { id: 'voc-again' },
    ]);
  });

  it('detects leech cards when lapses reach LEECH_LAPSE_THRESHOLD', () => {
    expect(LEECH_LAPSE_THRESHOLD).toBe(3);
    expect(isLeechCard(undefined)).toBe(false);

    const card = createInitialSrsCard('voc-hard', 'mod-a1-03', 'p1', 1000);
    expect(isLeechCard({ ...card, lapses: 2 })).toBe(false);
    expect(isLeechCard({ ...card, lapses: 3 })).toBe(true);
    expect(isLeechCard({ ...card, lapses: 5 })).toBe(true);
  });
});
