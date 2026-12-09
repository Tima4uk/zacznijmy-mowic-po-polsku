import { ALL_MODULES } from '@/content/modules';
import { ExerciseStatRecord, InterferenceErrorLog } from '@/lib/db';
import {
  INTERFERENCE_TAG_META,
  SKILL_META,
  SKILL_ORDER,
  SkillRadarItem,
  computeSkillRadar,
  countWeakSpotCandidates,
  estimateLessonMinutes,
} from '@/lib/adaptive-meta';
import { Exercise } from '@/types/curriculum';

export {
  INTERFERENCE_TAG_META,
  SKILL_META,
  SKILL_ORDER,
  computeSkillRadar,
  countWeakSpotCandidates,
  estimateLessonMinutes,
};
export type { SkillRadarItem };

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
