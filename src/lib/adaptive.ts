import { ALL_MODULES } from '@/content/modules';
import { ExerciseStatRecord, InterferenceErrorLog } from '@/lib/db';
import { Exercise, InterferenceTag, SkillType } from '@/types/curriculum';

export const INTERFERENCE_TAG_META: Record<
  InterferenceTag,
  { labelRu: string; tipRu: string }
> = {
  ERR_POLITE_PLURAL: {
    labelRu: '«Вы» через множественное число вместо Pan/Pani',
    tipRu:
      'К одному человеку вежливо обращаемся через Pan/Pani + 3-е лицо ед. ч. (Czy ma Pan...?), а не wy + 2-е лицо мн. ч.',
  },
  ERR_MISSING_COPULA_BYC: {
    labelRu: 'Пропуск глагола «być» в настоящем времени',
    tipRu:
      'В польском языке нельзя опускать связку «есть»: обязательно говорим jestem, jesteś, jest, jesteśmy, jesteście, są.',
  },
  ERR_FALSE_FRIEND: {
    labelRu: 'Ложные друзья переводчика (sklep, dywan, jutro...)',
    tipRu:
      'Помните: sklep — магазин, dywan — ковёр (диван = kanapa), zawód — профессия, pensja — зарплата, jutro — завтра.',
  },
  ERR_VERB_GOV: {
    labelRu: 'Неверное спряжение или управление глагола',
    tipRu:
      'Проверяйте тип спряжения (-ować → -uję, -wiedzieć → wiedzą), отсутствие «-т» в 3-м лице ед. ч. и падеж после глагола.',
  },
  ERR_GENITIVE_NEGATION: {
    labelRu: 'Винительный вместо Родительного после отрицания «nie»',
    tipRu:
      'После отрицания с «nie» прямое дополнение всегда переходит в Dopełniacz: mam czas → nie mam czasu, mam wodę → nie mam wody.',
  },
  ERR_MESKOOSOBOWY: {
    labelRu: 'Мужско-личный род во множественном числе',
    tipRu:
      'Для групп с хотя бы одним мужчиной используются особые формы: ci dobrzy lekarze byli (в отличие от te dobre lekarki były).',
  },
  ERR_PAN_INFLECTION: {
    labelRu: 'Несклонённая форма Pan/Pani в косвенных падежах',
    tipRu:
      'Слово Pan склоняется по падежам: кому? → Panu (Pomogę Panu), кого/чей? → Pana (paszport Pana).',
  },
};

export const SKILL_META: Record<
  SkillType,
  { labelRu: string; shortLabelRu: string }
> = {
  listening: { labelRu: 'Аудирование', shortLabelRu: 'Слух' },
  reading: { labelRu: 'Чтение', shortLabelRu: 'Чтение' },
  grammar: { labelRu: 'Грамматика', shortLabelRu: 'Граммат.' },
  writing: { labelRu: 'Письмо', shortLabelRu: 'Письмо' },
  speaking: { labelRu: 'Говорение', shortLabelRu: 'Речь' },
  vocabulary: { labelRu: 'Словарный запас', shortLabelRu: 'Словарь' },
};

export const SKILL_ORDER: readonly SkillType[] = [
  'listening',
  'reading',
  'grammar',
  'writing',
  'speaking',
  'vocabulary',
];

export interface ResolvedExerciseLocation {
  exercise: Exercise;
  moduleId: string;
  moduleReleaseNumber: number;
  sourceLabelRu: string;
}

export interface WeakSpotExerciseItem extends ResolvedExerciseLocation {
  reasonRu: string;
  wrongCount: number;
  lastWrongTimestamp: number;
}

export interface SkillRadarItem {
  skill: SkillType;
  labelRu: string;
  shortLabelRu: string;
  attempts: number;
  firstTryCorrect: number;
  accuracyPercent: number | null;
}

/**
 * Находит упражнение по его ID во всех уроках, квестах и итоговых тестах курса.
 */
export function findExerciseById(
  exerciseId: string
): ResolvedExerciseLocation | null {
  for (const mod of ALL_MODULES) {
    for (const lesson of mod.lessons) {
      const found = lesson.exercises.find((ex) => ex.id === exerciseId);
      if (found) {
        return {
          exercise: found,
          moduleId: mod.id,
          moduleReleaseNumber: mod.releaseNumber,
          sourceLabelRu: `Урок ${lesson.number}`,
        };
      }
    }

    for (let i = 0; i < mod.quest.steps.length; i++) {
      const step = mod.quest.steps[i];
      if (step.exercise.id === exerciseId) {
        return {
          exercise: step.exercise,
          moduleId: mod.id,
          moduleReleaseNumber: mod.releaseNumber,
          sourceLabelRu: `Миссия, шаг ${i + 1}`,
        };
      }
    }

    const testFound = mod.finalTest.exercises.find((ex) => ex.id === exerciseId);
    if (testFound) {
      return {
        exercise: testFound,
        moduleId: mod.id,
        moduleReleaseNumber: mod.releaseNumber,
        sourceLabelRu: 'Итоговый тест',
      };
    }
  }

  return null;
}

/**
 * Подбирает персональную очередь упражнений для «Работы над ошибками»:
 * берёт задания с флагом needsReview=true или из логов интерференции (если ещё не закрыты),
 * сортирует от самых свежих и частых ошибок к более давним.
 */
export function selectWeakSpotExercises(params: {
  exerciseStats: Record<string, ExerciseStatRecord>;
  interferenceLogs: readonly InterferenceErrorLog[];
  limit?: number;
}): WeakSpotExerciseItem[] {
  const { exerciseStats, interferenceLogs, limit = 12 } = params;

  const latestLogByExercise = new Map<string, InterferenceErrorLog>();
  for (const log of interferenceLogs) {
    const prev = latestLogByExercise.get(log.exerciseId);
    if (!prev || log.timestamp > prev.timestamp) {
      latestLogByExercise.set(log.exerciseId, log);
    }
  }

  const candidateIds = new Set<string>();
  for (const stat of Object.values(exerciseStats)) {
    if (stat.needsReview) {
      candidateIds.add(stat.exerciseId);
    }
  }
  for (const [exerciseId] of latestLogByExercise) {
    if (exerciseStats[exerciseId]?.needsReview !== false) {
      candidateIds.add(exerciseId);
    }
  }

  const items: WeakSpotExerciseItem[] = [];
  for (const exerciseId of candidateIds) {
    const resolved = findExerciseById(exerciseId);
    if (!resolved) continue;

    const stat = exerciseStats[exerciseId];
    const log = latestLogByExercise.get(exerciseId);
    const wrongCount = Math.max(stat?.wrongCount ?? 0, log ? 1 : 0);
    const lastWrongTimestamp = Math.max(
      stat?.lastWrongAt ?? 0,
      log?.timestamp ?? 0
    );

    const reasonRu = log
      ? INTERFERENCE_TAG_META[log.tag].labelRu
      : `Ошибок: ${Math.max(1, wrongCount)}`;

    items.push({
      ...resolved,
      reasonRu,
      wrongCount,
      lastWrongTimestamp,
    });
  }

  items.sort((a, b) => {
    if (b.lastWrongTimestamp !== a.lastWrongTimestamp) {
      return b.lastWrongTimestamp - a.lastWrongTimestamp;
    }
    return b.wrongCount - a.wrongCount;
  });

  return limit > 0 ? items.slice(0, limit) : items;
}

/**
 * Рассчитывает профиль точности по всем 6 экзаменационным навыкам (от listening до vocabulary).
 */
export function computeSkillRadar(
  exerciseStats: Record<string, ExerciseStatRecord>
): SkillRadarItem[] {
  const totals: Record<SkillType, { attempts: number; firstTryCorrect: number }> = {
    listening: { attempts: 0, firstTryCorrect: 0 },
    reading: { attempts: 0, firstTryCorrect: 0 },
    grammar: { attempts: 0, firstTryCorrect: 0 },
    writing: { attempts: 0, firstTryCorrect: 0 },
    speaking: { attempts: 0, firstTryCorrect: 0 },
    vocabulary: { attempts: 0, firstTryCorrect: 0 },
  };

  for (const stat of Object.values(exerciseStats)) {
    const bucket = totals[stat.skill];
    if (!bucket) continue;
    bucket.attempts += stat.attempts;
    bucket.firstTryCorrect += stat.firstTryCorrect;
  }

  return SKILL_ORDER.map((skill) => {
    const { attempts, firstTryCorrect } = totals[skill];
    const accuracyPercent =
      attempts > 0 ? Math.round((firstTryCorrect / attempts) * 100) : null;
    return {
      skill,
      labelRu: SKILL_META[skill].labelRu,
      shortLabelRu: SKILL_META[skill].shortLabelRu,
      attempts,
      firstTryCorrect,
      accuracyPercent,
    };
  });
}

/**
 * Рассчитывает ориентировочную длительность урока в минутах на основе числа упражнений и наличия диалога.
 */
export function estimateLessonMinutes(lesson: {
  exercises: readonly unknown[];
  dialogue?: unknown;
}): number {
  return Math.max(
    5,
    Math.round(lesson.exercises.length * 1.5 + (lesson.dialogue ? 3 : 0) + 2)
  );
}
