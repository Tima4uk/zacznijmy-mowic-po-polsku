import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { ALL_MODULES } from '@/content/modules';
import { MODULE_SUMMARIES, TOTAL_MODULE_WORDS } from '@/content/modules/manifest';
import { loadModuleById } from '@/content/modules/loader';
import { COURSE_ROADMAP } from '@/content/roadmap';
import { THEMATIC_VOCAB_PACKS, getAllPackWords } from '@/content/vocab-packs';
import { TOTAL_VOCAB_PACK_WORDS } from '@/content/vocab-packs-meta';
import { estimateLessonMinutes } from '@/lib/adaptive-meta';
import { CourseModuleSchema, VocabItemSchema } from '@/lib/schema';
import {
  validatePolishAnswer,
  stripPolishDiacritics,
  normalizeText,
  extractSpellingTargets,
} from '@/lib/validator';
import { Exercise, SkillType } from '@/types/curriculum';

const PUBLIC_DIR = path.resolve(__dirname, '../../../public');

function getAllModuleExercises(mod: (typeof ALL_MODULES)[number]): Exercise[] {
  const lessonExercises = mod.lessons.flatMap((l) => l.exercises);
  const questExercises = mod.quest.steps.map((s) => s.exercise);
  const testExercises = mod.finalTest.exercises;
  return [...lessonExercises, ...questExercises, ...testExercises];
}

function getAllAudioUrls(mod: (typeof ALL_MODULES)[number]): string[] {
  const urls = new Set<string>();

  for (const voc of mod.vocabulary) {
    if (voc.audioUrl) urls.add(voc.audioUrl);
    for (const ex of voc.examples) {
      if (ex.audioUrl) urls.add(ex.audioUrl);
    }
  }

  for (const lesson of mod.lessons) {
    if (lesson.dialogue) {
      for (const line of lesson.dialogue.lines) {
        if (line.audioUrl) urls.add(line.audioUrl);
      }
    }
    for (const ex of lesson.exercises) {
      if (ex.audioUrl) urls.add(ex.audioUrl);
    }
  }

  for (const step of mod.quest.steps) {
    if (step.npcAudioUrl) urls.add(step.npcAudioUrl);
    if (step.exercise.audioUrl) urls.add(step.exercise.audioUrl);
  }

  for (const ex of mod.finalTest.exercises) {
    if (ex.audioUrl) urls.add(ex.audioUrl);
  }

  return Array.from(urls);
}

describe.each(ALL_MODULES)(
  'Полный скан и автотестирование модуля $id ($titlePl)',
  (mod) => {
    it('1. Проходит строгую валидацию Zod-схемы CourseModuleSchema', () => {
      const parsed = CourseModuleSchema.safeParse(mod);
      if (!parsed.success) {
        throw new Error(
          `Ошибки схемы в модуле ${mod.id}: ${JSON.stringify(parsed.error.format(), null, 2)}`
        );
      }
      expect(parsed.success).toBe(true);
    });

    it('2. Имеет уникальные ID для всех уроков, карточек SRS, шагов квеста и упражнений', () => {
      const seenIds = new Set<string>();
      const checkUnique = (id: string, context: string) => {
        expect(
          seenIds.has(id),
          `Дублирующийся ID "${id}" обнаружен в ${context}`
        ).toBe(false);
        seenIds.add(id);
      };

      checkUnique(mod.id, 'module.id');
      checkUnique(mod.quest.id, 'quest.id');
      checkUnique(mod.finalTest.id, 'finalTest.id');

      for (const lesson of mod.lessons) {
        checkUnique(lesson.id, `lesson ${lesson.number}`);
      }
      for (const voc of mod.vocabulary) {
        checkUnique(voc.id, `vocab ${voc.pl}`);
      }
      for (const step of mod.quest.steps) {
        checkUnique(step.id, `quest step ${step.stepTitle}`);
      }
      for (const ex of getAllModuleExercises(mod)) {
        checkUnique(ex.id, `exercise ${ex.id}`);
      }
    });

    it('3. Все ссылки на аудиофайлы существуют на диске в public/ и не пустые (> 1 КБ)', () => {
      const audioUrls = getAllAudioUrls(mod);
      expect(audioUrls.length).toBeGreaterThan(0);

      for (const url of audioUrls) {
        const relativePath = url.replace(/^\//, '');
        const fullPath = path.join(PUBLIC_DIR, relativePath);
        const exists = fs.existsSync(fullPath);
        expect(exists, `Отсутствует аудиофайл на диске: ${url} (${fullPath})`).toBe(
          true
        );
        const stats = fs.statSync(fullPath);
        expect(
          stats.size,
          `Аудиофайл повреждён или пуст (${stats.size} байт): ${url}`
        ).toBeGreaterThan(1000);
      }
    });

    it('4. Симуляция прохождения ВСЕХ упражнений модуля (100% решаемость и отсутствие багов в ответах)', () => {
      const allExercises = getAllModuleExercises(mod);

      for (const ex of allExercises) {
        if (ex.type === 'multiple_choice') {
          const correctOptions = ex.options.filter((o) => o.isCorrect);
          expect(
            correctOptions.length,
            `Упражнение ${ex.id} (multiple_choice) должно иметь ровно 1 правильный ответ, найдено: ${correctOptions.length}`
          ).toBe(1);

          const optionTexts = new Set(ex.options.map((o) => normalizeText(o.text)));
          expect(
            optionTexts.size,
            `В упражнении ${ex.id} есть дублирующиеся варианты ответа`
          ).toBe(ex.options.length);
        }

        if (ex.type === 'cloze_input') {
          const placeholders = ex.sentenceTemplate.match(/\{\{(\d+)\}\}/g) ?? [];
          expect(
            placeholders.length,
            `В упражнении ${ex.id} число маркеров {{n}} (${placeholders.length}) не совпадает с числом blanks (${ex.blanks.length})`
          ).toBe(ex.blanks.length);

          ex.blanks.forEach((blank, idx) => {
            expect(
              ex.sentenceTemplate.includes(`{{${idx}}}`),
              `В упражнении ${ex.id} отсутствует маркер {{${idx}}}`
            ).toBe(true);

            for (const accepted of blank.acceptedAnswers) {
              const res = validatePolishAnswer(
                accepted,
                blank.acceptedAnswers,
                ex.interferenceChecks
              );
              expect(
                res.isCorrect,
                `Эталонный ответ "${accepted}" в ${ex.id} (blank #${idx}) не проходит валидатор!`
              ).toBe(true);
              expect(
                res.isDiacriticWarning,
                `В эталонном ответе "${accepted}" в ${ex.id} пропущена польская диакритика!`
              ).toBe(false);
            }
          });
        }

        if (ex.type === 'word_bank') {
          // Проверяем, что главное целевое предложение можно на 100% собрать из массива tokens
          const primaryTarget = ex.targetSentences[0];
          const requiredWords = primaryTarget.trim().split(/\s+/);

          const availablePool = [...ex.tokens];
          for (const word of requiredWords) {
            const idxInPool = availablePool.indexOf(word);
            expect(
              idxInPool,
              `В упражнении ${ex.id} (word_bank) невозможно собрать фразу "${primaryTarget}": токен "${word}" отсутствует в массиве tokens (${JSON.stringify(ex.tokens)})`
            ).toBeGreaterThanOrEqual(0);
            availablePool.splice(idxInPool, 1);
          }

          // Проверяем, что есть хотя бы 1 слово-дистрактор
          expect(
            ex.tokens.length,
            `В упражнении ${ex.id} (word_bank) нет ни одного слова-дистрактора`
          ).toBeGreaterThan(requiredWords.length);

          // Проверяем валидацию собранного предложения
          const res = validatePolishAnswer(
            requiredWords.join(' '),
            ex.targetSentences,
            ex.interferenceChecks
          );
          expect(res.isCorrect).toBe(true);
        }

        if (ex.type === 'free_translation') {
          for (const ans of ex.acceptedAnswers) {
            const res = validatePolishAnswer(
              ans,
              ex.acceptedAnswers,
              ex.interferenceChecks
            );
            expect(
              res.isCorrect,
              `Эталонный перевод "${ans}" в ${ex.id} не проходит валидацию!`
            ).toBe(true);
            expect(res.isDiacriticWarning).toBe(false);

            // Если в эталоне есть польская диакритика, проверяем работу мягкого режима A0/A1 и строгого экзаменационного режима B1/B2
            const stripped = stripPolishDiacritics(ans);
            if (normalizeText(stripped) !== normalizeText(ans)) {
              const softRes = validatePolishAnswer(
                stripped,
                ex.acceptedAnswers,
                ex.interferenceChecks,
                false
              );
              expect(softRes.isCorrect).toBe(true);
              expect(softRes.isDiacriticWarning).toBe(true);

              const strictRes = validatePolishAnswer(
                stripped,
                ex.acceptedAnswers,
                ex.interferenceChecks,
                true
              );
              expect(strictRes.isCorrect).toBe(false);
              expect(strictRes.isDiacriticWarning).toBe(true);
            }
          }
        }

        if (ex.type === 'matching_pairs') {
          expect(ex.pairs.length).toBeGreaterThanOrEqual(3);
          const pairIds = new Set(ex.pairs.map((p) => p.id));
          expect(
            pairIds.size,
            `В упражнении ${ex.id} (matching_pairs) есть дублирующиеся ID пар`
          ).toBe(ex.pairs.length);

          const leftTexts = new Set(ex.pairs.map((p) => normalizeText(p.leftText)));
          const rightTexts = new Set(ex.pairs.map((p) => normalizeText(p.rightText)));
          expect(
            leftTexts.size,
            `В упражнении ${ex.id} (matching_pairs) дублируются элементы левой колонки`
          ).toBe(ex.pairs.length);
          expect(
            rightTexts.size,
            `В упражнении ${ex.id} (matching_pairs) дублируются элементы правой колонки`
          ).toBe(ex.pairs.length);
        }

        if (ex.type === 'conjugation_matrix') {
          expect(ex.cells.length).toBe(6);
          const editableCells = ex.cells.filter((c) => !c.prefilledValue);
          expect(
            editableCells.length,
            `В упражнении ${ex.id} (conjugation_matrix) должна быть хотя бы 1 редактируемая ячейка`
          ).toBeGreaterThan(0);

          for (const cell of editableCells) {
            expect(
              cell.acceptedAnswers && cell.acceptedAnswers.length > 0,
              `В упражнении ${ex.id} для лица "${cell.personLabel}" не заданы acceptedAnswers`
            ).toBe(true);

            for (const ans of cell.acceptedAnswers ?? []) {
              const res = validatePolishAnswer(
                ans,
                cell.acceptedAnswers ?? [],
                ex.interferenceChecks
              );
              expect(
                res.isCorrect,
                `Эталонная форма "${ans}" в матрице ${ex.id} (${cell.personLabel}) не проходит валидацию`
              ).toBe(true);
              expect(res.isDiacriticWarning).toBe(false);
            }
          }
        }

        if (ex.type === 'error_detector') {
          expect(ex.errorWordIndex).toBeGreaterThanOrEqual(0);
          expect(
            ex.errorWordIndex,
            `В упражнении ${ex.id} (error_detector) errorWordIndex выходит за границы массива words`
          ).toBeLessThan(ex.words.length);

          for (const corr of ex.acceptedCorrections) {
            const res = validatePolishAnswer(
              corr,
              ex.acceptedCorrections,
              ex.interferenceChecks
            );
            expect(
              res.isCorrect,
              `Эталонное исправление "${corr}" в ${ex.id} (error_detector) не проходит валидацию`
            ).toBe(true);
            expect(res.isDiacriticWarning).toBe(false);
          }
        }

        // Проверяем корректность RegEx в interferenceChecks (отсутствие ложных срабатываний на правильных ответах)
        if (ex.interferenceChecks) {
          for (const rule of ex.interferenceChecks) {
            expect(() => new RegExp(rule.patternRegex, 'i')).not.toThrow();
          }
        }
      }
    });

    it('5. Проверяет все карточки SRS Ступени 2 (активный ввод морфологии в предложении)', () => {
      for (const voc of mod.vocabulary) {
        expect(voc.srsPromptSentence).toContain('{{0}}');
        for (const ans of voc.srsAcceptedAnswers) {
          const res = validatePolishAnswer(ans, voc.srsAcceptedAnswers);
          expect(
            res.isCorrect,
            `SRS-ответ "${ans}" в карточке ${voc.id} не проходит валидацию`
          ).toBe(true);
          expect(
            res.isDiacriticWarning,
            `В SRS-ответе "${ans}" карточки ${voc.id} пропущена диакритика`
          ).toBe(false);
        }
      }
    });

    it('6. Проверяет методический баланс: все 6 навыков и градация сложности 1 -> 2 -> 3', () => {
      const allExercises = getAllModuleExercises(mod);
      const skillsPresent = new Set<SkillType>(allExercises.map((e) => e.skill));
      const requiredSkills: SkillType[] = [
        'listening',
        'reading',
        'grammar',
        'writing',
        'speaking',
        'vocabulary',
      ];

      for (const skill of requiredSkills) {
        expect(
          skillsPresent.has(skill),
          `В модуле ${mod.id} отсутствуют упражнения на навык "${skill}"`
        ).toBe(true);
      }

      const difficultiesPresent = new Set(allExercises.map((e) => e.difficulty));
      expect(difficultiesPresent.has(1)).toBe(true);
      expect(difficultiesPresent.has(2)).toBe(true);
      expect(difficultiesPresent.has(3)).toBe(true);
    });
  }
);

describe.each(THEMATIC_VOCAB_PACKS)(
  'Аудит тематического пакета расширения словаря $id ($titleRu)',
  (pack) => {
    it('1. Все слова пакета проходят валидацию VocabItemSchema и имеют уникальные ID', () => {
      const ids = new Set<string>();
      for (const item of pack.words) {
        const parsed = VocabItemSchema.safeParse(item);
        expect(parsed.success, `Ошибка схемы в слове ${item.id}`).toBe(true);
        expect(ids.has(item.id)).toBe(false);
        ids.add(item.id);
      }
    });

    it('2. Все аудиофайлы пакета существуют на диске и корректны для режима «На слух» и «Прописать»', () => {
      for (const item of pack.words) {
        expect(item.audioUrl).toBeDefined();
        const relativePath = item.audioUrl!.replace(/^\//, '');
        const fullPath = path.join(PUBLIC_DIR, relativePath);
        expect(
          fs.existsSync(fullPath),
          `Отсутствует аудиофайл словарного пакета: ${item.audioUrl}`
        ).toBe(true);
        expect(fs.statSync(fullPath).size).toBeGreaterThan(1000);

        const targets = extractSpellingTargets(item.pl);
        expect(targets.length).toBeGreaterThan(0);
        for (const t of targets) {
          const check = validatePolishAnswer(t, targets);
          expect(check.isCorrect).toBe(true);
        }

        for (const srsAns of item.srsAcceptedAnswers) {
          const srsCheck = validatePolishAnswer(srsAns, item.srsAcceptedAnswers);
          expect(srsCheck.isCorrect).toBe(true);
        }
      }
    });
  }
);

describe('Глобальная целостность всех модулей и словарных пакетов', () => {
  it('гарантирует глобальную уникальность ID всех слов, уроков, квестов, тестов и упражнений', () => {
    const seenVocabIds = new Map<string, string>();
    const seenStructuralIds = new Map<string, string>();

    const registerId = (
      map: Map<string, string>,
      id: string,
      owner: string
    ) => {
      expect(
        map.has(id),
        `Глобальная коллизия ID "${id}": уже занят (${map.get(id)}), дубликат в (${owner})`
      ).toBe(false);
      map.set(id, owner);
    };

    for (const mod of ALL_MODULES) {
      registerId(seenStructuralIds, mod.id, `module ${mod.id}`);
      registerId(seenStructuralIds, mod.quest.id, `quest in ${mod.id}`);
      registerId(seenStructuralIds, mod.finalTest.id, `finalTest in ${mod.id}`);

      for (const lesson of mod.lessons) {
        registerId(seenStructuralIds, lesson.id, `lesson in ${mod.id}`);
        for (const ex of lesson.exercises) {
          registerId(seenStructuralIds, ex.id, `exercise in ${lesson.id}`);
        }
      }
      for (const step of mod.quest.steps) {
        registerId(seenStructuralIds, step.id, `quest step in ${mod.id}`);
        registerId(seenStructuralIds, step.exercise.id, `quest ex in ${mod.id}`);
      }
      for (const ex of mod.finalTest.exercises) {
        registerId(seenStructuralIds, ex.id, `finalTest ex in ${mod.id}`);
      }
      for (const voc of mod.vocabulary) {
        registerId(seenVocabIds, voc.id, `module ${mod.id}`);
      }
    }

    for (const pack of THEMATIC_VOCAB_PACKS) {
      registerId(seenStructuralIds, pack.id, `pack ${pack.id}`);
      for (const item of pack.words) {
        registerId(seenVocabIds, item.id, `pack ${pack.id}`);
      }
    }
  });

  it('гарантирует, что все модули со статусом available в COURSE_ROADMAP присутствуют в ALL_MODULES', () => {
    const availableModuleIds = new Set(ALL_MODULES.map((m) => m.id));
    for (const item of COURSE_ROADMAP) {
      if (item.status === 'available') {
        expect(
          availableModuleIds.has(item.moduleId),
          `Модуль "${item.moduleId}" помечен available в COURSE_ROADMAP, но отсутствует в ALL_MODULES`
        ).toBe(true);
      }
    }
  });

  it('синхронизирует MODULE_SUMMARIES, TOTAL_VOCAB_PACK_WORDS и асинхронный loadModuleById с полными модулями', async () => {
    expect(TOTAL_VOCAB_PACK_WORDS).toBe(getAllPackWords().length);
    expect(MODULE_SUMMARIES).toHaveLength(ALL_MODULES.length);
    expect(TOTAL_MODULE_WORDS).toBe(
      ALL_MODULES.reduce((acc, m) => acc + m.vocabulary.length, 0)
    );

    for (let i = 0; i < ALL_MODULES.length; i++) {
      const full = ALL_MODULES[i];
      const summary = MODULE_SUMMARIES[i];

      expect(summary.id).toBe(full.id);
      expect(summary.releaseNumber).toBe(full.releaseNumber);
      expect(summary.level).toBe(full.level);
      expect(summary.titlePl).toBe(full.titlePl);
      expect(summary.titleRu).toBe(full.titleRu);
      expect(summary.subtitleRu).toBe(full.subtitleRu);
      expect(summary.learningGoalsRu).toEqual(full.learningGoalsRu);
      expect(summary.vocabIds).toEqual(full.vocabulary.map((v) => v.id));
      expect(summary.quest.id).toBe(full.quest.id);
      expect(summary.quest.title).toBe(full.quest.title);
      expect(summary.quest.descriptionRu).toBe(full.quest.descriptionRu);
      expect(summary.finalTest).toEqual({
        id: full.finalTest.id,
        passingScorePercent: full.finalTest.passingScorePercent,
        exerciseCount: full.finalTest.exercises.length,
      });

      expect(summary.lessons).toEqual(
        full.lessons.map((l) => ({
          id: l.id,
          number: l.number,
          titlePl: l.titlePl,
          titleRu: l.titleRu,
          estimatedMinutes: estimateLessonMinutes(l),
          exerciseCount: l.exercises.length,
        }))
      );

      const loaded = await loadModuleById(full.id);
      expect(loaded).toBe(full);
    }
  });
});
