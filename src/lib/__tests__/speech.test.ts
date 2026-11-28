import { describe, it, expect } from 'vitest';
import {
  evaluatePolishSpeech,
  pickBestSpeechEvaluation,
} from '../speech';

describe('Движок оценки польского произношения (speech.ts)', () => {
  it('1. Ставит 100% и excellent при точном совпадении польской фразы (игнорируя пунктуацию и регистр)', () => {
    const res = evaluatePolishSpeech(
      'Dzień dobry! Chcę złożyć wniosek o numer PESEL.',
      'dzień dobry chcę złożyć wniosek o numer pesel'
    );

    expect(res.scorePercent).toBe(100);
    expect(res.status).toBe('excellent');
    expect(res.wordResults.every((w) => w.match === 'exact')).toBe(true);
  });

  it('2. Засчитывает фонетически близкие слова с расхождением в диакритике/1 букве как close', () => {
    const res = evaluatePolishSpeech(
      'Poproszę bilet normalny do Krakowa',
      'poprosze bilet normalny do krakowa'
    );

    expect(res.scorePercent).toBeGreaterThanOrEqual(85);
    expect(res.status).toBe('excellent');
    expect(res.wordResults[0].match).toBe('close');
    expect(res.wordResults[1].match).toBe('exact');
  });

  it('3. Не сбивает выравнивание остальных слов, если ученик пропустил одно слово в середине фразы', () => {
    const res = evaluatePolishSpeech(
      'Mieszkam w Polsce we Wrocławiu',
      'Mieszkam Polsce we Wrocławiu'
    );

    expect(res.wordResults.map((w) => w.match)).toEqual([
      'exact',
      'missed',
      'exact',
      'exact',
      'exact',
    ]);
    expect(res.scorePercent).toBe(80);
    expect(res.status).toBe('good');
  });

  it('4. Возвращает 0%, status="retry" и фонетическую подсказку при пустом или нерелевантном распознавании', () => {
    const emptyRes = evaluatePolishSpeech('Dziękuję bardzo', '');
    expect(emptyRes.scorePercent).toBe(0);
    expect(emptyRes.status).toBe('retry');

    const badRes = evaluatePolishSpeech(
      'Przepraszam, nie rozumiem',
      'jestem w domu'
    );
    expect(badRes.scorePercent).toBe(0);
    expect(badRes.status).toBe('retry');
    expect(badRes.feedbackRu).toContain('Przepraszam');
    expect(badRes.feedbackRu).toContain('sz, cz, rz, ż');
  });

  it('5. Выбирает лучшую гипотезу из массива alternatives (pickBestSpeechEvaluation)', () => {
    const res = pickBestSpeechEvaluation('Jestem Białorusinem i programistą', [
      'jestem z białorusi',
      'jestem białorusinem i programistą',
      'jestem programista',
    ]);

    expect(res.scorePercent).toBe(100);
    expect(res.status).toBe('excellent');
    expect(res.transcript).toBe('jestem białorusinem i programistą');
  });
});
