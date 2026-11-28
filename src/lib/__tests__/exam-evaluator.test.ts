import { describe, it, expect } from 'vitest';
import { SPEAKING_TASKS } from '@/content/speaking-tasks';
import { WRITING_TASKS } from '@/content/writing-tasks';
import {
  countPolishWords,
  detectExamCalques,
  evaluateSpeakingResponse,
  evaluateWritingResponse,
} from '../exam-evaluator';

describe('Экзаменационный движок B1: Mówienie и Pisanie (exam-evaluator.ts)', () => {
  it('1. Все задания SPEAKING_TASKS имеют уникальные ID, валидные regex и эталон проходит 100% чек-листа без калек', () => {
    const ids = new Set<string>();
    for (const task of SPEAKING_TASKS) {
      expect(ids.has(task.id)).toBe(false);
      ids.add(task.id);

      for (const cp of task.checkpoints) {
        expect(cp.patterns.length).toBeGreaterThan(0);
        for (const p of cp.patterns) {
          expect(() => new RegExp(p, 'i')).not.toThrow();
        }
      }

      const res = evaluateSpeakingResponse({
        task,
        transcript: task.sampleAnswer.textPl,
        durationSec: 45,
      });

      expect(res.caughtCalques).toEqual([]);
      expect(res.passedCheckpointsCount).toBe(task.checkpoints.length);
      expect(res.wordCount).toBeGreaterThanOrEqual(task.minWords);
      expect(res.passed).toBe(true);
      expect(res.scorePercent).toBeGreaterThanOrEqual(95);
    }
  });

  it('2. Все задания WRITING_TASKS имеют уникальные ID, валидные regex и образец проходит без калек в пределах объёма', () => {
    const ids = new Set<string>();
    for (const task of WRITING_TASKS) {
      expect(ids.has(task.id)).toBe(false);
      ids.add(task.id);

      for (const cp of task.checkpoints) {
        expect(cp.patterns.length).toBeGreaterThan(0);
        for (const p of cp.patterns) {
          expect(() => new RegExp(p, 'i')).not.toThrow();
        }
      }

      const res = evaluateWritingResponse({
        task,
        text: task.sampleAnswer.textPl,
      });

      expect(res.caughtCalques).toEqual([]);
      expect(res.passedCheckpointsCount).toBe(task.checkpoints.length);
      expect(res.wordRangeStatus).toBe('optimal');
      expect(res.hasPolishDiacritics).toBe(true);
      expect(res.passed).toBe(true);
      expect(res.scorePercent).toBe(100);
    }
  });

  it('3. Мягко сопоставляет речь без диакритики, считает WPM и выделяет сегменты целей и калек', () => {
    const neighborTask = SPEAKING_TASKS[0];
    const spoken =
      'Dzien dobry! Nazywam sie Marek, jestem z Bialorusi i pracowam jako programista. Czy Pan mieszka tu od dawna?';

    const res = evaluateSpeakingResponse({
      task: neighborTask,
      transcript: spoken,
      durationSec: 30,
    });

    expect(res.wordCount).toBe(countPolishWords(spoken));
    expect(res.wpm).toBeGreaterThan(20);
    expect(res.passedCheckpointsCount).toBeGreaterThanOrEqual(3);
    expect(res.caughtCalques.some((c) => c.matchedText === 'pracowam')).toBe(true);
    expect(res.transcriptSegments.some((s) => s.kind === 'goal')).toBe(true);
    expect(res.transcriptSegments.some((s) => s.kind === 'calque')).toBe(true);
  });

  it('4. Поддерживает ручную самопроверку без транскрипта (fallback в Firefox / офлайн)', () => {
    const doctorTask = SPEAKING_TASKS[1];
    const manualRes = evaluateSpeakingResponse({
      task: doctorTask,
      transcript: '',
      durationSec: 35,
      manualCheckedIds: doctorTask.checkpoints.map((c) => c.id),
    });

    expect(manualRes.wordCount).toBe(0);
    expect(manualRes.meetsMinWords).toBe(true);
    expect(manualRes.passedCheckpointsCount).toBe(doctorTask.checkpoints.length);
    expect(manualRes.checkpointResults.every((c) => c.source === 'manual')).toBe(true);
    expect(manualRes.passed).toBe(true);
    expect(manualRes.scorePercent).toBe(100);
  });

  it('5. Корректно ловит типичные кальки без ложных срабатываний на правильный польский', () => {
    expect(detectExamCalques('Ja pracuję jako programista i nie mam czasu')).toEqual([]);
    expect(detectExamCalques('Jestem programistą i pracuję w biurze')).toEqual([]);

    const badCalques = detectExamCalques(
      'Jestem programista, nie mam czas i dziękuję dla Pana. On mówit po polsku.'
    );
    expect(badCalques.length).toBeGreaterThanOrEqual(3);
    expect(badCalques.map((c) => c.tag)).toContain('ERR_GENITIVE_NEGATION');
  });

  it('6. Письменный анализатор отслеживает слишком короткий текст и отсутствие диакритики', () => {
    const landlordTask = WRITING_TASKS[0];
    const shortNoDiacritics = evaluateWritingResponse({
      task: landlordTask,
      text: 'Dzien dobry Panie Marku, zepsula sie pralka. Prosze o pomoc.',
    });

    expect(shortNoDiacritics.wordRangeStatus).toBe('too_short');
    expect(shortNoDiacritics.hasPolishDiacritics).toBe(false);
    expect(shortNoDiacritics.passed).toBe(false);
  });
});
