import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

export interface SqliteStatementLike {
  get(...params: unknown[]): Record<string, unknown> | undefined;
  all(...params: unknown[]): Array<Record<string, unknown>>;
  run(...params: unknown[]): { changes: number | bigint };
}

export interface SqliteDatabaseLike {
  exec(sql: string): void;
  prepare(sql: string): SqliteStatementLike;
  close(): void;
}

export interface PushSnapshotData {
  todayDate?: string;
  todayExercisesDone?: number;
  lastActivityDate?: string;
  streakDays?: number;
  dueSrsCount?: number;
}

export interface PushSubscriptionRecord {
  endpoint: string;
  subscriptionJson: string;
  profileId: string;
  profileName: string;
  accountHash: string | null;
  timezone: string;
  reminderTime: string;
  dailyGoalExercises: number;
  enabled: boolean;
  lastPushedDate: string;
  snapshot: PushSnapshotData;
  updatedAt: number;
}

export function hashSyncKey(syncKey: string): string {
  return crypto.createHash('sha256').update(syncKey.trim()).digest('hex');
}

export function openPolskiSqliteDb(dataDir: string): SqliteDatabaseLike {
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, 'polski.sqlite');
  const require = createRequire(import.meta.url);
  const { DatabaseSync } = require('node:sqlite') as {
    DatabaseSync: new (filename: string) => SqliteDatabaseLike;
  };
  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS server_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sync_accounts (
      account_hash TEXT PRIMARY KEY,
      payload_json TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS push_subscriptions (
      endpoint TEXT NOT NULL,
      subscription_json TEXT NOT NULL,
      profile_id TEXT NOT NULL,
      profile_name TEXT NOT NULL DEFAULT '',
      account_hash TEXT,
      timezone TEXT NOT NULL DEFAULT 'Europe/Warsaw',
      reminder_time TEXT NOT NULL DEFAULT '19:00',
      daily_goal_exercises INTEGER NOT NULL DEFAULT 10,
      enabled INTEGER NOT NULL DEFAULT 1,
      last_pushed_date TEXT NOT NULL DEFAULT '',
      snapshot_json TEXT NOT NULL DEFAULT '{}',
      updated_at INTEGER NOT NULL,
      PRIMARY KEY (endpoint, profile_id)
    );
  `);

  // Миграция v1 -> v2: составной PK (endpoint, profile_id) и колонка profile_name
  const pushCols = db.prepare('PRAGMA table_info(push_subscriptions)').all();
  const hasProfileName = pushCols.some((c) => c.name === 'profile_name');
  const profilePk = Number(
    pushCols.find((c) => c.name === 'profile_id')?.pk ?? 0
  );
  if (!hasProfileName || profilePk === 0) {
    db.exec(`
      BEGIN TRANSACTION;
      CREATE TABLE push_subscriptions_v2 (
        endpoint TEXT NOT NULL,
        subscription_json TEXT NOT NULL,
        profile_id TEXT NOT NULL,
        profile_name TEXT NOT NULL DEFAULT '',
        account_hash TEXT,
        timezone TEXT NOT NULL DEFAULT 'Europe/Warsaw',
        reminder_time TEXT NOT NULL DEFAULT '19:00',
        daily_goal_exercises INTEGER NOT NULL DEFAULT 10,
        enabled INTEGER NOT NULL DEFAULT 1,
        last_pushed_date TEXT NOT NULL DEFAULT '',
        snapshot_json TEXT NOT NULL DEFAULT '{}',
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (endpoint, profile_id)
      );
      INSERT INTO push_subscriptions_v2 (
        endpoint, subscription_json, profile_id, profile_name, account_hash,
        timezone, reminder_time, daily_goal_exercises, enabled, last_pushed_date,
        snapshot_json, updated_at
      )
      SELECT
        endpoint,
        subscription_json,
        profile_id,
        ${hasProfileName ? 'profile_name' : "''"},
        account_hash,
        timezone,
        reminder_time,
        daily_goal_exercises,
        enabled,
        last_pushed_date,
        snapshot_json,
        updated_at
      FROM push_subscriptions;
      DROP TABLE push_subscriptions;
      ALTER TABLE push_subscriptions_v2 RENAME TO push_subscriptions;
      COMMIT;
    `);
  }

  return db;
}

export interface PolskiServerRepository {
  getMeta(key: string): string | null;
  setMeta(key: string, value: string): void;
  getSyncPayload(accountHash: string): string | null;
  putSyncPayload(accountHash: string, payloadJson: string): void;
  upsertPushSubscription(input: {
    endpoint: string;
    subscriptionJson: string;
    profileId: string;
    profileName?: string;
    accountHash: string | null;
    timezone: string;
    reminderTime: string;
    dailyGoalExercises: number;
    enabled: boolean;
    snapshot: PushSnapshotData;
  }): void;
  getPushSubscription(
    endpoint: string,
    profileId?: string
  ): PushSubscriptionRecord | null;
  listEnabledPushSubscriptions(): PushSubscriptionRecord[];
  markPushSent(endpoint: string, profileId: string, dateIso: string): void;
  deletePushSubscription(endpoint: string, profileId?: string): void;
  countPushSubscriptionsForEndpoint(endpoint: string): number;
  close(): void;
}

function mapPushRow(row: Record<string, unknown>): PushSubscriptionRecord {
  let snapshot: PushSnapshotData = {};
  try {
    if (typeof row.snapshot_json === 'string') {
      snapshot = JSON.parse(row.snapshot_json) as PushSnapshotData;
    }
  } catch {
    snapshot = {};
  }
  return {
    endpoint: String(row.endpoint),
    subscriptionJson: String(row.subscription_json),
    profileId: String(row.profile_id),
    profileName: String(row.profile_name || ''),
    accountHash:
      typeof row.account_hash === 'string' && row.account_hash.length > 0
        ? row.account_hash
        : null,
    timezone: String(row.timezone || 'Europe/Warsaw'),
    reminderTime: String(row.reminder_time || '19:00'),
    dailyGoalExercises: Number(row.daily_goal_exercises || 10),
    enabled: Number(row.enabled) === 1,
    lastPushedDate: String(row.last_pushed_date || ''),
    snapshot,
    updatedAt: Number(row.updated_at || 0),
  };
}

export function createSqliteRepository(
  db: SqliteDatabaseLike
): PolskiServerRepository {
  const getMetaStmt = db.prepare('SELECT value FROM server_meta WHERE key = ?');
  const setMetaStmt = db.prepare(`
    INSERT INTO server_meta (key, value, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
  `);

  const getSyncStmt = db.prepare(
    'SELECT payload_json FROM sync_accounts WHERE account_hash = ?'
  );
  const putSyncStmt = db.prepare(`
    INSERT INTO sync_accounts (account_hash, payload_json, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(account_hash) DO UPDATE SET payload_json = excluded.payload_json, updated_at = excluded.updated_at
  `);

  const upsertPushStmt = db.prepare(`
    INSERT INTO push_subscriptions (
      endpoint, subscription_json, profile_id, profile_name, account_hash, timezone,
      reminder_time, daily_goal_exercises, enabled, last_pushed_date, snapshot_json, updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?, ?)
    ON CONFLICT(endpoint, profile_id) DO UPDATE SET
      subscription_json = excluded.subscription_json,
      profile_name = excluded.profile_name,
      account_hash = excluded.account_hash,
      timezone = excluded.timezone,
      reminder_time = excluded.reminder_time,
      daily_goal_exercises = excluded.daily_goal_exercises,
      enabled = excluded.enabled,
      snapshot_json = excluded.snapshot_json,
      updated_at = excluded.updated_at
  `);

  const getPushByProfileStmt = db.prepare(
    'SELECT * FROM push_subscriptions WHERE endpoint = ? AND profile_id = ?'
  );
  const getPushLatestStmt = db.prepare(
    'SELECT * FROM push_subscriptions WHERE endpoint = ? ORDER BY updated_at DESC LIMIT 1'
  );
  const listEnabledPushStmt = db.prepare(
    'SELECT * FROM push_subscriptions WHERE enabled = 1'
  );
  const markPushSentStmt = db.prepare(
    'UPDATE push_subscriptions SET last_pushed_date = ?, updated_at = ? WHERE endpoint = ? AND profile_id = ?'
  );
  const deletePushByProfileStmt = db.prepare(
    'DELETE FROM push_subscriptions WHERE endpoint = ? AND profile_id = ?'
  );
  const deletePushAllStmt = db.prepare(
    'DELETE FROM push_subscriptions WHERE endpoint = ?'
  );
  const countPushByEndpointStmt = db.prepare(
    'SELECT COUNT(*) AS cnt FROM push_subscriptions WHERE endpoint = ? AND enabled = 1'
  );

  return {
    getMeta(key) {
      const row = getMetaStmt.get(key);
      return row && typeof row.value === 'string' ? row.value : null;
    },
    setMeta(key, value) {
      setMetaStmt.run(key, value, Date.now());
    },
    getSyncPayload(accountHash) {
      const row = getSyncStmt.get(accountHash);
      return row && typeof row.payload_json === 'string'
        ? row.payload_json
        : null;
    },
    putSyncPayload(accountHash, payloadJson) {
      putSyncStmt.run(accountHash, payloadJson, Date.now());
    },
    upsertPushSubscription(input) {
      upsertPushStmt.run(
        input.endpoint,
        input.subscriptionJson,
        input.profileId,
        input.profileName?.trim() || '',
        input.accountHash,
        input.timezone,
        input.reminderTime,
        input.dailyGoalExercises,
        input.enabled ? 1 : 0,
        JSON.stringify(input.snapshot),
        Date.now()
      );
    },
    getPushSubscription(endpoint, profileId) {
      const row = profileId
        ? getPushByProfileStmt.get(endpoint, profileId)
        : getPushLatestStmt.get(endpoint);
      return row ? mapPushRow(row) : null;
    },
    listEnabledPushSubscriptions() {
      return listEnabledPushStmt.all().map(mapPushRow);
    },
    markPushSent(endpoint, profileId, dateIso) {
      markPushSentStmt.run(dateIso, Date.now(), endpoint, profileId);
    },
    deletePushSubscription(endpoint, profileId) {
      if (profileId) {
        deletePushByProfileStmt.run(endpoint, profileId);
      } else {
        deletePushAllStmt.run(endpoint);
      }
    },
    countPushSubscriptionsForEndpoint(endpoint) {
      const row = countPushByEndpointStmt.get(endpoint);
      return row ? Number(row.cnt || 0) : 0;
    },
    close() {
      db.close();
    },
  };
}
