import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { z } from 'zod';
import { AppBackupPayload, AppBackupSchema } from '../lib/backup';
import { mergeSyncPayloads } from '../lib/sync-merge';
import {
  PolskiServerRepository,
  createSqliteRepository,
  hashSyncKey,
  openPolskiSqliteDb,
} from './sqlite';
import {
  TtsGeneratorFn,
  TtsRateLimitError,
  TtsValidationError,
  synthesizeOrReadCachedMp3,
} from './tts';
import { SendPushFn, initOrLoadVapidConfig } from './push';
import {
  AiEnrichWordRequestSchema,
  AiEvaluateRequestSchema,
  AiGenerateDrillRequestSchema,
  AiRoleplayRequestSchema,
} from '../lib/ai-client';
import {
  GeminiClientConfig,
  enrichPolishWordWithGemini,
  evaluatePolishExamWithGemini,
  generatePolishDrillWithGemini,
  isAiConfigured,
  resolvePrimaryAiProvider,
  runPolishRoleplayTurnWithGemini,
  transcribePolishAudioWithGemini,
} from './gemini';
import { createRequire } from 'node:module';
import type { PushSubscription } from 'web-push';

const require = createRequire(import.meta.url);
const webPush = require('web-push') as typeof import('web-push');

const MAX_BODY_BYTES = 10 * 1024 * 1024; // 10 MB

const SttBodySchema = z.object({
  audioBase64: z.string().min(16),
  mimeType: z.string().optional(),
  hintPl: z.string().max(400).optional(),
});

const SubscribeBodySchema = z.object({
  subscription: z.object({
    endpoint: z.string().url(),
    keys: z.object({
      p256dh: z.string().min(1),
      auth: z.string().min(1),
    }),
  }),
  profileId: z.string().min(1),
  profileName: z.string().max(60).optional(),
  syncKey: z.string().optional(),
  timezone: z.string().min(1).default('Europe/Warsaw'),
  reminderTime: z
    .string()
    .regex(/^\d{2}:\d{2}$/)
    .default('19:00'),
  dailyGoalExercises: z.number().int().min(1).max(200).default(10),
  enabled: z.boolean().default(true),
  snapshot: z
    .object({
      todayDate: z.string().optional(),
      todayExercisesDone: z.number().optional(),
      lastActivityDate: z.string().optional(),
      streakDays: z.number().optional(),
      dueSrsCount: z.number().optional(),
    })
    .default({}),
});

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.mp3': 'audio/mpeg',
  '.txt': 'text/plain; charset=utf-8',
};

function setCorsHeaders(
  req: http.IncomingMessage,
  res: http.ServerResponse,
  corsOriginRaw: string
): void {
  const raw = (corsOriginRaw || '*').trim();
  if (raw === '*') {
    res.setHeader('Access-Control-Allow-Origin', '*');
  } else {
    const allowed = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const reqOrigin =
      typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
    if (reqOrigin && allowed.includes(reqOrigin)) {
      res.setHeader('Access-Control-Allow-Origin', reqOrigin);
      res.setHeader('Vary', 'Origin');
    } else if (allowed.length === 1) {
      res.setHeader('Access-Control-Allow-Origin', allowed[0]);
      res.setHeader('Vary', 'Origin');
    }
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization'
  );
}

function sendJson(
  res: http.ServerResponse,
  statusCode: number,
  body: unknown
): void {
  const json = JSON.stringify(body);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(json);
}

async function readJsonBody(req: http.IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf-8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}

async function serveFileWithRange(
  req: http.IncomingMessage,
  res: http.ServerResponse,
  filePath: string,
  contentType: string,
  cacheControl: string
): Promise<void> {
  const stat = await fs.promises.stat(filePath);
  const totalSize = stat.size;
  const rangeHeader = req.headers.range;

  if (rangeHeader && rangeHeader.startsWith('bytes=')) {
    const [startStr, endStr] = rangeHeader.replace('bytes=', '').split('-');
    let start = startStr ? Number(startStr) : 0;
    let end = endStr ? Number(endStr) : totalSize - 1;

    if (!startStr && endStr) {
      const suffixLength = Number(endStr);
      start = Math.max(0, totalSize - suffixLength);
      end = totalSize - 1;
    }

    if (
      Number.isNaN(start) ||
      Number.isNaN(end) ||
      start < 0 ||
      start >= totalSize ||
      end < start
    ) {
      res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
      res.end();
      return;
    }

    end = Math.min(end, totalSize - 1);
    const chunkSize = end - start + 1;

    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${totalSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    'Accept-Ranges': 'bytes',
    'Content-Length': totalSize,
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  });
  fs.createReadStream(filePath).pipe(res);
}

function getClientIp(req: http.IncomingMessage, trustProxy: boolean): string {
  if (trustProxy) {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.trim()) {
      const parts = forwarded
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (parts.length > 0) {
        return parts[parts.length - 1];
      }
    }
  }
  return req.socket.remoteAddress || 'unknown';
}

function createRateLimiter(maxPerMinute: number): (ip: string) => boolean {
  const buckets = new Map<string, { count: number; resetAt: number }>();
  let lastSweepAt = Date.now();

  return (ip: string): boolean => {
    const now = Date.now();
    if (buckets.size > 200 && now - lastSweepAt > 60_000) {
      lastSweepAt = now;
      for (const [key, entry] of buckets.entries()) {
        if (entry.resetAt <= now) {
          buckets.delete(key);
        }
      }
    }
    const bucket = buckets.get(ip);
    if (!bucket || now >= bucket.resetAt) {
      buckets.set(ip, { count: 1, resetAt: now + 60_000 });
      return true;
    }
    if (bucket.count >= maxPerMinute) {
      return false;
    }
    bucket.count++;
    return true;
  };
}

export interface PolskiServerHandle {
  server: http.Server;
  repo: PolskiServerRepository;
  vapidPublicKey: string;
  close: () => Promise<void>;
}

export function createPolskiHttpServer(options: {
  dataDir: string;
  staticDir?: string;
  ttsGenerator?: TtsGeneratorFn;
  sendPush?: SendPushFn;
  gemini?: GeminiClientConfig;
  rateLimitPerMinute?: number;
  aiRateLimitPerMinute?: number;
  trustProxy?: boolean;
  requireAiAuth?: boolean;
  allowedSyncKeys?: string[];
  corsOrigin?: string;
  ttsMaxCacheFiles?: number;
  ttsMaxCacheBytes?: number;
}): PolskiServerHandle {
  const sqliteDb = openPolskiSqliteDb(options.dataDir);
  const repo = createSqliteRepository(sqliteDb);
  const vapid = initOrLoadVapidConfig(repo);
  const staticRoot = options.staticDir ? path.resolve(options.staticDir) : null;
  const maxPerMinute = options.rateLimitPerMinute ?? 60;
  const aiMaxPerMinute =
    options.aiRateLimitPerMinute ??
    (Number(process.env.AI_RATE_LIMIT_PER_MIN || '15') || 15);
  const trustProxy =
    options.trustProxy ??
    (process.env.TRUST_PROXY === '1' || process.env.TRUST_PROXY === 'true');
  const corsOrigin = options.corsOrigin ?? process.env.CORS_ORIGIN ?? '*';

  const checkGeneralRateLimit = createRateLimiter(maxPerMinute);
  const checkAiRateLimit = createRateLimiter(aiMaxPerMinute);

  const rawAllowedKeys =
    options.allowedSyncKeys ??
    (process.env.ALLOWED_SYNC_KEYS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  const allowedKeyHashes = rawAllowedKeys.map((k) =>
    Buffer.from(hashSyncKey(k), 'hex')
  );

  const extractBearerToken = (req: http.IncomingMessage): string => {
    const authHeader = req.headers.authorization || '';
    return authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  };

  const isSyncKeyAllowed = (token: string): boolean => {
    if (allowedKeyHashes.length === 0) return true;
    const candidate = Buffer.from(hashSyncKey(token), 'hex');
    return allowedKeyHashes.some(
      (allowed) =>
        allowed.length === candidate.length &&
        crypto.timingSafeEqual(allowed, candidate)
    );
  };

  const aiAuthRequired =
    options.requireAiAuth ??
    (process.env.REQUIRE_AI_AUTH === '1' ||
      process.env.REQUIRE_AI_AUTH === 'true' ||
      allowedKeyHashes.length > 0);

  const checkAiAccess = (
    req: http.IncomingMessage,
    res: http.ServerResponse,
    clientIp: string
  ): boolean => {
    if (!checkAiRateLimit(clientIp)) {
      sendJson(res, 429, {
        error: 'Слишком много AI-запросов. Повторите через минуту.',
      });
      return false;
    }
    if (aiAuthRequired) {
      const token = extractBearerToken(req);
      if (token.length < 8) {
        sendJson(res, 401, {
          error: 'Требуется код синхронизации (Bearer) для доступа к AI-функциям.',
        });
        return false;
      }
      if (!isSyncKeyAllowed(token)) {
        sendJson(res, 403, { error: 'Неверный код доступа к этому серверу.' });
        return false;
      }
    }
    return true;
  };

  const server = http.createServer(async (req, res) => {
    setCorsHeaders(req, res, corsOrigin);
    const clientIp = getClientIp(req, trustProxy);

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const reqUrl = new URL(
      req.url || '/',
      `http://${req.headers.host || 'localhost'}`
    );
    const pathname = reqUrl.pathname;

    try {
      // 1. Health & capabilities
      if (req.method === 'GET' && pathname === '/api/health') {
        const hasAi = isAiConfigured(options.gemini);
        sendJson(res, 200, {
          ok: true,
          tts: true,
          webPush: true,
          stt: hasAi,
          aiEvaluate: hasAi,
          aiProvider: resolvePrimaryAiProvider(options.gemini),
          aiAuthRequired,
          vapidPublicKey: vapid.publicKey,
          timestamp: Date.now(),
        });
        return;
      }

      // 2. Cloud Sync (Local-First Merge)
      if (req.method === 'POST' && pathname === '/api/sync') {
        if (!checkGeneralRateLimit(clientIp)) {
          sendJson(res, 429, { error: 'Слишком много запросов. Повторите через минуту.' });
          return;
        }

        const token = extractBearerToken(req);
        if (token.length < 8) {
          sendJson(res, 401, {
            error: 'Требуется код синхронизации (минимум 8 символов).',
          });
          return;
        }
        if (!isSyncKeyAllowed(token)) {
          sendJson(res, 403, { error: 'Неверный код доступа к этому серверу.' });
          return;
        }

        const body = (await readJsonBody(req)) as { payload?: unknown };
        const parsed = AppBackupSchema.safeParse(body?.payload);
        if (!parsed.success) {
          sendJson(res, 400, {
            error: 'Некорректная структура данных синхронизации.',
          });
          return;
        }

        const accountHash = hashSyncKey(token);
        const existingRaw = repo.getSyncPayload(accountHash);
        let merged: AppBackupPayload = parsed.data;

        if (existingRaw) {
          try {
            const remoteParsed = AppBackupSchema.safeParse(
              JSON.parse(existingRaw)
            );
            if (remoteParsed.success) {
              merged = mergeSyncPayloads(parsed.data, remoteParsed.data);
            }
          } catch {
            merged = parsed.data;
          }
        }

        repo.putSyncPayload(accountHash, JSON.stringify(merged));
        sendJson(res, 200, { merged, serverTime: Date.now() });
        return;
      }

      // 3. Server Neural TTS (/api/tts?text=...&voice=female|male)
      if (req.method === 'GET' && pathname === '/api/tts') {
        const text = reqUrl.searchParams.get('text') || '';
        const voice = reqUrl.searchParams.get('voice') === 'male' ? 'male' : 'female';

        const { filePath } = await synthesizeOrReadCachedMp3({
          dataDir: options.dataDir,
          text,
          voice,
          generator: options.ttsGenerator,
          maxCacheFiles: options.ttsMaxCacheFiles,
          maxCacheBytes: options.ttsMaxCacheBytes,
          onCacheMiss: () => {
            if (!checkGeneralRateLimit(clientIp)) {
              throw new TtsRateLimitError('Превышен лимит запросов синтеза речи.');
            }
          },
        });

        await serveFileWithRange(
          req,
          res,
          filePath,
          'audio/mpeg',
          'public, max-age=31536000, immutable'
        );
        return;
      }

      // 4. Web Push endpoints
      if (req.method === 'GET' && pathname === '/api/push/vapid-public-key') {
        sendJson(res, 200, { publicKey: vapid.publicKey });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/push/subscribe') {
        if (!checkGeneralRateLimit(clientIp)) {
          sendJson(res, 429, { error: 'Слишком много запросов.' });
          return;
        }
        const rawBody = await readJsonBody(req);
        const parsed = SubscribeBodySchema.safeParse(rawBody);
        if (!parsed.success) {
          sendJson(res, 400, { error: 'Некорректные данные Web Push подписки.' });
          return;
        }
        const {
          subscription,
          profileId,
          profileName,
          syncKey,
          timezone,
          reminderTime,
          dailyGoalExercises,
          enabled,
          snapshot,
        } = parsed.data;
        const accountHash =
          syncKey && syncKey.trim().length >= 8
            ? hashSyncKey(syncKey)
            : null;

        repo.upsertPushSubscription({
          endpoint: subscription.endpoint,
          subscriptionJson: JSON.stringify(subscription),
          profileId,
          profileName: profileName?.trim() || '',
          accountHash,
          timezone,
          reminderTime,
          dailyGoalExercises,
          enabled,
          snapshot,
        });
        sendJson(res, 200, { ok: true });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/push/unsubscribe') {
        if (!checkGeneralRateLimit(clientIp)) {
          sendJson(res, 429, { error: 'Слишком много запросов.' });
          return;
        }
        const body = (await readJsonBody(req)) as {
          endpoint?: unknown;
          profileId?: unknown;
        };
        if (typeof body?.endpoint !== 'string' || !body.endpoint) {
          sendJson(res, 400, { error: 'Отсутствует endpoint.' });
          return;
        }
        const profileId =
          typeof body.profileId === 'string' && body.profileId.trim()
            ? body.profileId.trim()
            : undefined;
        repo.deletePushSubscription(body.endpoint, profileId);
        const remainingForEndpoint = repo.countPushSubscriptionsForEndpoint(
          body.endpoint
        );
        sendJson(res, 200, { ok: true, remainingForEndpoint });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/push/test') {
        if (!checkGeneralRateLimit(clientIp)) {
          sendJson(res, 429, { error: 'Слишком много запросов.' });
          return;
        }
        const body = (await readJsonBody(req)) as {
          endpoint?: unknown;
          profileId?: unknown;
          title?: unknown;
          body?: unknown;
        };
        if (typeof body?.endpoint !== 'string' || !body.endpoint) {
          sendJson(res, 400, { error: 'Отсутствует endpoint.' });
          return;
        }
        const profileId =
          typeof body.profileId === 'string' && body.profileId.trim()
            ? body.profileId.trim()
            : undefined;
        const sub = repo.getPushSubscription(body.endpoint, profileId);
        if (!sub) {
          sendJson(res, 404, { error: 'Подписка не найдена на сервере.' });
          return;
        }
        const parsedSub = JSON.parse(
          sub.subscriptionJson
        ) as PushSubscription;
        const sendFn =
          options.sendPush ??
          ((s, payload) => webPush.sendNotification(s, payload));
        await sendFn(
          parsedSub,
          JSON.stringify({
            title:
              typeof body.title === 'string' && body.title
                ? body.title
                : '🦉 Czas na polski!',
            body:
              typeof body.body === 'string' && body.body
                ? body.body
                : 'Тестовый Web Push с вашего VPS работает!',
            tag: `polish-study-reminder-test-${sub.profileId}`,
            profileId: sub.profileId,
            url: `/?profile=${encodeURIComponent(sub.profileId)}`,
          })
        );
        sendJson(res, 200, { ok: true });
        return;
      }

      // 5. AI Speech-to-Text (/api/stt) & B1 Exam Evaluation (/api/evaluate) via Groq / Gemini
      if (req.method === 'POST' && pathname === '/api/stt') {
        if (!checkAiAccess(req, res, clientIp)) {
          return;
        }
        if (!isAiConfigured(options.gemini)) {
          sendJson(res, 503, {
            error:
              'Серверное распознавание речи не настроено (добавьте GROQ_API_KEY или GEMINI_API_KEY в .env на VPS).',
          });
          return;
        }
        const rawBody = await readJsonBody(req);
        const parsed = SttBodySchema.safeParse(rawBody);
        if (!parsed.success) {
          sendJson(res, 400, { error: 'Некорректные аудиоданные для распознавания.' });
          return;
        }
        const result = await transcribePolishAudioWithGemini({
          audioBase64: parsed.data.audioBase64,
          mimeType: parsed.data.mimeType || 'audio/webm',
          hintPl: parsed.data.hintPl,
          config: options.gemini,
        });
        sendJson(res, 200, result);
        return;
      }

      if (req.method === 'POST' && pathname === '/api/evaluate') {
        if (!checkAiAccess(req, res, clientIp)) {
          return;
        }
        if (!isAiConfigured(options.gemini)) {
          sendJson(res, 503, {
            error:
              'AI-проверка экзамена не настроена (добавьте GROQ_API_KEY или GEMINI_API_KEY в .env на VPS).',
          });
          return;
        }
        const rawBody = await readJsonBody(req);
        const parsed = AiEvaluateRequestSchema.safeParse(rawBody);
        if (!parsed.success) {
          sendJson(res, 400, { error: 'Некорректные данные для AI-проверки ответа.' });
          return;
        }
        const result = await evaluatePolishExamWithGemini({
          request: parsed.data,
          config: options.gemini,
        });
        sendJson(res, 200, result);
        return;
      }

      if (
        req.method === 'POST' &&
        (pathname === '/api/ai/roleplay' ||
          pathname === '/api/ai/enrich-word' ||
          pathname === '/api/ai/generate-drill')
      ) {
        if (!checkAiAccess(req, res, clientIp)) {
          return;
        }
        if (!isAiConfigured(options.gemini)) {
          sendJson(res, 503, {
            error:
              'AI-функции не настроены (добавьте GROQ_API_KEY или GEMINI_API_KEY в .env на VPS).',
          });
          return;
        }
        const rawBody = await readJsonBody(req);

        if (pathname === '/api/ai/roleplay') {
          const parsed = AiRoleplayRequestSchema.safeParse(rawBody);
          if (!parsed.success) {
            sendJson(res, 400, { error: 'Некорректные данные для диалога.' });
            return;
          }
          sendJson(
            res,
            200,
            await runPolishRoleplayTurnWithGemini({
              request: parsed.data,
              config: options.gemini,
            })
          );
          return;
        }

        if (pathname === '/api/ai/enrich-word') {
          const parsed = AiEnrichWordRequestSchema.safeParse(rawBody);
          if (!parsed.success) {
            sendJson(res, 400, { error: 'Введите слово или фразу.' });
            return;
          }
          sendJson(
            res,
            200,
            await enrichPolishWordWithGemini({
              request: parsed.data,
              config: options.gemini,
            })
          );
          return;
        }

        const parsed = AiGenerateDrillRequestSchema.safeParse(rawBody);
        if (!parsed.success) {
          sendJson(res, 400, { error: 'Некорректные параметры генерации тренировки.' });
          return;
        }
        sendJson(
          res,
          200,
          await generatePolishDrillWithGemini({
            request: parsed.data,
            config: options.gemini,
          })
        );
        return;
      }

      if (pathname.startsWith('/api/')) {
        sendJson(res, 404, { error: 'API маршрут не найден' });
        return;
      }

      // 5. Static frontend assets from ./out with HTTP 206 Range for MP3 audio
      if (!staticRoot || (req.method !== 'GET' && req.method !== 'HEAD')) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      const decodedPath = decodeURIComponent(pathname);
      const safeRelPath = path
        .normalize(decodedPath)
        .replace(/^(\.\.(\/|\\|$))+/, '')
        .replace(/^[/\\]+/, '');
      let candidate = path.resolve(staticRoot, safeRelPath);

      if (
        candidate !== staticRoot &&
        !candidate.startsWith(staticRoot + path.sep)
      ) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      let exists = false;
      try {
        const st = await fs.promises.stat(candidate);
        if (st.isDirectory()) {
          candidate = path.join(candidate, 'index.html');
        }
        await fs.promises.access(candidate, fs.constants.R_OK);
        exists = true;
      } catch {
        exists = false;
      }

      if (!exists && !path.extname(candidate)) {
        const htmlCandidate = `${candidate}.html`;
        try {
          await fs.promises.access(htmlCandidate, fs.constants.R_OK);
          candidate = htmlCandidate;
          exists = true;
        } catch {
          exists = false;
        }
      }

      if (!exists) {
        const notFoundPage = path.join(staticRoot, '404.html');
        try {
          const stat404 = await fs.promises.stat(notFoundPage);
          res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8',
            'Content-Length': stat404.size,
          });
          fs.createReadStream(notFoundPage).pipe(res);
          return;
        } catch {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
      }

      const ext = path.extname(candidate).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      const isImmutableChunk = decodedPath.startsWith('/_next/static/');
      const cacheControl =
        ext === '.html' || decodedPath === '/sw.js'
          ? 'no-cache'
          : isImmutableChunk || ext === '.mp3'
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=3600';

      if (ext === '.mp3') {
        await serveFileWithRange(req, res, candidate, contentType, cacheControl);
      } else {
        const stat = await fs.promises.stat(candidate);
        res.writeHead(200, {
          'Content-Type': contentType,
          'Content-Length': stat.size,
          'Cache-Control': cacheControl,
        });
        if (req.method === 'HEAD') {
          res.end();
        } else {
          fs.createReadStream(candidate).pipe(res);
        }
      }
    } catch (err) {
      if (err instanceof TtsRateLimitError) {
        sendJson(res, 429, { error: err.message });
        return;
      }
      if (err instanceof TtsValidationError) {
        sendJson(res, 400, { error: err.message });
        return;
      }
      if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
        sendJson(res, 413, { error: 'Размер запроса превышает 10 МБ.' });
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_JSON') {
        sendJson(res, 400, { error: 'Некорректный JSON в теле запроса.' });
        return;
      }
      console.error('Server request error:', err);
      if (!res.headersSent) {
        sendJson(res, 500, { error: 'Внутренняя ошибка сервера.' });
      }
    }
  });

  return {
    server,
    repo,
    vapidPublicKey: vapid.publicKey,
    async close() {
      await new Promise<void>((resolve) => server.close(() => resolve()));
      repo.close();
    },
  };
}
