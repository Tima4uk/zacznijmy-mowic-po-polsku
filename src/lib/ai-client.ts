import { z } from 'zod';
import { loadCloudSyncConfig, resolveApiBase } from '@/lib/cloud-sync';
import { AI_FEATURES_ENABLED } from '@/lib/feature-flags';
import { ExerciseSchema } from '@/lib/schema';
import { Exercise } from '@/types/curriculum';

function buildAiRequestHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const syncKey = loadCloudSyncConfig().syncKey.trim();
  if (syncKey.length >= 8) {
    headers.Authorization = `Bearer ${syncKey}`;
  }
  return headers;
}

export const AiCorrectionSchema = z.object({
  original: z.string(),
  corrected: z.string(),
  explanationRu: z.string(),
  category: z.enum([
    'grammar',
    'calque',
    'vocabulary',
    'orthography',
    'register',
  ]),
});

export type AiCorrection = z.infer<typeof AiCorrectionSchema>;

export const AiExamEvaluationSchema = z.object({
  overallScore: z.number().min(0).max(100),
  passed: z.boolean(),
  cefrEstimate: z.string().min(1),
  summaryRu: z.string().min(1),
  strengthsRu: z.array(z.string()).default([]),
  corrections: z.array(AiCorrectionSchema).default([]),
  improvedVersionPl: z.string().default(''),
  nextTipRu: z.string().default(''),
});

export type AiExamEvaluation = z.infer<typeof AiExamEvaluationSchema>;

export const AiEvaluateRequestSchema = z.object({
  kind: z.enum(['writing', 'speaking']),
  level: z.enum(['A0', 'A1', 'A2', 'B1', 'B2']),
  taskTitlePl: z.string().min(1).max(200),
  promptPl: z.string().min(1).max(1500),
  promptRu: z.string().max(1500).default(''),
  requirements: z.array(z.string().max(300)).max(15).default([]),
  checkpoints: z
    .array(z.object({ id: z.string(), labelRu: z.string() }))
    .max(15)
    .default([]),
  sampleAnswerPl: z.string().max(2500).optional(),
  userText: z.string().trim().min(1).max(4000),
  minWords: z.number().int().positive().optional(),
  maxWords: z.number().int().positive().optional(),
});

export type AiEvaluateRequest = z.infer<typeof AiEvaluateRequestSchema>;

export async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx === -1) {
        reject(new Error('Не удалось закодировать аудио в base64.'));
        return;
      }
      resolve(result.slice(commaIdx + 1));
    };
    reader.onerror = () => reject(new Error('Ошибка чтения аудиозаписи.'));
    reader.readAsDataURL(blob);
  });
}

export async function transcribeAudioOnServer(
  blob: Blob,
  hintPl?: string
): Promise<{ ok: true; transcript: string } | { ok: false; error: string }> {
  if (!AI_FEATURES_ENABLED) {
    return { ok: false, error: 'AI-функции временно отключены.' };
  }
  try {
    const audioBase64 = await blobToBase64(blob);
    const apiBase = resolveApiBase();
    const res = await fetch(`${apiBase}/api/stt`, {
      method: 'POST',
      headers: buildAiRequestHeaders(),
      body: JSON.stringify({
        audioBase64,
        mimeType: blob.type || 'audio/webm',
        hintPl,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as {
      transcript?: unknown;
      error?: unknown;
    };

    if (!res.ok) {
      return {
        ok: false,
        error:
          typeof data.error === 'string'
            ? data.error
            : `Ошибка распознавания речи (${res.status}).`,
      };
    }

    return {
      ok: true,
      transcript: typeof data.transcript === 'string' ? data.transcript : '',
    };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Не удалось отправить аудио на сервер: ${err.message}`
          : 'Не удалось связаться с сервером распознавания речи.',
    };
  }
}

export async function evaluateExamOnServer(
  request: AiEvaluateRequest
): Promise<
  { ok: true; evaluation: AiExamEvaluation } | { ok: false; error: string }
> {
  if (!AI_FEATURES_ENABLED) {
    return { ok: false, error: 'AI-функции временно отключены.' };
  }
  try {
    const apiBase = resolveApiBase();
    const res = await fetch(`${apiBase}/api/evaluate`, {
      method: 'POST',
      headers: buildAiRequestHeaders(),
      body: JSON.stringify(request),
    });

    const data = (await res.json().catch(() => ({}))) as {
      evaluation?: unknown;
      error?: unknown;
    };

    if (!res.ok) {
      return {
        ok: false,
        error:
          typeof data.error === 'string'
            ? data.error
            : `Ошибка AI-проверки (${res.status}).`,
      };
    }

    const parsed = AiExamEvaluationSchema.safeParse(data.evaluation);
    if (!parsed.success) {
      return {
        ok: false,
        error: 'Сервер вернул некорректный формат AI-разбора.',
      };
    }

    return { ok: true, evaluation: parsed.data };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Не удалось связаться с сервером AI-проверки: ${err.message}`
          : 'Не удалось связаться с сервером AI-проверки.',
    };
  }
}

// ============================================================================
// 1. Живой AI-собеседник (/api/ai/roleplay)
// ============================================================================

export const RoleplayHistoryItemSchema = z.object({
  role: z.enum(['user', 'assistant']),
  textPl: z.string().min(1).max(1500),
});

export const AiRoleplayRequestSchema = z.object({
  scenarioTitlePl: z.string().min(1).max(200),
  scenarioRoleRu: z.string().min(1).max(300),
  level: z.enum(['A1', 'A2', 'B1']),
  goalsRu: z.array(z.string().max(300)).max(10).default([]),
  history: z.array(RoleplayHistoryItemSchema).max(24).default([]),
  userMessagePl: z.string().trim().min(1).max(1200),
});

export type AiRoleplayRequest = z.infer<typeof AiRoleplayRequestSchema>;

export const AiRoleplayResponseSchema = z.object({
  replyPl: z.string().min(1),
  replyRu: z.string().min(1),
  userFeedback: z.object({
    isNatural: z.boolean(),
    correctedPl: z.string().optional(),
    noteRu: z.string().optional(),
  }),
  suggestedRepliesPl: z.array(z.string()).default([]),
  goalCompletedIndices: z.array(z.number().int().nonnegative()).default([]),
});

export type AiRoleplayResponse = z.infer<typeof AiRoleplayResponseSchema>;

export async function sendRoleplayTurnOnServer(
  request: AiRoleplayRequest
): Promise<
  { ok: true; data: AiRoleplayResponse } | { ok: false; error: string }
> {
  if (!AI_FEATURES_ENABLED) {
    return { ok: false, error: 'AI-функции временно отключены.' };
  }
  try {
    const apiBase = resolveApiBase();
    const res = await fetch(`${apiBase}/api/ai/roleplay`, {
      method: 'POST',
      headers: buildAiRequestHeaders(),
      body: JSON.stringify(request),
    });
    const body = (await res.json().catch(() => ({}))) as {
      result?: unknown;
      error?: unknown;
    };
    if (!res.ok) {
      return {
        ok: false,
        error:
          typeof body.error === 'string'
            ? body.error
            : `Ошибка AI-собеседника (${res.status}).`,
      };
    }
    const parsed = AiRoleplayResponseSchema.safeParse(body.result);
    if (!parsed.success) {
      return {
        ok: false,
        error: 'Сервер вернул некорректный формат ответа собеседника.',
      };
    }
    return { ok: true, data: parsed.data };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Не удалось связаться с сервером: ${err.message}`
          : 'Не удалось связаться с сервером AI-собеседника.',
    };
  }
}

// ============================================================================
// 2. Умное добавление в личный словарь (/api/ai/enrich-word)
// ============================================================================

export const AiEnrichWordRequestSchema = z.object({
  word: z.string().trim().min(1).max(200),
});

export type AiEnrichWordRequest = z.infer<typeof AiEnrichWordRequestSchema>;

export const AiEnrichWordResponseSchema = z.object({
  pl: z.string().min(1),
  ru: z.string().min(1),
  pronunciationHint: z.string().min(1),
  governmentHint: z.string().optional(),
  examplePl: z.string().min(1),
  exampleRu: z.string().min(1),
  srsPromptSentence: z.string().includes('{{0}}'),
  srsAcceptedAnswers: z.array(z.string().min(1)).min(1),
});

export type AiEnrichWordResponse = z.infer<typeof AiEnrichWordResponseSchema>;

export async function enrichWordOnServer(
  word: string
): Promise<
  { ok: true; data: AiEnrichWordResponse } | { ok: false; error: string }
> {
  if (!AI_FEATURES_ENABLED) {
    return { ok: false, error: 'AI-функции временно отключены.' };
  }
  try {
    const apiBase = resolveApiBase();
    const res = await fetch(`${apiBase}/api/ai/enrich-word`, {
      method: 'POST',
      headers: buildAiRequestHeaders(),
      body: JSON.stringify({ word }),
    });
    const body = (await res.json().catch(() => ({}))) as {
      card?: unknown;
      error?: unknown;
    };
    if (!res.ok) {
      return {
        ok: false,
        error:
          typeof body.error === 'string'
            ? body.error
            : `Ошибка AI-словаря (${res.status}).`,
      };
    }
    const parsed = AiEnrichWordResponseSchema.safeParse(body.card);
    if (!parsed.success) {
      return {
        ok: false,
        error: 'Сервер вернул некорректную структуру словарной карточки.',
      };
    }
    return { ok: true, data: parsed.data };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Не удалось связаться с сервером: ${err.message}`
          : 'Не удалось связаться с сервером AI-словаря.',
    };
  }
}

// ============================================================================
// 3. Персональные AI-тренировки по ошибкам (/api/ai/generate-drill)
// ============================================================================

export const AiGenerateDrillRequestSchema = z.object({
  level: z.enum(['A0', 'A1', 'A2', 'B1']),
  weakGrammarTags: z.array(z.string().max(120)).max(15).default([]),
  interferenceTags: z.array(z.string().max(80)).max(10).default([]),
  sampleErrors: z.array(z.string().max(200)).max(12).default([]),
  dueVocabPl: z.array(z.string().max(120)).max(15).default([]),
  count: z.number().int().min(3).max(6).default(5),
});

export type AiGenerateDrillRequest = z.infer<typeof AiGenerateDrillRequestSchema>;

export const AiGenerateDrillResponseSchema = z.object({
  exercises: z.array(ExerciseSchema).min(1),
});

export async function generateAiDrillOnServer(
  request: AiGenerateDrillRequest
): Promise<
  { ok: true; exercises: Exercise[] } | { ok: false; error: string }
> {
  if (!AI_FEATURES_ENABLED) {
    return { ok: false, error: 'AI-функции временно отключены.' };
  }
  try {
    const apiBase = resolveApiBase();
    const res = await fetch(`${apiBase}/api/ai/generate-drill`, {
      method: 'POST',
      headers: buildAiRequestHeaders(),
      body: JSON.stringify(request),
    });
    const body = (await res.json().catch(() => ({}))) as {
      exercises?: unknown;
      error?: unknown;
    };
    if (!res.ok) {
      return {
        ok: false,
        error:
          typeof body.error === 'string'
            ? body.error
            : `Ошибка генерации AI-тренировки (${res.status}).`,
      };
    }
    const parsed = AiGenerateDrillResponseSchema.safeParse(body);
    if (!parsed.success) {
      return {
        ok: false,
        error: 'Сервер вернул некорректный набор упражнений.',
      };
    }
    return { ok: true, exercises: parsed.data.exercises as Exercise[] };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Не удалось связаться с сервером: ${err.message}`
          : 'Не удалось связаться с сервером AI-тренировки.',
    };
  }
}
