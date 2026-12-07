import { createRequire } from 'node:module';
import type { PushSubscription } from 'web-push';

const require = createRequire(import.meta.url);
const webPush = require('web-push') as typeof import('web-push');
import { AppBackupSchema } from '../lib/backup';
import {
  NotificationSettings,
  buildScheduledNotificationMessage,
  computeMissedProgressSummary,
  getDefaultNotificationSettings,
} from '../lib/notifications';
import { SrsCardState } from '../lib/srs';
import { PolskiServerRepository, PushSubscriptionRecord } from './sqlite';

export type SendPushFn = (
  subscription: PushSubscription,
  payloadJson: string
) => Promise<unknown>;

export interface VapidConfig {
  publicKey: string;
  privateKey: string;
  subject: string;
}

export function initOrLoadVapidConfig(repo: PolskiServerRepository): VapidConfig {
  const subject =
    process.env.VAPID_SUBJECT ||
    'mailto:admin@zacznijmy-mowic-po-polsku.duckdns.org';
  const envPublic = process.env.VAPID_PUBLIC_KEY?.trim();
  const envPrivate = process.env.VAPID_PRIVATE_KEY?.trim();

  let publicKey = envPublic;
  let privateKey = envPrivate;

  if (!publicKey || !privateKey) {
    const storedRaw = repo.getMeta('vapid_keys');
    if (storedRaw) {
      try {
        const parsed = JSON.parse(storedRaw) as {
          publicKey?: string;
          privateKey?: string;
        };
        if (parsed.publicKey && parsed.privateKey) {
          publicKey = parsed.publicKey;
          privateKey = parsed.privateKey;
        }
      } catch {
        // Regenerate if corrupted
      }
    }
  }

  if (!publicKey || !privateKey) {
    const generated = webPush.generateVAPIDKeys();
    publicKey = generated.publicKey;
    privateKey = generated.privateKey;
    repo.setMeta('vapid_keys', JSON.stringify({ publicKey, privateKey }));
  }

  webPush.setVapidDetails(subject, publicKey, privateKey);
  return { publicKey, privateKey, subject };
}

export function getLocalDateAndTime(
  now: Date,
  timeZone: string
): { dateIso: string; hhmm: string; localWallClock: Date } {
  const safeFormat = (tz: string) => {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    return fmt.formatToParts(now);
  };

  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = safeFormat(timeZone || 'Europe/Warsaw');
  } catch {
    parts = safeFormat('Europe/Warsaw');
  }

  const getPart = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? '';

  const year = getPart('year');
  const month = getPart('month');
  const day = getPart('day');
  let hour = getPart('hour');
  const minute = getPart('minute');
  if (hour === '24') hour = '00';

  const dateIso = `${year}-${month}-${day}`;
  const hhmm = `${hour}:${minute}`;
  const localWallClock = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute)
  );

  return { dateIso, hhmm, localWallClock };
}

function formatProfilePushTitle(
  baseTitle: string,
  profileName: string
): string {
  const cleanName = profileName.trim();
  if (!cleanName) return baseTitle;
  if (baseTitle.startsWith(`${cleanName}:`) || baseTitle.includes(cleanName)) {
    return baseTitle;
  }
  return `${cleanName}: ${baseTitle}`;
}

function buildMessageForSubscription(
  sub: PushSubscriptionRecord,
  repo: PolskiServerRepository,
  dateIso: string,
  localWallClock: Date
): { title: string; body: string; badgeCount: number; shouldSend: boolean } {
  let profileName = sub.profileName.trim();

  if (sub.accountHash) {
    const rawSync = repo.getSyncPayload(sub.accountHash);
    if (rawSync) {
      try {
        const parsed = AppBackupSchema.safeParse(JSON.parse(rawSync));
        if (parsed.success) {
          const payload = parsed.data;
          const profile =
            payload.profiles.find((p) => p.id === sub.profileId) ??
            payload.profiles[0];
          if (profile?.name) {
            profileName = profile.name.trim();
          }

          const srsMap: Record<string, SrsCardState> = {};
          for (const card of payload.srsCards) {
            if (card.profileId === profile.id) {
              srsMap[card.vocabId] = card as SrsCardState;
            }
          }

          const settings: NotificationSettings =
            payload.notificationSettingsByProfile[profile.id] ?? {
              ...getDefaultNotificationSettings(dateIso),
              enabled: true,
              reminderTime: sub.reminderTime,
              dailyGoalExercises: sub.dailyGoalExercises,
            };

          const summary = computeMissedProgressSummary({
            settings,
            streakDays: profile.streakDays,
            srsCards: srsMap,
            nowDate: localWallClock,
            totalExercisesSolved: profile.totalExercisesSolved,
            profileLastActiveDate: profile.lastActiveDate,
            profileCreatedAt: profile.createdAt,
          });

          const msg = buildScheduledNotificationMessage(
            summary,
            profile.streakDays
          );
          return {
            title: formatProfilePushTitle(msg.title, profileName),
            body: msg.body,
            badgeCount: summary.badgeCount,
            shouldSend: summary.todayRemaining > 0 || summary.dueSrsCount > 0,
          };
        }
      } catch {
        // Fall through to snapshot calculation
      }
    }
  }

  const snap = sub.snapshot ?? {};
  const todayExercisesDone =
    snap.todayDate === dateIso ? Math.max(0, Number(snap.todayExercisesDone || 0)) : 0;
  const streakDays = Math.max(0, Number(snap.streakDays || 0));
  const dueSrsCount = Math.max(0, Number(snap.dueSrsCount || 0));

  const syntheticSettings: NotificationSettings = {
    ...getDefaultNotificationSettings(dateIso),
    enabled: true,
    reminderTime: sub.reminderTime,
    dailyGoalExercises: Math.max(1, sub.dailyGoalExercises),
    todayDate: dateIso,
    todayExercisesDone,
    lastActivityDate: typeof snap.lastActivityDate === 'string' ? snap.lastActivityDate : '',
  };

  const summary = computeMissedProgressSummary({
    settings: syntheticSettings,
    streakDays,
    srsCards: {},
    nowDate: localWallClock,
  });

  const mergedSummary = {
    ...summary,
    dueSrsCount: Math.max(summary.dueSrsCount, dueSrsCount),
    badgeCount:
      (summary.todayRemaining > 0 ? 1 : 0) +
      (Math.max(summary.dueSrsCount, dueSrsCount) > 0 ? 1 : 0),
  };

  const msg = buildScheduledNotificationMessage(mergedSummary, streakDays);
  return {
    title: formatProfilePushTitle(msg.title, profileName),
    body: msg.body,
    badgeCount: mergedSummary.badgeCount,
    shouldSend:
      mergedSummary.todayRemaining > 0 || mergedSummary.dueSrsCount > 0,
  };
}

export async function runPushScheduleTick(deps: {
  repo: PolskiServerRepository;
  sendPush?: SendPushFn;
  now?: Date;
}): Promise<{ checked: number; sent: number; deleted: number }> {
  const { repo, now = new Date() } = deps;
  const sendPush: SendPushFn =
    deps.sendPush ?? ((sub, payload) => webPush.sendNotification(sub, payload));

  const subs = repo.listEnabledPushSubscriptions();
  let sent = 0;
  let deleted = 0;

  for (const sub of subs) {
    const { dateIso, hhmm, localWallClock } = getLocalDateAndTime(
      now,
      sub.timezone
    );
    if (sub.lastPushedDate === dateIso) continue;
    if (hhmm < sub.reminderTime) continue;

    const msg = buildMessageForSubscription(sub, repo, dateIso, localWallClock);
    if (!msg.shouldSend) continue;

    try {
      const parsedSub = JSON.parse(
        sub.subscriptionJson
      ) as PushSubscription;
      await sendPush(
        parsedSub,
        JSON.stringify({
          title: msg.title,
          body: msg.body,
          tag: `polish-daily-missed-progress-${sub.profileId}`,
          profileId: sub.profileId,
          badgeCount: msg.badgeCount,
          url: `/?profile=${encodeURIComponent(sub.profileId)}`,
        })
      );
      repo.markPushSent(sub.endpoint, sub.profileId, dateIso);
      sent++;
    } catch (err) {
      const statusCode =
        typeof err === 'object' && err !== null && 'statusCode' in err
          ? Number((err as { statusCode?: unknown }).statusCode)
          : 0;
      if (statusCode === 404 || statusCode === 410) {
        repo.deletePushSubscription(sub.endpoint);
        deleted++;
      }
    }
  }

  return { checked: subs.length, sent, deleted };
}
