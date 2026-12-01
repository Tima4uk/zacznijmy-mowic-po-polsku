import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { AddressInfo } from 'node:net';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { createPolskiHttpServer } from '../app';
import { runPushScheduleTick } from '../push';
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
});
