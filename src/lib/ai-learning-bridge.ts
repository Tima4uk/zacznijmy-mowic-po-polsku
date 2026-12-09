import { AiCorrection } from '@/lib/ai-client';
import { InterferenceTag } from '@/types/curriculum';

export function mapAiCorrectionToInterferenceTag(
  correction: Pick<
    AiCorrection,
    'original' | 'corrected' | 'explanationRu' | 'category'
  >
): InterferenceTag | null {
  const haystack =
    `${correction.original} ${correction.corrected} ${correction.explanationRu}`.toLowerCase();

  if (correction.category === 'register') {
    return /panu|pana|падеж|склон/i.test(haystack)
      ? 'ERR_PAN_INFLECTION'
      : 'ERR_POLITE_PLURAL';
  }

  if (correction.category === 'calque') {
    if (/\bnie\s+\w+|dopełniacz|родительн|отрицан/i.test(haystack)) {
      return 'ERR_GENITIVE_NEGATION';
    }
    if (/\bbyć\b|jestem|связк|пропуск глагол/i.test(haystack)) {
      return 'ERR_MISSING_COPULA_BYC';
    }
    if (/sklep|dywan|jutro|pensja|zawód|ложн/i.test(haystack)) {
      return 'ERR_FALSE_FRIEND';
    }
    if (/męskoosobow|мужско-личн/i.test(haystack)) {
      return 'ERR_MESKOOSOBOWY';
    }
    return 'ERR_VERB_GOV';
  }

  return null;
}

function truncateText(text: string, maxLen: number): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, maxLen - 1).trimEnd()}…`;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractContextSentence(
  contextSentencePl: string | undefined,
  pl: string
): string {
  if (!contextSentencePl || !contextSentencePl.trim()) return pl;
  const sentences = contextSentencePl
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const needle = pl.toLowerCase();
  const match = sentences.find((s) => s.toLowerCase().includes(needle));
  return match || pl;
}

export function buildCustomWordFromAiCorrection(params: {
  original?: string;
  corrected: string;
  explanationRu?: string;
  contextSentencePl?: string;
}): {
  pl: string;
  ru: string;
  governmentHint?: string;
  examplePl: string;
  exampleRu?: string;
  srsPromptSentence: string;
  srsAcceptedAnswers: string[];
} {
  const pl = params.corrected.trim();
  const original = params.original?.trim();
  const explanation = params.explanationRu?.trim();

  let ru: string;
  if (original && explanation) {
    ru = truncateText(`Правильно вместо «${original}»: ${explanation}`, 140);
  } else if (explanation) {
    ru = truncateText(explanation, 140);
  } else if (original) {
    ru = truncateText(`Правильный вариант вместо «${original}»`, 140);
  } else {
    ru = 'Фраза из AI-разбора';
  }

  const examplePl = extractContextSentence(params.contextSentencePl, pl);
  let srsPromptSentence: string;
  const ciMatch = new RegExp(escapeRegExp(pl), 'i').exec(examplePl);
  if (ciMatch && examplePl.length > pl.length) {
    srsPromptSentence =
      examplePl.slice(0, ciMatch.index) +
      '{{0}}' +
      examplePl.slice(ciMatch.index + ciMatch[0].length);
  } else if (original) {
    srsPromptSentence = `Исправьте «${original}» → {{0}}`;
  } else {
    srsPromptSentence = 'Запишите естественную польскую фразу: {{0}}';
  }

  return {
    pl,
    ru,
    governmentHint: explanation || undefined,
    examplePl,
    exampleRu: explanation || undefined,
    srsPromptSentence,
    srsAcceptedAnswers: [pl],
  };
}
