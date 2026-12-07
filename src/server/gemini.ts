import {
  AiEvaluateRequest,
  AiExamEvaluation,
  AiExamEvaluationSchema,
} from '../lib/ai-client';

export interface GeminiClientConfig {
  apiKey?: string;
  model?: string;
  fetchFn?: typeof fetch;
}

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/webm',
  'audio/mp4',
  'audio/mpeg',
  'audio/mp3',
  'audio/ogg',
  'audio/wav',
  'audio/aac',
  'audio/flac',
]);

export function getGeminiApiKey(override?: string): string {
  return (override ?? process.env.GEMINI_API_KEY ?? '').trim();
}

export function getGeminiModel(override?: string): string {
  return (override ?? process.env.GEMINI_MODEL ?? 'gemini-3.8-flash').trim();
}

export function resolveGeminiEndpoint(apiKey: string, model: string): string {
  const encodedModel = encodeURIComponent(model);
  if (apiKey.startsWith('AQ.')) {
    return `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodedModel}:generateContent`;
  }
  return `https://generativelanguage.googleapis.com/v1beta/models/${encodedModel}:generateContent`;
}

export function normalizeAudioMimeType(rawMime: string): string {
  const base = rawMime.split(';')[0].trim().toLowerCase();
  if (base === 'audio/x-m4a' || base === 'audio/m4a') return 'audio/mp4';
  if (ALLOWED_AUDIO_MIMES.has(base)) return base;
  return 'audio/webm';
}

function stripJsonFences(rawText: string): string {
  const trimmed = rawText.trim();
  if (!trimmed.startsWith('```')) return trimmed;
  return trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();
}

async function callGeminiGenerateJson(params: {
  config?: GeminiClientConfig;
  contents: unknown[];
  temperature: number;
  timeoutMs: number;
}): Promise<{ json: unknown; model: string }> {
  const apiKey = getGeminiApiKey(params.config?.apiKey);
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY не задан на сервере.');
  }

  const model = getGeminiModel(params.config?.model);
  const fetchFn = params.config?.fetchFn ?? fetch;
  const endpoint = resolveGeminiEndpoint(apiKey, model);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), params.timeoutMs);

  try {
    const res = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: params.contents,
        generationConfig: {
          temperature: params.temperature,
          responseMimeType: 'application/json',
        },
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(
        `Gemini API вернул ${res.status}: ${errText.slice(0, 200) || res.statusText}`
      );
    }

    const payload = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text =
      payload.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? '')
        .join('')
        .trim() ?? '';

    if (!text) {
      throw new Error('Gemini API вернул пустой ответ.');
    }

    return {
      json: JSON.parse(stripJsonFences(text)),
      model,
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function transcribePolishAudioWithGemini(params: {
  audioBase64: string;
  mimeType: string;
  hintPl?: string;
  config?: GeminiClientConfig;
}): Promise<{ transcript: string; model: string }> {
  const cleanMime = normalizeAudioMimeType(params.mimeType);
  const cleanBase64 = params.audioBase64
    .replace(/^data:[^;]+;base64,/, '')
    .trim();

  const hintClause = params.hintPl?.trim()
    ? `\nContext hint (only for vocabulary disambiguation, DO NOT hallucinate unspoken words): "${params.hintPl.trim()}"`
    : '';

  const prompt = `You are a verbatim Polish speech-to-text transcriber for Polish language learners.
Listen carefully to the audio and transcribe ONLY what the speaker actually said in Polish.
Rules:
1. Preserve actual spoken grammatical endings and mistakes faithfully — do NOT auto-correct the learner's grammar.
2. If the audio is silent, noise, or contains no intelligible speech, return {"transcript": ""}.
3. Output strictly JSON: {"transcript": "..."}.${hintClause}`;

  const { json, model } = await callGeminiGenerateJson({
    config: params.config,
    temperature: 0,
    timeoutMs: 25_000,
    contents: [
      {
        role: 'user',
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: cleanMime,
              data: cleanBase64,
            },
          },
        ],
      },
    ],
  });

  const transcript =
    typeof (json as { transcript?: unknown })?.transcript === 'string'
      ? (json as { transcript: string }).transcript.trim()
      : '';

  return { transcript, model };
}

export async function evaluatePolishExamWithGemini(params: {
  request: AiEvaluateRequest;
  config?: GeminiClientConfig;
}): Promise<{ evaluation: AiExamEvaluation; model: string }> {
  const { request } = params;

  const requirementsBlock =
    request.requirements.length > 0
      ? `Requirements:\n${request.requirements.map((r) => `- ${r}`).join('\n')}`
      : '';

  const checkpointsBlock =
    request.checkpoints.length > 0
      ? `Checkpoints:\n${request.checkpoints
          .map((c) => `- ${c.labelRu}`)
          .join('\n')}`
      : '';

  const wordRangeBlock =
    request.minWords || request.maxWords
      ? `Target length: ${request.minWords ?? 0}–${request.maxWords ?? '∞'} words.`
      : '';

  const sampleBlock = request.sampleAnswerPl
    ? `Reference model answer (for style benchmark only):\n${request.sampleAnswerPl}`
    : '';

  const prompt = `You are a certified Polish state exam examiner (Państwowa Komisja do spraw Poświadczania Znajomości Języka Polskiego jako Obcego, certyfikatpolski.pl) grading a Russian/Belarusian learner at target CEFR level ${request.level}.

Task mode: ${request.kind === 'writing' ? 'Pisanie (written response)' : 'Mówienie (spoken transcript)'}
Task title: ${request.taskTitlePl}
Prompt (PL): ${request.promptPl}
Prompt (RU): ${request.promptRu}
${wordRangeBlock}
${requirementsBlock}
${checkpointsBlock}
${sampleBlock}

Learner's response:
"""
${request.userText}
"""

Evaluate thoroughly:
1. Task fulfillment & communication completeness.
2. Polish grammar: cases (Dopełniacz after nie, Narzędnik professions, Biernik, Miejscownik), verb government (rekcja), aspect, conjugation.
3. East-Slavic interference/calques (e.g., missing "być", "wy" instead of "Pan/Pani", false friends, "dziękuję dla", Russian -t in 3rd sg).
4. Register (Pan/Pani vs ty), vocabulary precision, diacritics/orthography (ą, ę, ć, ł, ń, ó, ś, ź, ż).

Respond strictly in JSON matching this exact schema (explanations in clear, friendly Russian):
{
  "overallScore": <integer 0..100>,
  "passed": <boolean, true if >= 60 and task fulfilled>,
  "cefrEstimate": <short string e.g. "B1", "A2+", "A2", "B1+">,
  "summaryRu": <2-3 sentence concise overall verdict in Russian>,
  "strengthsRu": [<1-3 short bullet strings in Russian of what worked well>],
  "corrections": [
    {
      "original": <exact faulty phrase from learner's text>,
      "corrected": <natural Polish correction>,
      "explanationRu": <brief rule explanation in Russian>,
      "category": <one of: "grammar" | "calque" | "vocabulary" | "orthography" | "register">
    }
  ],
  "improvedVersionPl": <rewritten polished Polish version preserving learner's own ideas/details>,
  "nextTipRu": <1 actionable study tip in Russian for next attempt>
}`;

  const { json, model } = await callGeminiGenerateJson({
    config: params.config,
    temperature: 0.2,
    timeoutMs: 30_000,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  const evaluation = AiExamEvaluationSchema.parse(json);
  return { evaluation, model };
}
