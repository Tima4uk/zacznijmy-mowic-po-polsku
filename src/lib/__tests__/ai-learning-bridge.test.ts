import { describe, expect, it } from 'vitest';
import {
  buildCustomWordFromAiCorrection,
  mapAiCorrectionToInterferenceTag,
} from '../ai-learning-bridge';

describe('ai-learning-bridge', () => {
  it('maps calque and register corrections to exact InterferenceTag values and skips non-calque categories', () => {
    expect(
      mapAiCorrectionToInterferenceTag({
        original: 'nie mam czas',
        corrected: 'nie mam czasu',
        explanationRu: 'После nie нужен родительный падеж (Dopełniacz).',
        category: 'calque',
      })
    ).toBe('ERR_GENITIVE_NEGATION');

    expect(
      mapAiCorrectionToInterferenceTag({
        original: 'ja z Białorusi',
        corrected: 'jestem z Białorusi',
        explanationRu: 'Нельзя опускать глагол być.',
        category: 'calque',
      })
    ).toBe('ERR_MISSING_COPULA_BYC');

    expect(
      mapAiCorrectionToInterferenceTag({
        original: 'nowy dywan w pokoju',
        corrected: 'nowa kanapa w pokoju',
        explanationRu: 'Ложный друг переводчика: dywan — это ковёр.',
        category: 'calque',
      })
    ).toBe('ERR_FALSE_FRIEND');

    expect(
      mapAiCorrectionToInterferenceTag({
        original: 'lekarze było',
        corrected: 'lekarze byli',
        explanationRu: 'Мужско-личный род (męskoosobowy).',
        category: 'calque',
      })
    ).toBe('ERR_MESKOOSOBOWY');

    expect(
      mapAiCorrectionToInterferenceTag({
        original: 'czekam ciebie',
        corrected: 'czekam na ciebie',
        explanationRu: 'Глагол czekać требует предлога na.',
        category: 'calque',
      })
    ).toBe('ERR_VERB_GOV');

    expect(
      mapAiCorrectionToInterferenceTag({
        original: 'Czy wy macie dokument?',
        corrected: 'Czy ma Pan dokument?',
        explanationRu: 'Вежливое обращение к одному человеку через Pan.',
        category: 'register',
      })
    ).toBe('ERR_POLITE_PLURAL');

    expect(
      mapAiCorrectionToInterferenceTag({
        original: 'Pomogę Pan',
        corrected: 'Pomogę Panu',
        explanationRu: 'Склонение слова Pan по падежам (Celownik → Panu).',
        category: 'register',
      })
    ).toBe('ERR_PAN_INFLECTION');

    expect(
      mapAiCorrectionToInterferenceTag({
        original: 'dobrzę',
        corrected: 'dobrze',
        explanationRu: 'На конце пишется e без хвостика.',
        category: 'orthography',
      })
    ).toBeNull();
  });

  it('builds a custom SRS card payload with cloze placeholder from context sentence or fallback prompt', () => {
    const withSentence = buildCustomWordFromAiCorrection({
      original: 'nie mam czas',
      corrected: 'nie mam czasu',
      explanationRu: 'После nie нужен Dopełniacz.',
      contextSentencePl: 'Szanowny Panie, niestety nie mam czasu w piątek. Pozdrawiam!',
    });

    expect(withSentence.pl).toBe('nie mam czasu');
    expect(withSentence.examplePl).toBe('Szanowny Panie, niestety nie mam czasu w piątek.');
    expect(withSentence.srsPromptSentence).toBe('Szanowny Panie, niestety {{0}} w piątek.');
    expect(withSentence.srsAcceptedAnswers).toEqual(['nie mam czasu']);

    const fallback = buildCustomWordFromAiCorrection({
      original: 'wniosek na kartę',
      corrected: 'wniosek o kartę',
      explanationRu: 'Предлог o + Biernik.',
    });

    expect(fallback.examplePl).toBe('wniosek o kartę');
    expect(fallback.srsPromptSentence).toBe('Исправьте «wniosek na kartę» → {{0}}');
    expect(fallback.srsAcceptedAnswers).toEqual(['wniosek o kartę']);
  });
});
