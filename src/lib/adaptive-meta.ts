import { ExerciseStatRecord, InterferenceErrorLog } from '@/lib/db';
import { InterferenceTag, SkillType } from '@/types/curriculum';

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

export interface SkillRadarItem {
  skill: SkillType;
  labelRu: string;
  shortLabelRu: string;
  attempts: number;
  firstTryCorrect: number;
  accuracyPercent: number | null;
}

/**
 * Подсчитывает количество открытых слабых мест курса без импорта тяжёлых модулей.
 */
export function countWeakSpotCandidates(params: {
  exerciseStats: Record<string, ExerciseStatRecord>;
  interferenceLogs: readonly InterferenceErrorLog[];
}): number {
  const { exerciseStats, interferenceLogs } = params;
  const ids = new Set<string>();

  for (const stat of Object.values(exerciseStats)) {
    if (stat.needsReview && stat.moduleId.startsWith('mod-')) {
      ids.add(stat.exerciseId);
    }
  }

  for (const log of interferenceLogs) {
    const stat = exerciseStats[log.exerciseId];
    if (stat?.needsReview === false) continue;
    const isCourseExercise =
      stat?.moduleId.startsWith('mod-') ||
      !/^(spk-|wrt-|rp-|ai-drill-)/.test(log.exerciseId);
    if (isCourseExercise) {
      ids.add(log.exerciseId);
    }
  }

  return ids.size;
}

/**
 * Рассчитывает профиль точности по всем 6 экзаменационным навыкам (от listening до vocabulary).
 */
export function computeSkillRadar(
  exerciseStats: Record<string, ExerciseStatRecord>
): SkillRadarItem[] {
  const totals: Record<
    SkillType,
    { attempts: number; firstTryCorrect: number }
  > = {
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
