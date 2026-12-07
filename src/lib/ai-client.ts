import { z } from 'zod';
import { resolveApiBase } from '@/lib/cloud-sync';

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
  try {
    const audioBase64 = await blobToBase64(blob);
    const apiBase = resolveApiBase();
    const res = await fetch(`${apiBase}/api/stt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
  try {
    const apiBase = resolveApiBase();
    const res = await fetch(`${apiBase}/api/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
