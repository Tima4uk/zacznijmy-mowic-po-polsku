import { describe, it, expect } from 'vitest';
import {
  INTERFERENCE_TAG_META,
  SKILL_META,
  SKILL_ORDER,
  findExerciseById,
  selectWeakSpotExercises,
  countWeakSpotCandidates,
  computeSkillRadar,
  estimateLessonMinutes,
} from '../adaptive';
import { resolvePolishAltShortcut } from '@/components/PolishDiacriticBar';
import { InterferenceTag } from '@/types/curriculum';
import { ExerciseStatRecord, InterferenceErrorLog } from '@/lib/db';

describe('Адаптивный движок: работа над ошибками и радар 6 навыков (adaptive.ts)', () => {
  it('1. Содержит человекочитаемые описания для всех 7 тегов интерференции и всех 6 навыков', () => {
    const allTags: InterferenceTag[] = [
      'ERR_POLITE_PLURAL',
      'ERR_MISSING_COPULA_BYC',
      'ERR_FALSE_FRIEND',
      'ERR_VERB_GOV',
      'ERR_GENITIVE_NEGATION',
      'ERR_MESKOOSOBOWY',
      'ERR_PAN_INFLECTION',
    ];
    for (const tag of allTags) {
      expect(INTERFERENCE_TAG_META[tag].labelRu.length).toBeGreaterThan(5);
      expect(INTERFERENCE_TAG_META[tag].tipRu.length).toBeGreaterThan(10);
    }

    expect(SKILL_ORDER).toHaveLength(6);
    for (const skill of SKILL_ORDER) {
      expect(SKILL_META[skill].labelRu.length).toBeGreaterThan(2);
      expect(SKILL_META[skill].shortLabelRu.length).toBeGreaterThan(2);
    }
  });

  it('2. Находит упражнения по ID в уроках, квестах и итоговых тестах', () => {
    const lessonEx = findExerciseById('ex-a0-01-1-1');
    expect(lessonEx).not.toBeNull();
    expect(lessonEx?.moduleId).toBe('mod-a0-01');
    expect(lessonEx?.sourceLabelRu).toContain('Урок');

    const questEx = findExerciseById('ex-q-1');
    expect(questEx).not.toBeNull();
    expect(questEx?.sourceLabelRu).toContain('Миссия');

    const testEx = findExerciseById('ft-a1-01-2');
    expect(testEx).not.toBeNull();
    expect(testEx?.moduleId).toBe('mod-a1-01');
    expect(testEx?.sourceLabelRu).toBe('Итоговый тест');

    expect(findExerciseById('non-existent-exercise')).toBeNull();
  });

  it('3. Формирует очередь слабых мест с дедупликацией, фильтрацией закрытых ошибок и сортировкой', () => {
    const exerciseStats: Record<string, ExerciseStatRecord> = {
      'ex-a0-01-1-1': {
        profileId: 'p1',
        exerciseId: 'ex-a0-01-1-1',
        moduleId: 'mod-a0-01',
        skill: 'grammar',
        grammarTag: 'Verb: być',
        attempts: 3,
        firstTryCorrect: 1,
        wrongCount: 2,
        lastAttemptAt: 5000,
        lastWrongAt: 2000,
        needsReview: true,
      },
      // Отработано верно (needsReview=false) -> даже при старом interferenceLog не должно возвращаться
      'ex-a0-01-2-1': {
        profileId: 'p1',
        exerciseId: 'ex-a0-01-2-1',
        moduleId: 'mod-a0-01',
        skill: 'grammar',
        grammarTag: 'Pan/Pani',
        attempts: 2,
        firstTryCorrect: 1,
        wrongCount: 1,
        lastAttemptAt: 6000,
        lastWrongAt: 3000,
        needsReview: false,
      },
    };

    const interferenceLogs: InterferenceErrorLog[] = [
      {
        id: 1,
        profileId: 'p1',
        tag: 'ERR_VERB_GOV',
        exerciseId: 'ex-a1-01-1-2',
        userInput: 'pracowam',
        timestamp: 4000,
      },
      // Дубликат на то же упражнение + несуществующий ID
      {
        id: 2,
        profileId: 'p1',
        tag: 'ERR_VERB_GOV',
        exerciseId: 'ex-a1-01-1-2',
        userInput: 'pracowa',
        timestamp: 4500,
      },
      {
        id: 3,
        profileId: 'p1',
        tag: 'ERR_POLITE_PLURAL',
        exerciseId: 'ex-a0-01-2-1',
        userInput: 'wy jesteście',
        timestamp: 2500,
      },
      {
        id: 4,
        profileId: 'p1',
        tag: 'ERR_FALSE_FRIEND',
        exerciseId: 'deleted-exercise-id',
        userInput: 'sklep',
        timestamp: 9999,
      },
    ];

    const queue = selectWeakSpotExercises({
      exerciseStats,
      interferenceLogs,
      limit: 10,
    });

    expect(queue.map((i) => i.exercise.id)).toEqual([
      'ex-a1-01-1-2', // самый свежий timestamp 4500
      'ex-a0-01-1-1', // lastWrongAt 2000
    ]);
    expect(queue[0].reasonRu).toBe(INTERFERENCE_TAG_META.ERR_VERB_GOV.labelRu);
    expect(queue[1].reasonRu).toBe('Ошибок: 2');
  });

  it('4. Рассчитывает радар 6 навыков (accuracyPercent = null при 0 попыток)', () => {
    const stats: Record<string, ExerciseStatRecord> = {
      e1: {
        profileId: 'p1',
        exerciseId: 'e1',
        moduleId: 'mod-a0-01',
        skill: 'grammar',
        grammarTag: 't1',
        attempts: 4,
        firstTryCorrect: 3,
        wrongCount: 1,
        lastAttemptAt: 1000,
        needsReview: false,
      },
      e2: {
        profileId: 'p1',
        exerciseId: 'e2',
        moduleId: 'mod-a0-01',
        skill: 'listening',
        grammarTag: 't2',
        attempts: 2,
        firstTryCorrect: 2,
        wrongCount: 0,
        lastAttemptAt: 1000,
        needsReview: false,
      },
    };

    const radar = computeSkillRadar(stats);
    expect(radar).toHaveLength(6);

    const listening = radar.find((r) => r.skill === 'listening');
    const grammar = radar.find((r) => r.skill === 'grammar');
    const speaking = radar.find((r) => r.skill === 'speaking');

    expect(listening?.accuracyPercent).toBe(100);
    expect(grammar?.accuracyPercent).toBe(75);
    expect(speaking?.attempts).toBe(0);
    expect(speaking?.accuracyPercent).toBeNull();
  });

  it('5. Динамически рассчитывает длительность урока по числу упражнений и диалогу', () => {
    expect(estimateLessonMinutes({ exercises: Array(16).fill(null), dialogue: [] })).toBe(29);
    expect(estimateLessonMinutes({ exercises: Array(6).fill(null) })).toBe(11);
    expect(estimateLessonMinutes({ exercises: Array(7).fill(null) })).toBe(13);
    expect(estimateLessonMinutes({ exercises: [] })).toBe(5);
  });

  it('6. Разрешает Alt-шорткаты польских диакритиков и не перехватывает AltGr', () => {
    expect(
      resolvePolishAltShortcut({
        altKey: true,
        ctrlKey: false,
        metaKey: false,
        shiftKey: false,
        code: 'KeyA',
      })
    ).toBe('ą');

    expect(
      resolvePolishAltShortcut({
        altKey: true,
        ctrlKey: false,
        metaKey: false,
        shiftKey: true,
        code: 'KeyL',
      })
    ).toBe('Ł');

    expect(
      resolvePolishAltShortcut({
        altKey: true,
        ctrlKey: true, // Windows AltGr
        metaKey: false,
        shiftKey: false,
        code: 'KeyA',
      })
    ).toBeNull();

    expect(
      resolvePolishAltShortcut({
        altKey: false,
        ctrlKey: false,
        metaKey: false,
        shiftKey: false,
        code: 'KeyA',
      })
    ).toBeNull();
  });

  it('7. Точно считает кандидатов для работы над ошибками без загрузки тяжёлых модулей', () => {
    const exerciseStats: Record<string, ExerciseStatRecord> = {
      'ex-a0-01-1-1': {
        profileId: 'p1',
        exerciseId: 'ex-a0-01-1-1',
        moduleId: 'mod-a0-01',
        skill: 'grammar',
        grammarTag: 'być',
        attempts: 2,
        firstTryCorrect: 0,
        wrongCount: 2,
        lastAttemptAt: 2000,
        lastWrongAt: 2000,
        needsReview: true,
      },
      'ex-a0-01-2-1': {
        profileId: 'p1',
        exerciseId: 'ex-a0-01-2-1',
        moduleId: 'mod-a0-01',
        skill: 'grammar',
        grammarTag: 'Pan/Pani',
        attempts: 2,
        firstTryCorrect: 1,
        wrongCount: 1,
        lastAttemptAt: 3000,
        needsReview: false,
      },
      'spk-01': {
        profileId: 'p1',
        exerciseId: 'spk-01',
        moduleId: 'exam-b1',
        skill: 'speaking',
        grammarTag: 'Mówienie B1',
        attempts: 1,
        firstTryCorrect: 0,
        wrongCount: 1,
        lastAttemptAt: 3500,
        needsReview: true,
      },
    };

    const interferenceLogs: InterferenceErrorLog[] = [
      {
        id: 1,
        profileId: 'p1',
        tag: 'ERR_VERB_GOV',
        exerciseId: 'ex-a1-01-1-2',
        userInput: 'pracowam',
        timestamp: 4000,
      },
      {
        id: 2,
        profileId: 'p1',
        tag: 'ERR_POLITE_PLURAL',
        exerciseId: 'ex-a0-01-2-1',
        userInput: 'wy jesteście',
        timestamp: 2500,
      },
      {
        id: 3,
        profileId: 'p1',
        tag: 'ERR_GENITIVE_NEGATION',
        exerciseId: 'wrt-01',
        userInput: 'nie mam czas',
        timestamp: 4500,
      },
    ];

    expect(
      countWeakSpotCandidates({ exerciseStats, interferenceLogs })
    ).toBe(2);
  });
});
