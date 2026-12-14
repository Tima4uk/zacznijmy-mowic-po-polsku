/**
 * Централизованный переключатель AI-функций (Groq / Gemini: AI-собеседник,
 * AI-разбор экзамена B1, AI-тренировки, AI-словарь и серверный STT /api/stt).
 * По умолчанию управляется возможностями сервера (/api/health -> aiEvaluate / stt):
 * пока в .env на VPS не задан GROQ_API_KEY или GEMINI_API_KEY, AI полностью скрыт.
 * Для жёсткого отключения при сборке задайте NEXT_PUBLIC_DISABLE_AI=true.
 */
export const AI_FEATURES_ENABLED = process.env.NEXT_PUBLIC_DISABLE_AI !== 'true';
