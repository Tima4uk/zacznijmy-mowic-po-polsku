'use client';

import React, { useEffect, useState } from 'react';
import { Cloud, CloudOff, RefreshCw } from 'lucide-react';
import {
  CloudSyncStateSnapshot,
  getCloudSyncSnapshot,
  subscribeCloudSyncStatus,
} from '@/lib/cloud-sync';

interface CloudSyncBadgeProps {
  onClick: () => void;
}

const DISABLED_SNAPSHOT: CloudSyncStateSnapshot = {
  status: 'disabled',
  lastSyncedAt: null,
  lastError: null,
  hasPendingChanges: false,
};

export function CloudSyncBadge({ onClick }: CloudSyncBadgeProps) {
  const [snap, setSnap] = useState<CloudSyncStateSnapshot>(DISABLED_SNAPSHOT);

  useEffect(() => {
    setSnap(getCloudSyncSnapshot());
    return subscribeCloudSyncStatus(setSnap);
  }, []);

  if (snap.status === 'disabled') {
    return null;
  }

  let badgeStyle =
    'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100';
  let shortLabel = 'Синхр.';
  let titleText = 'Облачная синхронизация активна';
  let icon = <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;

  if (snap.status === 'syncing') {
    badgeStyle =
      'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100';
    shortLabel = 'Синхр...';
    titleText = 'Синхронизация с сервером VPS...';
    icon = (
      <RefreshCw
        className="h-3.5 w-3.5 shrink-0 animate-spin"
        aria-hidden="true"
      />
    );
  } else if (snap.status === 'offline') {
    badgeStyle =
      'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100';
    shortLabel = 'Офлайн';
    titleText = snap.hasPendingChanges
      ? 'Офлайн: изменения сохранены локально и отправятся при появлении сети'
      : 'Нет сети — режим офлайн PWA';
    icon = <CloudOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  } else if (snap.status === 'error') {
    badgeStyle = 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100';
    shortLabel = 'Ошибка';
    titleText = snap.lastError
      ? `Ошибка синхронизации: ${snap.lastError}`
      : 'Ошибка синхронизации с VPS';
    icon = <CloudOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  } else if (snap.lastSyncedAt) {
    const timeStr = new Date(snap.lastSyncedAt).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });
    titleText = snap.hasPendingChanges
      ? `Ожидает отправки (последняя синхр. ${timeStr})`
      : `Синхронизировано с VPS (${timeStr})`;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={titleText}
      aria-label={titleText}
      className={`inline-flex items-center gap-1 rounded-xl border px-2 sm:px-2.5 py-1.5 text-xs font-bold transition-colors shadow-2xs shrink-0 ${badgeStyle}`}
    >
      {icon}
      <span className="hidden md:inline">{shortLabel}</span>
    </button>
  );
}
