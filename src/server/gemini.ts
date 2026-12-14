import {
  AiEnrichWordRequest,
  AiEnrichWordResponse,
  AiEnrichWordResponseSchema,
  AiEvaluateRequest,
  AiExamEvaluation,
  AiExamEvaluationSchema,
  AiGenerateDrillRequest,
  AiRoleplayRequest,
  AiRoleplayResponse,
  AiRoleplayResponseSchema,
} from '../lib/ai-client';
import { ExerciseSchema } from '../lib/schema';
import { Exercise } from '../types/curriculum';

export type AiProviderId = 'groq' | 'gemini';
export type AiProviderPreference = 'auto' | AiProviderId;

export interface GeminiClientConfig {
  apiKey?: string;
  model?: string;
  groqApiKey?: string;
  groqModel?: string;
  groqSttModel?: string;
  provider?: AiProviderPreference;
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

const MIME_TO_EXTENSION: Record<string, string> = {
  'audio/webm': 'webm',
  'audio/mp4': 'mp4',
  'audio/mpeg': 'mp3',
  'audio/mp3': 'mp3',
  'audio/ogg': 'ogg',
  'audio/wav': 'wav',
  'audio/aac': 'aac',
  'audio/flac': 'flac',
};

export function getGeminiApiKey(override?: string): string {
  return (override ?? process.env.GEMINI_API_KEY ?? '').trim();
}

export function getGeminiModel(override?: string): string {
  return (override ?? process.env.GEMINI_MODEL ?? 'gemini-3.8-flash').trim();
}

export function getGroqApiKey(override?: string): string {
  return (override ?? process.env.GROQ_API_KEY ?? '').trim();
}

export function getGroqModel(override?: string): string {
  return (override ?? process.env.GROQ_MODEL ?? 'openai/gpt-oss-120b').trim();
}

export function getGroqSttModel(override?: string): string {
  return (
    override ??
    process.env.GROQ_STT_MODEL ??
    'whisper-large-v3-turbo'
  ).trim();
}

export function getAiProviderPreference(
  override?: AiProviderPreference | string
): AiProviderPreference {
  const raw = (override ?? process.env.AI_PROVIDER ?? 'auto')
    .trim()
    .toLowerCase();
  if (raw === 'groq' || raw === 'gemini') return raw;
  return 'auto';
}

export function resolveAiProviderOrder(
  config?: GeminiClientConfig
): AiProviderId[] {
  const hasGroq = Boolean(getGroqApiKey(config?.groqApiKey));
  const hasGemini = Boolean(getGeminiApiKey(config?.apiKey));
  const pref = getAiProviderPreference(config?.provider);

  if (pref === 'groq') return hasGroq ? ['groq'] : [];
  if (pref === 'gemini') return hasGemini ? ['gemini'] : [];

  const order: AiProviderId[] = [];
  if (hasGroq) order.push('groq');
  if (hasGemini) order.push('gemini');
  return order;
}

export function resolvePrimaryAiProvider(
  config?: GeminiClientConfig
): AiProviderId | null {
  return resolveAiProviderOrder(config)[0] ?? null;
}

export function isAiConfigured(config?: GeminiClientConfig): boolean {
  return resolveAiProviderOrder(config).length > 0;
}

export function describeActiveAiProviders(config?: GeminiClientConfig): string {
  const order = resolveAiProviderOrder(config);
  if (order.length === 0) {
    return 'disabled (no GROQ_API_KEY or GEMINI_API_KEY)';
  }
  return order
    .map((p) =>
      p === 'groq'
        ? `Groq (${getGroqModel(config?.groqModel)} + ${getGroqSttModel(config?.groqSttModel)})`
        : `Gemini (${getGeminiModel(config?.model)})`
    )
    .join(' -> fallback: ');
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

async function callGroqGenerateJson(params: {
  config?: GeminiClientConfig;
  prompt: string;
  temperature: number;
  timeoutMs: number;
}): Promise<{ json: unknown; model: string }> {
  const apiKey = getGroqApiKey(params.config?.groqApiKey);
  if (!apiKey) {
    throw new Error('GROQ_API_KEY не задан на сервере.');
  }

  const model = getGroqModel(params.config?.groqModel);
  const fetchFn = params.config?.fetchFn ?? fetch;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), params.timeoutMs);

  try {
    const res = await fetchFn('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: params.temperature,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'You are an expert Polish language tutor. Output strictly valid JSON matching the requested schema without markdown fences.',
          },
          { role: 'user', content: params.prompt },
        ],
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(
        `Groq API вернул ${res.status}: ${errText.slice(0, 200) || res.statusText}`
      );
    }

    const payload = (await res.json()) as {
      choices?: Array<{ message?: { content?: string | null } }>;
    };
    const text = payload.choices?.[0]?.message?.content?.trim() ?? '';
    if (!text) {
      throw new Error('Groq API вернул пустой ответ.');
    }

    return {
      json: JSON.parse(stripJsonFences(text)),
      model,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function callAiGenerateJson(params: {
  config?: GeminiClientConfig;
  prompt: string;
  temperature: number;
  timeoutMs: number;
}): Promise<{ json: unknown; model: string }> {
  const order = resolveAiProviderOrder(params.config);
  if (order.length === 0) {
    throw new Error('На сервере не задан ни GROQ_API_KEY, ни GEMINI_API_KEY.');
  }

  let lastError: unknown;
  for (const provider of order) {
    try {
      if (provider === 'groq') {
        return await callGroqGenerateJson(params);
      }
      return await callGeminiGenerateJson({
        config: params.config,
        temperature: params.temperature,
        timeoutMs: params.timeoutMs,
        contents: [{ role: 'user', parts: [{ text: params.prompt }] }],
      });
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Все настроенные AI-провайдеры вернули ошибку.');
}

async function transcribePolishAudioWithGroq(params: {
  audioBase64: string;
  cleanMime: string;
  hintPl?: string;
  config?: GeminiClientConfig;
}): Promise<{ transcript: string; model: string }> {
  const apiKey = getGroqApiKey(params.config?.groqApiKey);
  if (!apiKey) {
    throw new Error('GROQ_API_KEY не задан на сервере.');
  }

  const model = getGroqSttModel(params.config?.groqSttModel);
  const fetchFn = params.config?.fetchFn ?? fetch;
  const cleanBase64 = params.audioBase64
    .replace(/^data:[^;]+;base64,/, '')
    .trim();
  const audioBuffer = Buffer.from(cleanBase64, 'base64');
  const ext = MIME_TO_EXTENSION[params.cleanMime] ?? 'webm';

  const form = new FormData();
  form.append(
    'file',
    new Blob([audioBuffer], { type: params.cleanMime }),
    `speech.${ext}`
  );
  form.append('model', model);
  form.append('language', 'pl');
  form.append('temperature', '0');
  form.append('response_format', 'json');
  if (params.hintPl?.trim()) {
    form.append('prompt', params.hintPl.trim().slice(0, 220));
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25_000);

  try {
    const res = await fetchFn(
      'https://api.groq.com/openai/v1/audio/transcriptions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        body: form,
        signal: controller.signal,
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(
        `Groq STT вернул ${res.status}: ${errText.slice(0, 200) || res.statusText}`
      );
    }

    const payload = (await res.json()) as { text?: unknown };
    const transcript =
      typeof payload.text === 'string' ? payload.text.trim() : '';
    return { transcript, model };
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

  const order = resolveAiProviderOrder(params.config);
  if (order.length === 0) {
    throw new Error('На сервере не задан ни GROQ_API_KEY, ни GEMINI_API_KEY.');
  }

  let lastError: unknown;
  for (const provider of order) {
    try {
      if (provider === 'groq') {
        return await transcribePolishAudioWithGroq({
          audioBase64: cleanBase64,
          cleanMime,
          hintPl: params.hintPl,
          config: params.config,
        });
      }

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
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Все настроенные провайдеры STT вернули ошибку.');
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

  const { json, model } = await callAiGenerateJson({
    config: params.config,
    prompt,
    temperature: 0.2,
    timeoutMs: 30_000,
  });

  const evaluation = AiExamEvaluationSchema.parse(json);
  return { evaluation, model };
}

export async function runPolishRoleplayTurnWithGemini(params: {
  request: AiRoleplayRequest;
  config?: GeminiClientConfig;
}): Promise<{ result: AiRoleplayResponse; model: string }> {
  const { request } = params;

  const historyText =
    request.history.length > 0
      ? request.history
          .slice(-12)
          .map(
            (m) => `${m.role === 'user' ? 'Learner' : 'Character'}: ${m.textPl}`
          )
          .join('\n')
      : '(Start of conversation)';

  const goalsList =
    request.goalsRu.length > 0
      ? request.goalsRu.map((g, idx) => `${idx}: ${g}`).join('\n')
      : 'None';

  const prompt = `You are roleplaying a Polish everyday-life conversation with a Russian/Belarusian learner (CEFR target level: ${request.level}).

Scenario: ${request.scenarioTitlePl}
Your persona: ${request.scenarioRoleRu}
Conversation goals (indexed 0..${Math.max(0, request.goalsRu.length - 1)}):
${goalsList}

Recent dialogue history:
${historyText}

Learner's latest message (may be written or STT voice transcript):
"""
${request.userMessagePl}
"""

Instructions:
1. Stay strictly in character and reply naturally in Polish in 1–3 sentences suitable for level ${request.level} (remember Pan/Pani vs ty depending on persona).
2. Translate your Polish reply concisely into Russian in "replyRu".
3. Coach the learner's latest message gently in "userFeedback":
   - If the Polish message is natural and grammatically solid (minor punctuation doesn't count), set isNatural: true (you may still give a brief praise or optional smoother phrasing in noteRu).
   - If there is a case/verb/calque/spelling issue (like missing być, "wy" instead of Pan/Pani, false friend), set isNatural: false, provide "correctedPl" and concise Russian "noteRu".
4. Provide 2 helpful short Polish replies the learner could say next in "suggestedRepliesPl".
5. Return "goalCompletedIndices" with 0-based indices of goals the learner has ALREADY fulfilled across the dialogue so far.

Respond strictly in JSON matching:
{
  "replyPl": "...",
  "replyRu": "...",
  "userFeedback": {
    "isNatural": <boolean>,
    "correctedPl": "<optional string>",
    "noteRu": "<optional brief Russian explanation>"
  },
  "suggestedRepliesPl": ["...", "..."],
  "goalCompletedIndices": [<integers>]
}`;

  const { json, model } = await callAiGenerateJson({
    config: params.config,
    prompt,
    temperature: 0.35,
    timeoutMs: 25_000,
  });

  const result = AiRoleplayResponseSchema.parse(json);
  return { result, model };
}

export async function enrichPolishWordWithGemini(params: {
  request: AiEnrichWordRequest;
  config?: GeminiClientConfig;
}): Promise<{ card: AiEnrichWordResponse; model: string }> {
  const inputWord = params.request.word.trim();

  const prompt = `You are a Polish-Russian lexicographer and teacher creating a rich flashcard for a Russian/Belarusian learner living in Poland.

User input (could be Polish word/phrase OR Russian meaning):
"${inputWord}"

Instructions:
1. If input is Russian, provide the best natural everyday Polish word/phrase in "pl" (correct Polish diacritics!). If input is Polish (even with missed diacritics or inflected form), normalize "pl" cleanly and translate to "ru".
2. "pronunciationHint": practical Cyrillic transcription with stressed syllable marked (e.g. "за-щвяд-чэ́-не", stress always on penultimate syllable).
3. "governmentHint": optional short Russian tip about cases/prepositions/false friends if relevant (e.g. "szukać + Dopełniacz (кого/чего)", "ложный друг: dywan = ковёр"). Omit or empty if trivial.
4. "examplePl" + "exampleRu": one natural everyday Polish sentence using the word and its Russian translation.
5. "srsPromptSentence": an active-morphology Polish sentence with EXACTLY one "{{0}}" gap where the learner must type the word (or its required case/verb form), plus brief Russian hint in parentheses if inflected. MUST contain literal "{{0}}".
6. "srsAcceptedAnswers": array of 1–3 exact Polish words/phrases that validly fill "{{0}}".

Respond strictly in JSON:
{
  "pl": "...",
  "ru": "...",
  "pronunciationHint": "...",
  "governmentHint": "...",
  "examplePl": "...",
  "exampleRu": "...",
  "srsPromptSentence": "... {{0}} ...",
  "srsAcceptedAnswers": ["..."]
}`;

  const { json, model } = await callAiGenerateJson({
    config: params.config,
    prompt,
    temperature: 0.2,
    timeoutMs: 20_000,
  });

  const rawObj = (json && typeof json === 'object' ? json : {}) as Record<
    string,
    unknown
  >;
  const pl =
    typeof rawObj.pl === 'string' && rawObj.pl.trim()
      ? rawObj.pl.trim()
      : inputWord;
  const ru =
    typeof rawObj.ru === 'string' && rawObj.ru.trim()
      ? rawObj.ru.trim()
      : inputWord;
  const examplePl =
    typeof rawObj.examplePl === 'string' && rawObj.examplePl.trim()
      ? rawObj.examplePl.trim()
      : pl;
  const exampleRu =
    typeof rawObj.exampleRu === 'string' && rawObj.exampleRu.trim()
      ? rawObj.exampleRu.trim()
      : ru;
  let srsPromptSentence =
    typeof rawObj.srsPromptSentence === 'string' &&
    rawObj.srsPromptSentence.includes('{{0}}')
      ? rawObj.srsPromptSentence.trim()
      : `Запишите по-польски: {{0}} (${ru})`;
  if (!srsPromptSentence.includes('{{0}}')) {
    srsPromptSentence = `Запишите по-польски: {{0}} (${ru})`;
  }
  const srsAcceptedAnswers = Array.isArray(rawObj.srsAcceptedAnswers)
    ? rawObj.srsAcceptedAnswers
        .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
        .map((x) => x.trim())
    : [];
  if (srsAcceptedAnswers.length === 0) {
    srsAcceptedAnswers.push(pl);
  }

  const card = AiEnrichWordResponseSchema.parse({
    pl,
    ru,
    pronunciationHint:
      typeof rawObj.pronunciationHint === 'string' &&
      rawObj.pronunciationHint.trim()
        ? rawObj.pronunciationHint.trim()
        : pl,
    governmentHint:
      typeof rawObj.governmentHint === 'string' && rawObj.governmentHint.trim()
        ? rawObj.governmentHint.trim()
        : undefined,
    examplePl,
    exampleRu,
    srsPromptSentence,
    srsAcceptedAnswers,
  });

  return { card, model };
}

function sanitizeGeneratedExercises(rawList: unknown[]): Exercise[] {
  const out: Exercise[] = [];
  const baseStamp = Date.now();

  rawList.forEach((item, idx) => {
    if (!item || typeof item !== 'object') return;
    const raw = { ...(item as Record<string, unknown>) };
    raw.id = `ai-drill-${baseStamp}-${idx + 1}`;

    if (
      raw.difficulty !== 1 &&
      raw.difficulty !== 2 &&
      raw.difficulty !== 3
    ) {
      raw.difficulty = 2;
    }

    if (
      raw.type === 'multiple_choice' &&
      Array.isArray(raw.options) &&
      raw.options.length >= 2
    ) {
      raw.options = raw.options.map((opt, j) => {
        const o = (opt && typeof opt === 'object' ? opt : {}) as Record<
          string,
          unknown
        >;
        return {
          id:
            typeof o.id === 'string' && o.id.trim()
              ? o.id.trim()
              : `opt-${j + 1}`,
          text: String(o.text ?? ''),
          isCorrect: Boolean(o.isCorrect),
          feedbackRu: String(o.feedbackRu ?? 'Проверьте это правило.'),
        };
      });
      const opts = raw.options as Array<{ isCorrect: boolean }>;
      if (!opts.some((o) => o.isCorrect)) {
        opts[0].isCorrect = true;
      }
    }

    if (raw.type === 'word_bank' && Array.isArray(raw.targetSentences)) {
      const target = String(raw.targetSentences[0] ?? '').trim();
      if (target) {
        const targetWords = target.split(/\s+/).filter(Boolean);
        const existingTokens = Array.isArray(raw.tokens)
          ? raw.tokens.map((t) => String(t).trim()).filter(Boolean)
          : [];
        const pool = [...existingTokens];
        const needed = [...targetWords];
        for (const w of needed) {
          const foundIdx = pool.indexOf(w);
          if (foundIdx === -1) {
            existingTokens.push(w);
          } else {
            pool.splice(foundIdx, 1);
          }
        }
        raw.tokens = existingTokens;
      }
    }

    const parsed = ExerciseSchema.safeParse(raw);
    if (parsed.success) {
      out.push(parsed.data as Exercise);
    }
  });

  return out;
}

export async function generatePolishDrillWithGemini(params: {
  request: AiGenerateDrillRequest;
  config?: GeminiClientConfig;
}): Promise<{ exercises: Exercise[]; model: string }> {
  const { request } = params;

  const prompt = `You are a Polish language teacher generating ${request.count} personalized practice exercises at level ${request.level} for a Russian/Belarusian learner to fix their real mistakes.

Learner's weak grammar topics: ${request.weakGrammarTags.join('; ') || 'General Polish grammar & cases'}
Caught interference tags: ${request.interferenceTags.join(', ') || 'None yet'}
Recent wrong inputs by learner: ${request.sampleErrors.join(' | ') || 'None yet'}
Vocabulary to recycle (SRS due words): ${request.dueVocabPl.join(', ') || 'Everyday Polish A1–B1 vocabulary'}

Generate ${request.count} varied exercises mixing ONLY these 4 "type" values:
- "multiple_choice" (2-3 options, exactly 1 has isCorrect: true)
- "cloze_input" (sentenceTemplate MUST have {{0}} and matching blanks array)
- "word_bank" (targetSentences array of 1 sentence; tokens array MUST include every exact space-separated word of targetSentences[0] WITH attached punctuation, plus 1-2 distractor tokens)
- "free_translation" (promptRu translates Russian -> Polish, acceptedAnswers array, optional hintTokens)

Valid "skill" values: "grammar" | "writing" | "vocabulary" | "reading"
Valid "difficulty" values: 1, 2, or 3
Write promptRu, explanationRu, and feedbackRu in clear, supportive Russian. Polish sentences MUST have exact Polish diacritics.

Respond strictly in JSON:
{
  "exercises": [
    {
      "id": "ex-1",
      "type": "cloze_input",
      "skill": "grammar",
      "difficulty": 2,
      "promptRu": "...",
      "grammarTag": "...",
      "explanationRu": "...",
      "sentenceTemplate": "... {{0}} ...",
      "blanks": [{ "acceptedAnswers": ["..."], "baseWordHint": "..." }]
    }
  ]
}`;

  const { json, model } = await callAiGenerateJson({
    config: params.config,
    prompt,
    temperature: 0.4,
    timeoutMs: 30_000,
  });

  const rawList = Array.isArray((json as { exercises?: unknown }).exercises)
    ? ((json as { exercises: unknown[] }).exercises)
    : [];
  const exercises = sanitizeGeneratedExercises(rawList);
  if (exercises.length === 0) {
    throw new Error('AI-провайдер не вернул ни одного валидного упражнения.');
  }

  return { exercises, model };
}
