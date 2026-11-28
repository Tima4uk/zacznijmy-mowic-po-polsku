import { InterferenceRule, InterferenceTag } from '@/types/curriculum';
import { ExamCheckpoint, SpeakingTask, WritingTask } from '@/types/exam';
import { INTERFERENCE_TAG_META } from '@/lib/adaptive';
import { stripPolishDiacritics } from '@/lib/validator';

export const EXAM_INTERFERENCE_RULES: InterferenceRule[] = [
  {
    patternRegex: '(?:^|[\\s,.;:!?()«»"])pracow(?:am|asz|a)(?=$|[\\s,.;:!?()«»"])',
    tag: 'ERR_VERB_GOV',
    feedbackRu:
      'Глаголы на -ować меняют суффикс на -uj-: pracuję, pracujesz, pracuje (не «pracowam» / «pracowa»).',
  },
  {
    patternRegex:
      '(?:^|[\\s,.;:!?()«»"])(?:jestem|jesteś|jest)\\s+(?:programista|lekarz|inżynier|student|nauczyciel|polak|białorusin|ukrainiec|kierowca|sprzedawca)(?=$|[\\s,.;:!?()«»"])',
    tag: 'ERR_VERB_GOV',
    feedbackRu:
      'После być + профессия / национальность нужен Narzędnik (-em / -ą): jestem programistą, jestem lekarzem, jestem Białorusinem.',
  },
  {
    patternRegex:
      '(?:^|[\\s,.;:!?()«»"])czy\\s+wy\\s+(?:macie|możecie|wiecie|pracujecie|jesteście)(?=$|[\\s,.;:!?()«»"])',
    tag: 'ERR_POLITE_PLURAL',
    feedbackRu:
      'Вежливое обращение к одному человеку — только Pan / Pani + 3-е лицо ед. ч. (Czy ma Pan/Pani...?), а не «wy».',
  },
  {
    patternRegex:
      '(?:^|[\\s,.;:!?()«»"])nie\\s+(?:mam|ma|mamy)\\s+(?:czas|woda|praca|bilet|paragon|umowa|problem|pieniądz)(?=$|[\\s,.;:!?()«»"])',
    tag: 'ERR_GENITIVE_NEGATION',
    feedbackRu:
      'После отрицания «nie» прямое дополнение переходит в Dopełniacz: nie mam czasu, wody, pracy, biletu, paragonu.',
  },
  {
    patternRegex: '(?:^|[\\s,.;:!?()«»"])na\\s+(?:dywanie|zawodzie)(?=$|[\\s,.;:!?()«»"])',
    tag: 'ERR_FALSE_FRIEND',
    feedbackRu:
      'Ложные друзья! «На диване» = na kanapie (dywan = ковёр), «на заводе» = w fabryce / w zakładzie (zawód = профессия).',
  },
  {
    patternRegex:
      '(?:^|[\\s,.;:!?()«»"])dziękuj[ęe]\\s+dla\\s+(?:pana|pani|ciebie)(?=$|[\\s,.;:!?()«»"])',
    tag: 'ERR_VERB_GOV',
    feedbackRu:
      'После dziękować предлог «dla» не ставится: dziękuję Panu / Pani (Celownik) или dziękuję za + Biernik.',
  },
  {
    patternRegex:
      '(?:^|[\\s,.;:!?()«»"])(?:on|ona|pan|pani)\\s+(?:mówit|pracujet|czytat|mieszkat|kupujet|rozumiet)(?=$|[\\s,.;:!?()«»"])',
    tag: 'ERR_VERB_GOV',
    feedbackRu:
      'В польском 3-м лице ед. ч. на конце гласная (-i/-y/-e/-a) БЕЗ русской буквы «т»: mówi, pracuje, czyta.',
  },
  {
    patternRegex:
      '(?:^|[\\s,.;:!?()«»"])(?:ja|ty)\\s+z\\s+(?:białorusi|polski|ukrainy|mińska|warszawy)(?=$|[\\s,.;:!?()«»"])',
    tag: 'ERR_MISSING_COPULA_BYC',
    feedbackRu:
      'Не опускайте глагол-связку być: Jestem z Białorusi / Jesteś z Polski.',
  },
];

export interface CheckpointResult {
  id: string;
  labelRu: string;
  hintPl: string;
  passed: boolean;
  source: 'auto' | 'manual' | 'none';
  matchedText?: string;
}

export interface CaughtCalque {
  tag: InterferenceTag;
  matchedText: string;
  labelRu: string;
  feedbackRu: string;
}

export interface TranscriptSegment {
  text: string;
  kind: 'plain' | 'goal' | 'calque';
  tooltipRu?: string;
}

export interface SpeakingEvaluationSummary {
  wordCount: number;
  durationSec: number;
  wpm: number;
  meetsMinWords: boolean;
  checkpointResults: CheckpointResult[];
  passedCheckpointsCount: number;
  totalCheckpointsCount: number;
  caughtCalques: CaughtCalque[];
  scorePercent: number;
  passed: boolean;
  transcriptSegments: TranscriptSegment[];
  feedbackRu: string;
}

export interface WritingEvaluationSummary {
  wordCount: number;
  wordRangeStatus: 'too_short' | 'optimal' | 'too_long';
  checkpointResults: CheckpointResult[];
  passedCheckpointsCount: number;
  totalCheckpointsCount: number;
  caughtCalques: CaughtCalque[];
  hasPolishDiacritics: boolean;
  scorePercent: number;
  passed: boolean;
  feedbackRu: string;
}

export function countPolishWords(text: string): number {
  const cleaned = text
    .trim()
    .replace(/[.,!?;:—\-()"«»„”…/\\[\]{}]/g, ' ')
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

function matchCheckpointPattern(
  textLower: string,
  strippedLower: string,
  pattern: string
): string | null {
  try {
    const exactRe = new RegExp(pattern, 'i');
    const exactMatch = textLower.match(exactRe);
    if (exactMatch?.[0]) {
      return exactMatch[0].trim();
    }
  } catch {
    // Ignore malformed regex safely
  }

  try {
    const strippedPattern = stripPolishDiacritics(pattern);
    const softRe = new RegExp(strippedPattern, 'i');
    const softMatch = strippedLower.match(softRe);
    if (softMatch?.[0]) {
      return softMatch[0].trim();
    }
  } catch {
    // Ignore malformed regex safely
  }

  return null;
}

export function evaluateCheckpoints(
  checkpoints: readonly ExamCheckpoint[],
  text: string,
  manualCheckedIds: readonly string[] = []
): CheckpointResult[] {
  const textLower = text.toLowerCase();
  const strippedLower = stripPolishDiacritics(textLower);
  const manualSet = new Set(manualCheckedIds);

  return checkpoints.map((cp) => {
    let matchedText: string | undefined;
    for (const pattern of cp.patterns) {
      const m = matchCheckpointPattern(textLower, strippedLower, pattern);
      if (m) {
        matchedText = m;
        break;
      }
    }

    if (matchedText) {
      return {
        id: cp.id,
        labelRu: cp.labelRu,
        hintPl: cp.hintPl,
        passed: true,
        source: 'auto',
        matchedText,
      };
    }

    if (manualSet.has(cp.id)) {
      return {
        id: cp.id,
        labelRu: cp.labelRu,
        hintPl: cp.hintPl,
        passed: true,
        source: 'manual',
      };
    }

    return {
      id: cp.id,
      labelRu: cp.labelRu,
      hintPl: cp.hintPl,
      passed: false,
      source: 'none',
    };
  });
}

export function detectExamCalques(text: string): CaughtCalque[] {
  const normalized = text.toLowerCase();
  const found: CaughtCalque[] = [];
  const seen = new Set<string>();

  for (const rule of EXAM_INTERFERENCE_RULES) {
    try {
      const re = new RegExp(rule.patternRegex, 'gi');
      let m: RegExpExecArray | null;
      while ((m = re.exec(normalized)) !== null) {
        const snippet = m[0].trim();
        if (!snippet) continue;
        const key = `${rule.tag}:${snippet}`;
        if (seen.has(key)) continue;
        seen.add(key);
        found.push({
          tag: rule.tag,
          matchedText: snippet,
          labelRu: INTERFERENCE_TAG_META[rule.tag].labelRu,
          feedbackRu: rule.feedbackRu,
        });
      }
    } catch {
      // Ignore invalid regex
    }
  }

  return found;
}

export function buildTranscriptSegments(
  transcript: string,
  checkpoints: readonly ExamCheckpoint[],
  caughtCalques: readonly CaughtCalque[]
): TranscriptSegment[] {
  const raw = transcript.trim();
  if (!raw) return [];

  const spans: Array<{
    start: number;
    end: number;
    kind: 'goal' | 'calque';
    tooltipRu?: string;
  }> = [];

  // 1. Calque spans take highest priority
  for (const calque of caughtCalques) {
    const escaped = calque.matchedText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(escaped, 'gi');
    let m: RegExpExecArray | null;
    while ((m = re.exec(raw)) !== null) {
      spans.push({
        start: m.index,
        end: m.index + m[0].length,
        kind: 'calque',
        tooltipRu: calque.feedbackRu,
      });
    }
  }

  // 2. Goal checkpoint spans
  for (const cp of checkpoints) {
    for (const pattern of cp.patterns) {
      try {
        const re = new RegExp(pattern, 'gi');
        const m = re.exec(raw);
        if (m && m[0].trim().length > 0) {
          spans.push({
            start: m.index,
            end: m.index + m[0].length,
            kind: 'goal',
            tooltipRu: cp.labelRu,
          });
          break;
        }
      } catch {
        // Ignore invalid pattern
      }
    }
  }

  if (spans.length === 0) {
    return [{ text: raw, kind: 'plain' }];
  }

  spans.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    if (a.kind !== b.kind) return a.kind === 'calque' ? -1 : 1;
    return b.end - a.end;
  });

  const merged: typeof spans = [];
  for (const sp of spans) {
    const prev = merged[merged.length - 1];
    if (!prev || sp.start >= prev.end) {
      merged.push(sp);
    }
  }

  const segments: TranscriptSegment[] = [];
  let cursor = 0;
  for (const sp of merged) {
    if (sp.start > cursor) {
      segments.push({ text: raw.slice(cursor, sp.start), kind: 'plain' });
    }
    segments.push({
      text: raw.slice(sp.start, sp.end),
      kind: sp.kind,
      tooltipRu: sp.tooltipRu,
    });
    cursor = sp.end;
  }
  if (cursor < raw.length) {
    segments.push({ text: raw.slice(cursor), kind: 'plain' });
  }

  return segments;
}

/**
 * Оценивает устный ответ для экзаменационного тренажёра Mówienie (A1–B1):
 * проверяет чек-лист коммуникативных целей, темп речи, минимальный объём слов и кальки.
 */
export function evaluateSpeakingResponse(params: {
  task: SpeakingTask;
  transcript: string;
  durationSec: number;
  manualCheckedIds?: readonly string[];
}): SpeakingEvaluationSummary {
  const { task, transcript, durationSec, manualCheckedIds = [] } = params;
  const wordCount = countPolishWords(transcript);
  const effectiveDuration = Math.max(0, Math.round(durationSec));
  const wpm =
    effectiveDuration >= 5 && wordCount > 0
      ? Math.round((wordCount / effectiveDuration) * 60)
      : 0;

  const checkpointResults = evaluateCheckpoints(
    task.checkpoints,
    transcript,
    manualCheckedIds
  );
  const passedCheckpointsCount = checkpointResults.filter((c) => c.passed).length;
  const totalCheckpointsCount = Math.max(1, task.checkpoints.length);
  const caughtCalques = detectExamCalques(transcript);

  const isManualOnly = wordCount === 0 && manualCheckedIds.length > 0;
  const meetsMinWords = isManualOnly || wordCount >= task.minWords;

  const checkpointScore = (passedCheckpointsCount / totalCheckpointsCount) * 80;
  const volumeScore = isManualOnly
    ? 20
    : Math.min(20, Math.round((wordCount / Math.max(1, task.minWords)) * 20));
  const calquePenalty = caughtCalques.length * 10;
  const scorePercent = Math.max(
    0,
    Math.min(100, Math.round(checkpointScore + volumeScore - calquePenalty))
  );

  const passed = scorePercent >= 70 && passedCheckpointsCount >= Math.ceil(totalCheckpointsCount * 0.6);

  let feedbackRu: string;
  if (isManualOnly) {
    feedbackRu =
      passedCheckpointsCount === totalCheckpointsCount
        ? 'Отлично! Вы подтвердили выполнение всех коммуникативных задач при самопроверке.'
        : `Вы отметили ${passedCheckpointsCount} из ${totalCheckpointsCount} пунктов. Послушайте эталон и попробуйте дополнить упущенные пункты.`;
  } else if (wordCount === 0) {
    feedbackRu =
      'Транскрипт пуст. Вы можете прослушать свою аудиозапись, отметить выполненные пункты вручную или записать ответ ещё раз.';
  } else if (passed && caughtCalques.length === 0) {
    feedbackRu = meetsMinWords
      ? 'Отличный экзаменационный ответ! Все основные задачи закрыты, объём и темп уверенные.'
      : `Задачи выполнены, но объём (${wordCount} сл.) чуть ниже ориентира (${task.minWords} сл.). Попробуйте развернуть аргументы.`;
  } else if (caughtCalques.length > 0) {
    feedbackRu = `Найдены типичные кальки (${caughtCalques.length}). Исправьте выделенные красным места и перезапишите фразу для закрепления.`;
  } else {
    feedbackRu = `Закрыто ${passedCheckpointsCount} из ${totalCheckpointsCount} пунктов чек-листа (${wordCount} из ${task.minWords} мин. слов). Обратите внимание на подсказки и попробуйте ещё раз.`;
  }

  return {
    wordCount,
    durationSec: effectiveDuration,
    wpm,
    meetsMinWords,
    checkpointResults,
    passedCheckpointsCount,
    totalCheckpointsCount,
    caughtCalques,
    scorePercent,
    passed,
    transcriptSegments: buildTranscriptSegments(
      transcript,
      task.checkpoints,
      caughtCalques
    ),
    feedbackRu,
  };
}

/**
 * Оценивает короткую письменную работу формата B1 (e-mail, ogłoszenie, zaproszenie).
 */
export function evaluateWritingResponse(params: {
  task: WritingTask;
  text: string;
}): WritingEvaluationSummary {
  const { task, text } = params;
  const trimmed = text.trim();
  const wordCount = countPolishWords(trimmed);

  const wordRangeStatus: WritingEvaluationSummary['wordRangeStatus'] =
    wordCount < task.minWords
      ? 'too_short'
      : wordCount > task.maxWords
      ? 'too_long'
      : 'optimal';

  const checkpointResults = evaluateCheckpoints(task.checkpoints, trimmed);
  const passedCheckpointsCount = checkpointResults.filter((c) => c.passed).length;
  const totalCheckpointsCount = Math.max(1, task.checkpoints.length);
  const caughtCalques = detectExamCalques(trimmed);
  const hasPolishDiacritics = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(trimmed);

  const checkpointScore = (passedCheckpointsCount / totalCheckpointsCount) * 75;
  const lengthScore =
    wordRangeStatus === 'optimal'
      ? 25
      : wordRangeStatus === 'too_long'
      ? 18
      : Math.min(20, Math.round((wordCount / Math.max(1, task.minWords)) * 20));
  const calquePenalty = caughtCalques.length * 10;

  const scorePercent = Math.max(
    0,
    Math.min(100, Math.round(checkpointScore + lengthScore - calquePenalty))
  );

  const passed =
    scorePercent >= 70 &&
    passedCheckpointsCount >= Math.ceil(totalCheckpointsCount * 0.75) &&
    wordCount >= Math.max(10, Math.floor(task.minWords * 0.75));

  let feedbackRu: string;
  if (wordCount === 0) {
    feedbackRu = 'Введите текст работы по-польски, чтобы получить разбор по критериям B1.';
  } else if (caughtCalques.length > 0) {
    feedbackRu = `Текст проверен, но обнаружены кальки (${caughtCalques.length}). Исправьте ошибки ниже — они также сохранятся в «Радар калек».`;
  } else if (wordRangeStatus === 'too_short') {
    feedbackRu = `Закрыто ${passedCheckpointsCount} из ${totalCheckpointsCount} пунктов, но текст коротковат (${wordCount} сл. при минимуме ${task.minWords}). Добавьте детали.`;
  } else if (passed) {
    feedbackRu =
      hasPolishDiacritics
        ? 'Отличная письменная работа формата B1! Обязательные элементы и объём в норме.'
        : 'Структура и объём отличные, но не хватает польских диакритических букв (ą, ę, ł, ó, ś, ż...) — добавьте их через панель снизу.';
  } else {
    feedbackRu = `Пока закрыто ${passedCheckpointsCount} из ${totalCheckpointsCount} обязательных элементов. Проверьте подсказки чек-листа и попробуйте дополнить письмо.`;
  }

  return {
    wordCount,
    wordRangeStatus,
    checkpointResults,
    passedCheckpointsCount,
    totalCheckpointsCount,
    caughtCalques,
    hasPolishDiacritics,
    scorePercent,
    passed,
    feedbackRu,
  };
}
