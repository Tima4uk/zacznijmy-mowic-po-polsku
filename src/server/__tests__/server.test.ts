import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { AddressInfo } from 'node:net';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { createPolskiHttpServer } from '../app';
import { runPushScheduleTick } from '../push';
import { createSqliteRepository, openPolskiSqliteDb } from '../sqlite';
import { AppBackupPayload } from '../../lib/backup';
import { getDefaultNotificationSettings } from '../../lib/notifications';

function makeDevicePayload(
  name: string,
  lessonId: string,
  vocabId: string,
  intervalDays: number,
  lastReviewedAt: number,
  exportedAt: string
): AppBackupPayload {
  return {
    version: 1,
    exportedAt,
    activeProfileId: 'prof-1',
    profiles: [
      {
        id: 'prof-1',
        name,
        avatar: '🦉',
        color: 'indigo',
        createdAt: 1000,
        streakDays: 2,
        lastActiveDate: '2026-12-01',
        totalExercisesSolved: 5,
        correctFirstTryCount: 4,
      },
    ],
    completedItems: [
      {
        profileId: 'prof-1',
        itemId: lessonId,
        moduleId: 'mod-a0-01',
        itemType: 'lesson',
        scorePercent: 90,
        completedAt: lastReviewedAt,
      },
    ],
    srsCards: [
      {
        profileId: 'prof-1',
        vocabId,
        moduleId: 'mod-a0-01',
        stage: 'production',
        intervalDays,
        easeFactor: 2.5,
        repetitions: 2,
        dueTimestamp: lastReviewedAt + intervalDays * 86_400_000,
        lastReviewedAt,
        lapses: 0,
      },
    ],
    interferenceLogs: [],
    customWords: [],
    exerciseStats: [],
    notificationSettingsByProfile: {
      'prof-1': {
        ...getDefaultNotificationSettings('2026-12-01'),
        todayExercisesDone: 3,
        dailyGoalExercises: 10,
        lastActivityDate: '2026-12-01',
      },
    },
    selectedModuleByProfile: { 'prof-1': 'mod-a0-01' },
    deletedProfileIds: {},
    deletedCustomWordIds: {},
  };
}

describe('VPS Node Server API & Scheduler', () => {
  const cleanups: Array<() => Promise<void>> = [];

  afterEach(async () => {
    while (cleanups.length > 0) {
      const fn = cleanups.pop()!;
      await fn();
    }
  });

  async function startTestServer(opts?: {
    ttsGenerator?: (t: string, v: string, out: string) => Promise<void>;
    sendPush?: (sub: unknown, payload: string) => Promise<unknown>;
    gemini?: { apiKey?: string; model?: string; fetchFn?: typeof fetch };
    rateLimitPerMinute?: number;
    aiRateLimitPerMinute?: number;
    trustProxy?: boolean;
    requireAiAuth?: boolean;
    allowedSyncKeys?: string[];
    corsOrigin?: string;
    ttsMaxCacheFiles?: number;
    ttsMaxCacheBytes?: number;
  }) {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'polski-vps-test-'));
    const staticDir = path.join(tmpDir, 'out');
    fs.mkdirSync(staticDir, { recursive: true });
    fs.writeFileSync(path.join(staticDir, 'index.html'), '<html><body>OK</body></html>');

    const handle = createPolskiHttpServer({
      dataDir: path.join(tmpDir, 'data'),
      staticDir,
      ttsGenerator: opts?.ttsGenerator,
      sendPush: opts?.sendPush as never,
      gemini: opts?.gemini,
      rateLimitPerMinute: opts?.rateLimitPerMinute,
      aiRateLimitPerMinute: opts?.aiRateLimitPerMinute,
      trustProxy: opts?.trustProxy,
      requireAiAuth: opts?.requireAiAuth,
      allowedSyncKeys: opts?.allowedSyncKeys,
      corsOrigin: opts?.corsOrigin,
      ttsMaxCacheFiles: opts?.ttsMaxCacheFiles,
      ttsMaxCacheBytes: opts?.ttsMaxCacheBytes,
    });

    await new Promise<void>((resolve) => {
      handle.server.listen(0, '127.0.0.1', () => resolve());
    });

    const port = (handle.server.address() as AddressInfo).port;
    const baseUrl = `http://127.0.0.1:${port}`;

    cleanups.push(async () => {
      await handle.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    return { handle, baseUrl, tmpDir };
  }

  it('1. Serves /api/health with persistent VAPID public key across restarts', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'polski-vapid-test-'));
    const dataDir = path.join(tmpDir, 'data');

    const h1 = createPolskiHttpServer({ dataDir });
    await new Promise<void>((r) => h1.server.listen(0, '127.0.0.1', r));
    const port1 = (h1.server.address() as AddressInfo).port;
    const res1 = await fetch(`http://127.0.0.1:${port1}/api/health`);
    const body1 = (await res1.json()) as { ok: boolean; vapidPublicKey: string };
    expect(res1.status).toBe(200);
    expect(body1.ok).toBe(true);
    expect(body1.vapidPublicKey.length).toBeGreaterThan(20);
    await h1.close();

    const h2 = createPolskiHttpServer({ dataDir });
    expect(h2.vapidPublicKey).toBe(body1.vapidPublicKey);
    await h2.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('2. Enforces syncKey auth and performs 2-device lossless merge via POST /api/sync', async () => {
    const { baseUrl } = await startTestServer();

    const badAuth = await fetch(`${baseUrl}/api/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer short',
      },
      body: JSON.stringify({ payload: {} }),
    });
    expect(badAuth.status).toBe(401);

    const payloadA = makeDevicePayload(
      'Тимур',
      'les-a0-01-1',
      'voc-byc',
      4,
      10_000,
      '2026-12-01T10:00:00.000Z'
    );
    const syncA = await fetch(`${baseUrl}/api/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer pl-sync-key-1234',
      },
      body: JSON.stringify({ payload: payloadA }),
    });
    expect(syncA.status).toBe(200);

    const payloadB = makeDevicePayload(
      'Тимур',
      'les-a0-01-2',
      'voc-sklep',
      10,
      20_000,
      '2026-12-01T11:00:00.000Z'
    );
    const syncB = await fetch(`${baseUrl}/api/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer pl-sync-key-1234',
      },
      body: JSON.stringify({ payload: payloadB }),
    });
    expect(syncB.status).toBe(200);
    const bodyB = (await syncB.json()) as { merged: AppBackupPayload };

    expect(bodyB.merged.completedItems.map((i) => i.itemId).sort()).toEqual([
      'les-a0-01-1',
      'les-a0-01-2',
    ]);
    expect(bodyB.merged.srsCards.map((c) => c.vocabId).sort()).toEqual([
      'voc-byc',
      'voc-sklep',
    ]);
  });

  it('3. Caches generated MP3s on /api/tts and supports HTTP 206 Range requests', async () => {
    const ttsSpy = vi.fn(async (_text: string, _voice: string, outPath: string) => {
      await fs.promises.writeFile(outPath, Buffer.from('FAKE_MP3_HEADER_0123456789'));
    });
    const { baseUrl } = await startTestServer({ ttsGenerator: ttsSpy });

    const r1 = await fetch(`${baseUrl}/api/tts?text=${encodeURIComponent('zaświadczenie')}`);
    expect(r1.status).toBe(200);
    expect(r1.headers.get('content-type')).toBe('audio/mpeg');
    expect(ttsSpy).toHaveBeenCalledTimes(1);

    // Second request uses disk cache + Range header returns 206 Partial Content
    const r2 = await fetch(
      `${baseUrl}/api/tts?text=${encodeURIComponent('zaświadczenie')}`,
      { headers: { Range: 'bytes=0-3' } }
    );
    expect(r2.status).toBe(206);
    expect(r2.headers.get('content-range')).toMatch(/^bytes 0-3\//);
    expect(await r2.text()).toBe('FAKE');
    expect(ttsSpy).toHaveBeenCalledTimes(1);
  });

  it('4. Schedules Web Push once per day at reminderTime and removes expired 410 subscriptions', async () => {
    const { handle, baseUrl } = await startTestServer();
    const sendPushSpy = vi.fn(async () => ({ statusCode: 201 }));

    const subRes = await fetch(`${baseUrl}/api/push/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: {
          endpoint: 'https://push.example.test/sub-1',
          keys: { p256dh: 'p256dh-key', auth: 'auth-key' },
        },
        profileId: 'prof-1',
        timezone: 'Europe/Warsaw',
        reminderTime: '19:00',
        dailyGoalExercises: 10,
        enabled: true,
        snapshot: {
          todayDate: '2026-12-01',
          todayExercisesDone: 3,
          streakDays: 4,
          dueSrsCount: 2,
        },
      }),
    });
    expect(subRes.status).toBe(200);

    // Before reminder time (18:30 CET = 17:30 UTC in December) -> should NOT fire
    const beforeTick = await runPushScheduleTick({
      repo: handle.repo,
      sendPush: sendPushSpy,
      now: new Date('2026-12-01T17:30:00.000Z'),
    });
    expect(beforeTick.sent).toBe(0);

    // After reminder time (19:05 CET = 18:05 UTC in December) -> fires once
    const afterTick = await runPushScheduleTick({
      repo: handle.repo,
      sendPush: sendPushSpy,
      now: new Date('2026-12-01T18:05:00.000Z'),
    });
    expect(afterTick.sent).toBe(1);
    expect(sendPushSpy).toHaveBeenCalledTimes(1);

    // Same day repeat tick -> idempotent (0 sent)
    const duplicateTick = await runPushScheduleTick({
      repo: handle.repo,
      sendPush: sendPushSpy,
      now: new Date('2026-12-01T18:30:00.000Z'),
    });
    expect(duplicateTick.sent).toBe(0);

    // Next day with 410 Gone -> deletes expired subscription
    const expiredSpy = vi.fn(async () => {
      throw Object.assign(new Error('Gone'), { statusCode: 410 });
    });
    const nextDayTick = await runPushScheduleTick({
      repo: handle.repo,
      sendPush: expiredSpy,
      now: new Date('2026-12-02T18:05:00.000Z'),
    });
    expect(nextDayTick.deleted).toBe(1);
    expect(handle.repo.listEnabledPushSubscriptions()).toHaveLength(0);
  });

  it('5. Supports multiple profiles on the same Push endpoint and migrates v1 SQLite', async () => {
    const { handle, baseUrl } = await startTestServer();
    const sharedSub = {
      endpoint: 'https://push.example.test/shared-tablet',
      keys: { p256dh: 'p256dh-shared', auth: 'auth-shared' },
    };

    const subAnya = await fetch(`${baseUrl}/api/push/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: sharedSub,
        profileId: 'prof-1',
        profileName: 'Аня',
        timezone: 'Europe/Warsaw',
        reminderTime: '19:00',
        dailyGoalExercises: 10,
        enabled: true,
        snapshot: {
          todayDate: '2026-12-01',
          todayExercisesDone: 2,
          streakDays: 3,
          dueSrsCount: 1,
        },
      }),
    });
    expect(subAnya.status).toBe(200);

    const subPasha = await fetch(`${baseUrl}/api/push/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: sharedSub,
        profileId: 'prof-2',
        profileName: 'Паша',
        timezone: 'Europe/Warsaw',
        reminderTime: '19:00',
        dailyGoalExercises: 10,
        enabled: true,
        snapshot: {
          todayDate: '2026-12-01',
          todayExercisesDone: 4,
          streakDays: 5,
          dueSrsCount: 0,
        },
      }),
    });
    expect(subPasha.status).toBe(200);
    expect(handle.repo.listEnabledPushSubscriptions()).toHaveLength(2);

    const sentPayloads: Array<{
      title: string;
      tag: string;
      url: string;
      profileId: string;
    }> = [];
    const sendPushSpy = vi.fn(async (_sub: unknown, payloadJson: string) => {
      sentPayloads.push(JSON.parse(payloadJson));
      return { statusCode: 201 };
    });

    const tick = await runPushScheduleTick({
      repo: handle.repo,
      sendPush: sendPushSpy,
      now: new Date('2026-12-01T18:05:00.000Z'),
    });
    expect(tick.sent).toBe(2);
    expect(sentPayloads).toHaveLength(2);

    const anyaPayload = sentPayloads.find((p) => p.profileId === 'prof-1');
    const pashaPayload = sentPayloads.find((p) => p.profileId === 'prof-2');
    expect(anyaPayload?.title).toMatch(/^Аня: /);
    expect(anyaPayload?.tag).toBe('polish-daily-missed-progress-prof-1');
    expect(anyaPayload?.url).toBe('/?profile=prof-1');
    expect(pashaPayload?.title).toMatch(/^Паша: /);
    expect(pashaPayload?.tag).toBe('polish-daily-missed-progress-prof-2');
    expect(pashaPayload?.url).toBe('/?profile=prof-2');

    // Unsubscribe only prof-2 -> prof-1 must stay enabled
    const unsubPasha = await fetch(`${baseUrl}/api/push/unsubscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        endpoint: sharedSub.endpoint,
        profileId: 'prof-2',
      }),
    });
    expect(unsubPasha.status).toBe(200);
    const unsubBody = (await unsubPasha.json()) as {
      ok: boolean;
      remainingForEndpoint: number;
    };
    expect(unsubBody.remainingForEndpoint).toBe(1);
    const remaining = handle.repo.listEnabledPushSubscriptions();
    expect(remaining).toHaveLength(1);
    expect(remaining[0].profileId).toBe('prof-1');

    // Legacy v1 SQLite migration test (endpoint TEXT PRIMARY KEY, no profile_name column)
    const legacyTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'polski-v1-mig-'));
    try {
      const legacyDbPath = path.join(legacyTmp, 'polski.sqlite');
      const require = createRequire(import.meta.url);
      const { DatabaseSync } = require('node:sqlite') as {
        DatabaseSync: new (filename: string) => {
          exec(sql: string): void;
          close(): void;
        };
      };
      const legacyDb = new DatabaseSync(legacyDbPath);
      legacyDb.exec(`
        CREATE TABLE server_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at INTEGER NOT NULL);
        CREATE TABLE sync_accounts (account_hash TEXT PRIMARY KEY, payload_json TEXT NOT NULL, updated_at INTEGER NOT NULL);
        CREATE TABLE push_subscriptions (
          endpoint TEXT PRIMARY KEY,
          subscription_json TEXT NOT NULL,
          profile_id TEXT NOT NULL,
          account_hash TEXT,
          timezone TEXT NOT NULL DEFAULT 'Europe/Warsaw',
          reminder_time TEXT NOT NULL DEFAULT '19:00',
          daily_goal_exercises INTEGER NOT NULL DEFAULT 10,
          enabled INTEGER NOT NULL DEFAULT 1,
          last_pushed_date TEXT NOT NULL DEFAULT '',
          snapshot_json TEXT NOT NULL DEFAULT '{}',
          updated_at INTEGER NOT NULL
        );
        INSERT INTO push_subscriptions (
          endpoint, subscription_json, profile_id, account_hash, timezone,
          reminder_time, daily_goal_exercises, enabled, last_pushed_date, snapshot_json, updated_at
        ) VALUES (
          'https://push.example.test/legacy-ep',
          '{"endpoint":"https://push.example.test/legacy-ep","keys":{"p256dh":"k","auth":"a"}}',
          'prof-legacy-1',
          NULL,
          'Europe/Warsaw',
          '19:00',
          10,
          1,
          '',
          '{}',
          123456
        );
      `);
      legacyDb.close();

      const migratedDb = openPolskiSqliteDb(legacyTmp);
      const migratedRepo = createSqliteRepository(migratedDb);
      migratedRepo.upsertPushSubscription({
        endpoint: 'https://push.example.test/legacy-ep',
        subscriptionJson:
          '{"endpoint":"https://push.example.test/legacy-ep","keys":{"p256dh":"k","auth":"a"}}',
        profileId: 'prof-legacy-2',
        profileName: 'Денис',
        accountHash: null,
        timezone: 'Europe/Warsaw',
        reminderTime: '20:00',
        dailyGoalExercises: 12,
        enabled: true,
        snapshot: {},
      });

      const migratedRows = migratedRepo.listEnabledPushSubscriptions();
      expect(migratedRows.map((r) => r.profileId).sort()).toEqual([
        'prof-legacy-1',
        'prof-legacy-2',
      ]);
      migratedRepo.close();
    } finally {
      fs.rmSync(legacyTmp, { recursive: true, force: true });
    }
  });

  it('6. Reports Gemini STT capability and transcribes Polish audio via /api/stt', async () => {
    const prevKey = process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_API_KEY;
    try {
      const noAi = await startTestServer();
      const healthNoAi = (await (
        await fetch(`${noAi.baseUrl}/api/health`)
      ).json()) as { stt: boolean; aiEvaluate: boolean };
      expect(healthNoAi.stt).toBe(false);
      expect(healthNoAi.aiEvaluate).toBe(false);

      const unconfiguredRes = await fetch(`${noAi.baseUrl}/api/stt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',
          mimeType: 'audio/webm;codecs=opus',
        }),
      });
      expect(unconfiguredRes.status).toBe(503);

      let capturedUrl = '';
      let capturedRole = '';
      let capturedMime = '';
      const mockFetch = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
        capturedUrl = String(url);
        const parsed = JSON.parse(String(init?.body || '{}')) as {
          contents?: Array<{
            role?: string;
            parts?: Array<{ inlineData?: { mimeType?: string } }>;
          }>;
        };
        capturedRole = parsed.contents?.[0]?.role ?? '';
        capturedMime =
          parsed.contents?.[0]?.parts?.[1]?.inlineData?.mimeType ?? '';
        return new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [
                    {
                      text: JSON.stringify({
                        transcript: 'Dzień dobry, nazywam się Anna.',
                      }),
                    },
                  ],
                },
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      });

      const withAi = await startTestServer({
        gemini: { apiKey: 'test-gemini-key', fetchFn: mockFetch as typeof fetch },
      });

      const healthWithAi = (await (
        await fetch(`${withAi.baseUrl}/api/health`)
      ).json()) as { stt: boolean; aiEvaluate: boolean };
      expect(healthWithAi.stt).toBe(true);
      expect(healthWithAi.aiEvaluate).toBe(true);

      const sttRes = await fetch(`${withAi.baseUrl}/api/stt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',
          mimeType: 'audio/webm;codecs=opus',
          hintPl: 'Dzień dobry',
        }),
      });
      expect(sttRes.status).toBe(200);
      const sttData = (await sttRes.json()) as {
        transcript: string;
        model: string;
      };
      expect(sttData.transcript).toBe('Dzień dobry, nazywam się Anna.');
      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(capturedUrl).toBe(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent'
      );
      expect(capturedRole).toBe('user');
      expect(capturedMime).toBe('audio/webm');

      // AQ. key must automatically route to Vertex AI Express global endpoint
      const vertexMockFetch = vi.fn(async (url: string | URL | Request) => {
        expect(String(url)).toBe(
          'https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-3.8-flash:generateContent'
        );
        return new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [{ text: JSON.stringify({ transcript: 'Cześć!' }) }],
                },
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      });
      const vertexAi = await startTestServer({
        gemini: { apiKey: 'AQ.test-vertex-key', fetchFn: vertexMockFetch as typeof fetch },
      });
      const vertexRes = await fetch(`${vertexAi.baseUrl}/api/stt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',
          mimeType: 'audio/mp4',
        }),
      });
      expect(vertexRes.status).toBe(200);
      expect(((await vertexRes.json()) as { transcript: string }).transcript).toBe('Cześć!');
      expect(vertexMockFetch).toHaveBeenCalledTimes(1);
    } finally {
      if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;
    }
  });

  it('7. Validates and returns structured B1 AI examiner feedback on /api/evaluate', async () => {
    const mockEvaluation = {
      overallScore: 82,
      passed: true,
      cefrEstimate: 'B1',
      summaryRu: 'Хорошее письмо, все пункты задания раскрыты.',
      strengthsRu: ['Вежливое обращение Szanowny Panie', 'Правильный порядок слов'],
      corrections: [
        {
          original: 'nie mam czas',
          corrected: 'nie mam czasu',
          explanationRu: 'После отрицания nie нужен родительный падеж (Dopełniacz).',
          category: 'grammar',
        },
      ],
      improvedVersionPl: 'Szanowny Panie, niestety nie mam czasu w piątek.',
      nextTipRu: 'Проверяйте окончания Dopełniacz после отрицаний.',
    };

    const mockFetch = vi.fn(async () => {
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [{ text: JSON.stringify(mockEvaluation) }],
              },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });

    const { baseUrl } = await startTestServer({
      gemini: { apiKey: 'test-gemini-key', fetchFn: mockFetch as typeof fetch },
    });

    const badRes = await fetch(`${baseUrl}/api/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'writing',
        level: 'B1',
        taskTitlePl: 'Test',
        promptPl: 'Prompt',
        userText: '   ',
      }),
    });
    expect(badRes.status).toBe(400);

    const okRes = await fetch(`${baseUrl}/api/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'writing',
        level: 'B1',
        taskTitlePl: 'E-mail do właściciela mieszkania',
        promptPl: 'Napisz e-mail z prośbą o naprawę pralki.',
        promptRu: 'Напишите письмо с просьбой починить стиральную машину.',
        requirements: ['Указать причину письма'],
        checkpoints: [{ id: 'cp1', labelRu: 'Вежливое обращение' }],
        userText: 'Szanowny Panie, niestety nie mam czas w piątek.',
        minWords: 20,
        maxWords: 80,
      }),
    });
    expect(okRes.status).toBe(200);
    const body = (await okRes.json()) as {
      evaluation: typeof mockEvaluation;
      model: string;
    };
    expect(body.evaluation.overallScore).toBe(82);
    expect(body.evaluation.cefrEstimate).toBe('B1');
    expect(body.evaluation.corrections).toHaveLength(1);
    expect(body.evaluation.corrections[0].corrected).toBe('nie mam czasu');
    expect(body.evaluation.improvedVersionPl).toContain('nie mam czasu');
  });

  it('8. Handles live Polish roleplay turn on POST /api/ai/roleplay', async () => {
    const mockRoleplay = {
      replyPl: 'Rozumiem, a czy ma Pan już potwierdzenie zameldowania?',
      replyRu: 'Понимаю, а у вас уже есть подтверждение прописки?',
      userFeedback: {
        isNatural: false,
        correctedPl: 'Chciałbym złożyć wniosek o kartę pobytu.',
        noteRu: 'После słowa wniosek нужен предлог o + Biernik (o kartę pobytu).',
      },
      suggestedRepliesPl: [
        'Tak, proszę bardzo, oto moje zameldowanie.',
        'Niestety jeszcze nie, przyniosę je w przyszłym tygodniu.',
      ],
      goalCompletedIndices: [0, 1],
    };

    const mockFetch = vi.fn(async () => {
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: { parts: [{ text: JSON.stringify(mockRoleplay) }] },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });

    const { baseUrl } = await startTestServer({
      gemini: { apiKey: 'test-gemini-key', fetchFn: mockFetch as typeof fetch },
    });

    const res = await fetch(`${baseUrl}/api/ai/roleplay`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scenarioTitlePl: 'Urząd Wojewódzki • Karta pobytu',
        scenarioRoleRu: 'Инспектор по делам иностранцев',
        level: 'A1',
        goalsRu: ['Поздороваться', 'Назвать цель визита'],
        history: [],
        userMessagePl: 'Dzień dobry Pani, chcę złożyć wniosek na kartę pobytu.',
      }),
    });
    expect(res.status).toBe(200);
    const body = (await res.json()) as { result: typeof mockRoleplay };
    expect(body.result.replyPl).toContain('zameldowania');
    expect(body.result.userFeedback.isNatural).toBe(false);
    expect(body.result.goalCompletedIndices).toEqual([0, 1]);
    expect(body.result.suggestedRepliesPl).toHaveLength(2);
  });

  it('9. Enriches custom Polish word card on POST /api/ai/enrich-word', async () => {
    const mockCard = {
      pl: 'zaświadczenie',
      ru: 'справка (официальный документ)',
      pronunciationHint: 'за-щвяд-чэ́-не',
      governmentHint: 'zaświadczenie z pracy / o dochodach',
      examplePl: 'Muszę przynieść zaświadczenie z pracy do urzędu.',
      exampleRu: 'Мне нужно принести справку с работы в ужонд.',
      srsPromptSentence: 'Poproszę o {{0}} (справка) z pracy dla urzędu.',
      srsAcceptedAnswers: ['zaświadczenie'],
    };

    const mockFetch = vi.fn(async () => {
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: { parts: [{ text: JSON.stringify(mockCard) }] },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });

    const { baseUrl } = await startTestServer({
      gemini: { apiKey: 'test-gemini-key', fetchFn: mockFetch as typeof fetch },
    });

    const res = await fetch(`${baseUrl}/api/ai/enrich-word`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word: 'справка' }),
    });
    expect(res.status).toBe(200);
    const body = (await res.json()) as { card: typeof mockCard };
    expect(body.card.pl).toBe('zaświadczenie');
    expect(body.card.srsPromptSentence).toContain('{{0}}');
    expect(body.card.srsAcceptedAnswers).toContain('zaświadczenie');
  });

  it('10. Generates and sanitizes personalized weak-spot drills on POST /api/ai/generate-drill', async () => {
    const mockRawExercises = {
      exercises: [
        {
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Выберите правильное отрицание:',
          grammarTag: 'Dopełniacz po nie',
          explanationRu: 'После nie нужен родительный падеж.',
          options: [
            { text: 'Nie mam czasu.', isCorrect: true, feedbackRu: 'Верно!' },
            { text: 'Nie mam czas.', isCorrect: false, feedbackRu: 'Ошибка падежа.' },
          ],
        },
        {
          type: 'word_bank',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Соберите фразу:',
          grammarTag: 'Narzędnik zawodów',
          explanationRu: 'После jestem ставится Творительный падеж.',
          targetSentences: ['Jestem programistą we Wrocławiu.'],
          // Omit 'we' intentionally to verify server sanitizer repairs missing tokens!
          tokens: ['Jestem', 'programistą', 'Wrocławiu.', 'programista'],
        },
      ],
    };

    const mockFetch = vi.fn(async () => {
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: { parts: [{ text: JSON.stringify(mockRawExercises) }] },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });

    const { baseUrl } = await startTestServer({
      gemini: { apiKey: 'test-gemini-key', fetchFn: mockFetch as typeof fetch },
    });

    const res = await fetch(`${baseUrl}/api/ai/generate-drill`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        level: 'A1',
        weakGrammarTags: ['Dopełniacz po nie'],
        interferenceTags: ['ERR_GENITIVE_NEGATION'],
        sampleErrors: ['nie mam czas'],
        dueVocabPl: ['zaświadczenie'],
        count: 5,
      }),
    });
    expect(res.status).toBe(200);
    const body = (await res.json()) as { exercises: Array<Record<string, unknown>> };
    expect(body.exercises).toHaveLength(2);
    expect(String(body.exercises[0].id)).toMatch(/^ai-drill-/);
    expect(body.exercises[1].tokens).toContain('we');
  });

  it('11. Prevents X-Forwarded-For spoofing, enforces separate AI rate limits and Bearer auth, and caps TTS cache', async () => {
    const validKey = 'pl-family-secret-key-2026';
    const otherKey = 'pl-stranger-key-9999';
    const mockGeminiFetch = vi.fn(async () => {
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [{ text: JSON.stringify({ transcript: 'Dzień dobry!' }) }],
              },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });

    const ttsSpy = vi.fn(async (text: string, _voice: string, outPath: string) => {
      await fs.promises.writeFile(outPath, Buffer.from(`MP3:${text}`));
    });

    const { baseUrl, tmpDir } = await startTestServer({
      ttsGenerator: ttsSpy,
      gemini: { apiKey: 'test-gemini-key', fetchFn: mockGeminiFetch as typeof fetch },
      rateLimitPerMinute: 3,
      aiRateLimitPerMinute: 1,
      trustProxy: false,
      requireAiAuth: true,
      allowedSyncKeys: [validKey],
      corsOrigin: 'https://polski.example.org, https://app.example.org',
      ttsMaxCacheFiles: 2,
    });

    // CORS allowlist reflects matching Origin with Vary: Origin
    const corsRes = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'https://app.example.org' },
    });
    expect(corsRes.headers.get('access-control-allow-origin')).toBe(
      'https://app.example.org'
    );
    expect(corsRes.headers.get('vary')).toBe('Origin');
    const health = (await corsRes.json()) as { aiAuthRequired: boolean };
    expect(health.aiAuthRequired).toBe(true);

    // /api/sync rejects unlisted syncKey with 403
    const forbiddenSync = await fetch(`${baseUrl}/api/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${otherKey}`,
      },
      body: JSON.stringify({ payload: {} }),
    });
    expect(forbiddenSync.status).toBe(403);

    // AI route rejects missing token (401) and wrong token (403) WITHOUT burning AI rate limit before auth?
    // Note: rate limit runs first, so use trustProxy=false test separately for rate limits:
    const sttNoAuth = await fetch(`${baseUrl}/api/stt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',
      }),
    });
    expect(sttNoAuth.status).toBe(401);

    // Because aiRateLimitPerMinute = 1 already hit on that IP above, wait — let's verify 429 happens even with spoofed X-Forwarded-For!
    const sttSpoofedIp = await fetch(`${baseUrl}/api/stt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-For': '203.0.113.77',
        Authorization: `Bearer ${validKey}`,
      },
      body: JSON.stringify({
        audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',
      }),
    });
    expect(sttSpoofedIp.status).toBe(429);

    // General routes still work (separate general bucket = 2) and TTS cache miss checks rate limit before running generator
    const tts1 = await fetch(`${baseUrl}/api/tts?text=jeden`);
    expect(tts1.status).toBe(200);
    const tts2 = await fetch(`${baseUrl}/api/tts?text=dwa`);
    expect(tts2.status).toBe(200);
    // 3rd cache miss on same IP (even with spoofed X-Forwarded-For) -> 429 without invoking ttsGenerator
    const tts3 = await fetch(`${baseUrl}/api/tts?text=trzy`, {
      headers: { 'X-Forwarded-For': '198.51.100.42' },
    });
    expect(tts3.status).toBe(429);
    expect(ttsSpy).toHaveBeenCalledTimes(2);

    // Cached TTS request still returns 200 even when general bucket is exhausted
    const tts1Cached = await fetch(`${baseUrl}/api/tts?text=jeden`);
    expect(tts1Cached.status).toBe(200);
    expect(await tts1Cached.text()).toBe('MP3:jeden');

    // Separate server with fresh AI bucket verifies 403 on wrong key, 200 on valid key, and LRU cache pruning
    const { baseUrl: authUrl, tmpDir: authTmp } = await startTestServer({
      ttsGenerator: ttsSpy,
      gemini: { apiKey: 'test-gemini-key', fetchFn: mockGeminiFetch as typeof fetch },
      rateLimitPerMinute: 10,
      aiRateLimitPerMinute: 10,
      requireAiAuth: true,
      allowedSyncKeys: [validKey],
      ttsMaxCacheFiles: 2,
    });

    const sttWrongKey = await fetch(`${authUrl}/api/stt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${otherKey}`,
      },
      body: JSON.stringify({
        audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',
      }),
    });
    expect(sttWrongKey.status).toBe(403);

    const sttOk = await fetch(`${authUrl}/api/stt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${validKey}`,
      },
      body: JSON.stringify({
        audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',
      }),
    });
    expect(sttOk.status).toBe(200);

    await fetch(`${authUrl}/api/tts?text=alpha`);
    await new Promise((r) => setTimeout(r, 20));
    await fetch(`${authUrl}/api/tts?text=beta`);
    await new Promise((r) => setTimeout(r, 20));
    await fetch(`${authUrl}/api/tts?text=gamma`);
    const cachedMp3s = fs
      .readdirSync(path.join(authTmp, 'data', 'tts-cache'))
      .filter((f) => f.endsWith('.mp3'));
    expect(cachedMp3s.length).toBeLessThanOrEqual(2);
    void tmpDir;
  });

  it('12. Supports free Groq Cloud (Whisper STT + JSON chat) and falls back to Gemini on 429', async () => {
    const prevGroq = process.env.GROQ_API_KEY;
    const prevGemini = process.env.GEMINI_API_KEY;
    const prevProvider = process.env.AI_PROVIDER;
    delete process.env.GROQ_API_KEY;
    delete process.env.GEMINI_API_KEY;
    delete process.env.AI_PROVIDER;

    try {
      const mockGroqFetch = vi.fn(
        async (url: string | URL | Request, init?: RequestInit) => {
          const target = String(url);
          const headers = (init?.headers ?? {}) as Record<string, string>;
          expect(headers.Authorization).toBe('Bearer gsk_test_key');

          if (target === 'https://api.groq.com/openai/v1/audio/transcriptions') {
            expect(init?.body).toBeInstanceOf(FormData);
            const form = init?.body as FormData;
            expect(form.get('model')).toBe('whisper-large-v3-turbo');
            expect(form.get('language')).toBe('pl');
            return new Response(
              JSON.stringify({ text: 'Poproszę bilet ulgowy do Krakowa.' }),
              { status: 200, headers: { 'Content-Type': 'application/json' } }
            );
          }

          expect(target).toBe('https://api.groq.com/openai/v1/chat/completions');
          const parsedBody = JSON.parse(String(init?.body)) as {
            model: string;
            response_format?: { type?: string };
          };
          expect(parsedBody.model).toBe('openai/gpt-oss-120b');
          expect(parsedBody.response_format?.type).toBe('json_object');

          return new Response(
            JSON.stringify({
              choices: [
                {
                  message: {
                    content: JSON.stringify({
                      replyPl: 'Oczywiście, sześćdziesiąt złotych poproszę.',
                      replyRu: 'Конечно, шестьдесят злотых, пожалуйста.',
                      userFeedback: {
                        isNatural: true,
                        noteRu: 'Отличное вежливое обращение!',
                      },
                      suggestedRepliesPl: ['Płacę kartą.', 'Z którego peronu?'],
                      goalCompletedIndices: [0],
                    }),
                  },
                },
              ],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        }
      );

      const groqOnly = await startTestServer({
        gemini: { groqApiKey: 'gsk_test_key', fetchFn: mockGroqFetch as typeof fetch },
      });

      const health = (await (
        await fetch(`${groqOnly.baseUrl}/api/health`)
      ).json()) as { stt: boolean; aiEvaluate: boolean; aiProvider: string | null };
      expect(health.stt).toBe(true);
      expect(health.aiEvaluate).toBe(true);
      expect(health.aiProvider).toBe('groq');

      const sttRes = await fetch(`${groqOnly.baseUrl}/api/stt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',
          mimeType: 'audio/webm;codecs=opus',
        }),
      });
      expect(sttRes.status).toBe(200);
      expect(
        ((await sttRes.json()) as { transcript: string; model: string }).transcript
      ).toBe('Poproszę bilet ulgowy do Krakowa.');

      const rpRes = await fetch(`${groqOnly.baseUrl}/api/ai/roleplay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioTitlePl: 'Na dworcu PKP',
          scenarioRoleRu: 'Кассир PKP',
          level: 'A2',
          goalsRu: ['Купить билет'],
          history: [],
          userMessagePl: 'Poproszę bilet ulgowy do Krakowa.',
        }),
      });
      expect(rpRes.status).toBe(200);
      expect(
        ((await rpRes.json()) as { result: { replyPl: string } }).result.replyPl
      ).toContain('Oczywiście');

      // Dual-key auto-fallback: Groq 429 -> Gemini 200
      const fallbackFetch = vi.fn(async (url: string | URL | Request) => {
        const target = String(url);
        if (target.startsWith('https://api.groq.com/')) {
          return new Response(
            JSON.stringify({ error: { message: 'Rate limit exceeded' } }),
            { status: 429, headers: { 'Content-Type': 'application/json' } }
          );
        }
        return new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [
                    {
                      text: JSON.stringify({
                        pl: 'pociąg',
                        ru: 'поезд',
                        pronunciationHint: 'по́-чёнг',
                        examplePl: 'Pociąg odjeżdża z peronu drugiego.',
                        exampleRu: 'Поезд отправляется со второго перрона.',
                        srsPromptSentence: 'Jadę do Krakowa szybkim {{0}}.',
                        srsAcceptedAnswers: ['pociągiem'],
                      }),
                    },
                  ],
                },
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      });

      const dualServer = await startTestServer({
        gemini: {
          groqApiKey: 'gsk_test_key',
          apiKey: 'test-gemini-key',
          fetchFn: fallbackFetch as typeof fetch,
        },
      });

      const enrichRes = await fetch(`${dualServer.baseUrl}/api/ai/enrich-word`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: 'поезд' }),
      });
      expect(enrichRes.status).toBe(200);
      const enrichData = (await enrichRes.json()) as {
        card: { pl: string };
        model: string;
      };
      expect(enrichData.card.pl).toBe('pociąg');
      expect(enrichData.model).toBe('gemini-3.8-flash');
      expect(fallbackFetch).toHaveBeenCalledTimes(2);
    } finally {
      if (prevGroq !== undefined) process.env.GROQ_API_KEY = prevGroq;
      else delete process.env.GROQ_API_KEY;
      if (prevGemini !== undefined) process.env.GEMINI_API_KEY = prevGemini;
      else delete process.env.GEMINI_API_KEY;
      if (prevProvider !== undefined) process.env.AI_PROVIDER = prevProvider;
      else delete process.env.AI_PROVIDER;
    }
  });
});
