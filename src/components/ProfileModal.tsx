'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Users,
  UserPlus,
  Check,
  Trash2,
  Flame,
  Award,
  X,
  Sparkles,
  Download,
  Upload,
  Cloud,
  RefreshCw,
  Copy,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { DEFAULT_AVATARS, DEFAULT_COLORS } from '@/types/profile';
import { NewProfileInputSchema } from '@/lib/schema';
import {
  BackupSummary,
  downloadAppBackup,
  importAppBackup,
  parseAndValidateBackup,
} from '@/lib/backup';
import {
  generateSyncKey,
  loadCloudSyncConfig,
  probeServerCapabilities,
  saveCloudSyncConfig,
  syncNowWithServer,
} from '@/lib/cloud-sync';
import {
  loadAskProfileOnLaunch,
  saveAskProfileOnLaunch,
} from '@/lib/profile-preferences';
import { ThemeToggle } from '@/components/ThemeToggle';

function formatRuProfiles(count: number): string {
  const mod100 = Math.abs(count) % 100;
  const mod10 = mod100 % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} профилей`;
  if (mod10 === 1) return `${count} профиль`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} профиля`;
  return `${count} профилей`;
}

export function ProfileModal() {
  const {
    profiles,
    currentProfile,
    isProfileModalOpen,
    setProfileModalOpen,
    createProfile,
    switchProfile,
    deleteProfile,
    hydrateFromDb,
  } = useAppStore();

  const [isCreating, setIsCreating] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleteConfirmName, setDeleteConfirmName] = useState('');
  const [askProfileOnLaunch, setAskProfileOnLaunch] = useState(() =>
    loadAskProfileOnLaunch()
  );
  const [backupFeedback, setBackupFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [pendingRestore, setPendingRestore] = useState<{
    rawJson: string;
    summary: BackupSummary;
  } | null>(null);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('🧑‍🎓');
  const [color, setColor] = useState('indigo');
  const [errorMsg, setErrorMsg] = useState('');
  const [cloudSyncEnabled, setCloudSyncEnabled] = useState(
    () => loadCloudSyncConfig().enabled
  );
  const [syncKey, setSyncKey] = useState(() => loadCloudSyncConfig().syncKey);
  const [serverUrl, setServerUrl] = useState(
    () => loadCloudSyncConfig().serverUrl
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(
    () => loadCloudSyncConfig().lastSyncedAt
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [showAdvancedServerUrl, setShowAdvancedServerUrl] = useState(() =>
    Boolean(loadCloudSyncConfig().serverUrl.trim())
  );
  const [syncFeedback, setSyncFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const restoreInputRef = useRef<HTMLInputElement>(null);

  // Синхронизируем нативный <dialog> с состоянием стора (showModal делает фон inert и ловит Esc/жест «назад»)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isProfileModalOpen && !dialog.open) dialog.showModal();
    if (!isProfileModalOpen && dialog.open) dialog.close();
  }, [isProfileModalOpen]);

  // Fallback light-dismiss по клику вне диалога для браузеров без closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const parseResult = NewProfileInputSchema.safeParse({ name, avatar, color });
    if (!parseResult.success) {
      setErrorMsg(parseResult.error.errors[0]?.message || 'Проверьте введённые данные');
      return;
    }

    try {
      await createProfile({ name: name.trim(), avatar, color });
      setName('');
      setIsCreating(false);
    } catch {
      setErrorMsg('Не удалось сохранить профиль');
    }
  };

  const handleConfirmDelete = async (profileId: string) => {
    if (profiles.length <= 1) return;
    await deleteProfile(profileId);
    setConfirmDeleteId(null);
    setDeleteConfirmName('');
  };

  const handleExportBackup = async () => {
    setBackupFeedback(null);
    try {
      const summary = await downloadAppBackup();
      setBackupFeedback({
        type: 'success',
        text: `✅ Бэкап скачан (${summary.profilesCount} проф., ${summary.completedCount} уроков, ${summary.srsCount} сл. SRS).`,
      });
    } catch (err) {
      setBackupFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Не удалось создать резервную копию.',
      });
    }
  };

  const handleSelectRestoreFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setBackupFeedback(null);
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const rawJson = await file.text();
      const parsed = parseAndValidateBackup(rawJson);
      setPendingRestore({
        rawJson,
        summary: {
          profilesCount: parsed.profiles.length,
          completedCount: parsed.completedItems.length,
          srsCount: parsed.srsCards.length,
          customWordsCount: parsed.customWords.length,
        },
      });
    } catch (err) {
      setPendingRestore(null);
      setBackupFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Ошибка чтения файла резервной копии.',
      });
    }
  };

  const handleConfirmRestore = async () => {
    if (!pendingRestore) return;
    try {
      const summary = await importAppBackup(pendingRestore.rawJson);
      setPendingRestore(null);
      await hydrateFromDb();
      setBackupFeedback({
        type: 'success',
        text: `✅ Восстановлено: ${summary.profilesCount} проф., ${summary.completedCount} уроков, ${summary.srsCount} сл. SRS, ${summary.customWordsCount} своих слов.`,
      });
    } catch (err) {
      setBackupFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Не удалось импортировать резервную копию.',
      });
    }
  };

  const handleToggleCloudSync = async (nextEnabled: boolean) => {
    setSyncFeedback(null);
    let nextKey = syncKey.trim();
    if (nextEnabled && nextKey.length < 8) {
      nextKey = generateSyncKey();
      setSyncKey(nextKey);
    }
    setCloudSyncEnabled(nextEnabled);
    saveCloudSyncConfig({
      ...loadCloudSyncConfig(),
      enabled: nextEnabled,
      syncKey: nextKey,
      serverUrl: serverUrl.trim(),
    });
    if (nextEnabled) {
      await handleSyncNow(nextEnabled, nextKey, serverUrl);
    }
  };

  const handleSyncNow = async (
    overrideEnabled = cloudSyncEnabled,
    overrideKey = syncKey,
    overrideUrl = serverUrl
  ) => {
    setSyncFeedback(null);
    setIsSyncing(true);
    try {
      const res = await syncNowWithServer({
        enabled: overrideEnabled,
        syncKey: overrideKey.trim(),
        serverUrl: overrideUrl.trim(),
      });
      if (res.ok) {
        setLastSyncedAt(res.syncedAt ?? Date.now());
        await hydrateFromDb();
        void probeServerCapabilities();
        setSyncFeedback({
          type: 'success',
          text: '✅ Прогресс синхронизирован с сервером VPS.',
        });
      } else {
        setSyncFeedback({
          type: 'error',
          text: res.error || 'Не удалось выполнить синхронизацию.',
        });
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const handleCopySyncKey = async () => {
    const trimmed = syncKey.trim();
    if (!trimmed || typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(trimmed);
      setSyncFeedback({
        type: 'success',
        text: '📋 Код синхронизации скопирован! Введите его на втором устройстве.',
      });
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      onClose={() => {
        setConfirmDeleteId(null);
        setDeleteConfirmName('');
        setPendingRestore(null);
        setProfileModalOpen(false);
      }}
      aria-labelledby="profile-modal-title"
      className="mt-auto mb-0 w-full max-w-none rounded-t-3xl rounded-b-none max-h-[90dvh] sm:m-auto sm:w-[calc(100%-2rem)] sm:max-w-lg sm:rounded-3xl bg-transparent p-0 backdrop:bg-slate-900/60 backdrop:backdrop-blur-sm"
    >
      <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full overflow-hidden border border-slate-100 flex flex-col max-h-[90dvh]">
        {/* Шапка модального окна */}
        <div className="p-6 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md">
              <Users className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <h2 id="profile-modal-title" className="text-xl font-bold">Профили обучения</h2>
              <p className="text-xs text-indigo-200">
                Занимайтесь всей семьёй или с друзьями с раздельным прогрессом
              </p>
            </div>
          </div>
          <button
            onClick={() => setProfileModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Контент модального окна */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 pb-safe">
          {!isCreating ? (
            <>
              {/* Список профилей */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <span>Выберите активный профиль</span>
                  <span>{formatRuProfiles(profiles.length)}</span>
                </div>

                <div className="space-y-2">
                  {profiles.map((p) => {
                    const isActive = currentProfile?.id === p.id;
                    const colorScheme =
                      DEFAULT_COLORS.find((c) => c.id === p.color) ||
                      DEFAULT_COLORS[0];

                    const isNameConfirmed =
                      deleteConfirmName.trim().toLowerCase() ===
                      p.name.trim().toLowerCase();

                    return (
                      <div
                        key={p.id}
                        className={`group relative rounded-2xl border-2 p-4 transition-all ${
                          isActive
                            ? 'border-indigo-600 bg-indigo-50/40 shadow-sm'
                            : 'border-slate-100 bg-white hover:border-slate-300 hover:bg-slate-50 cursor-pointer'
                        }`}
                        onClick={() => {
                          if (!isActive) switchProfile(p.id);
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-3.5 min-w-0">
                            {/* Аватар */}
                            <div
                              className={`w-13 h-13 shrink-0 rounded-2xl flex items-center justify-center text-2xl shadow-inner ${colorScheme.bg} text-white`}
                            >
                              <span>{p.avatar}</span>
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-900 text-base truncate">
                                  {p.name}
                                </span>
                                {isActive && (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-indigo-600 text-white px-2 py-0.5 rounded-full shrink-0">
                                    <Check className="w-3 h-3 stroke-[3]" />
                                    Активен
                                  </span>
                                )}
                              </div>

                              {/* Статистика профиля */}
                              <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                                <span className="inline-flex items-center gap-1">
                                  <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                                  {p.streakDays} дн. ударно
                                </span>
                                <span>•</span>
                                <span className="inline-flex items-center gap-1">
                                  <Award className="w-3.5 h-3.5 text-indigo-500" />
                                  {p.totalExercisesSolved} упр.
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Кнопка переключения / удаления */}
                          <div className="flex items-center gap-2 shrink-0">
                            {!isActive && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  switchProfile(p.id);
                                }}
                                className="text-xs font-semibold px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white rounded-xl transition-colors"
                              >
                                Выбрать
                              </button>
                            )}

                            {profiles.length > 1 && confirmDeleteId !== p.id && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setConfirmDeleteId(p.id);
                                  setDeleteConfirmName('');
                                }}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors opacity-80 group-hover:opacity-100"
                                title="Удалить профиль"
                                aria-label="Удалить профиль"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}

                            {profiles.length > 1 &&
                              confirmDeleteId === p.id &&
                              p.totalExercisesSolved === 0 && (
                                <div
                                  className="flex items-center gap-1"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmDelete(p.id)}
                                    className="rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-rose-700"
                                  >
                                    Да
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setConfirmDeleteId(null);
                                      setDeleteConfirmName('');
                                    }}
                                    className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                                  >
                                    Отмена
                                  </button>
                                </div>
                              )}
                          </div>
                        </div>

                        {profiles.length > 1 &&
                          confirmDeleteId === p.id &&
                          p.totalExercisesSolved > 0 && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="mt-3 rounded-xl border border-rose-200 bg-rose-50/80 p-3 space-y-2 text-xs"
                            >
                              <p className="font-semibold text-rose-900">
                                У этого ученика уже решено {p.totalExercisesSolved} упр. Чтобы удалить профиль, введите имя «{p.name}»:
                              </p>
                              <div className="flex flex-wrap items-center gap-2">
                                <input
                                  type="text"
                                  value={deleteConfirmName}
                                  onChange={(e) =>
                                    setDeleteConfirmName(e.target.value)
                                  }
                                  placeholder={p.name}
                                  aria-label={`Подтвердите удаление профиля ${p.name}`}
                                  className="flex-1 min-w-[140px] rounded-lg border border-rose-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-rose-500 focus:outline-none"
                                />
                                <button
                                  type="button"
                                  disabled={!isNameConfirmed}
                                  onClick={() => handleConfirmDelete(p.id)}
                                  className="rounded-lg bg-rose-600 px-3 py-1.5 font-bold text-white hover:bg-rose-700 disabled:opacity-40"
                                >
                                  Удалить
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setConfirmDeleteId(null);
                                    setDeleteConfirmName('');
                                  }}
                                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-700 hover:bg-slate-100"
                                >
                                  Отмена
                                </button>
                              </div>
                            </div>
                          )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Кнопка создания нового профиля */}
              <button
                onClick={() => {
                  setIsCreating(true);
                  setErrorMsg('');
                }}
                className="w-full py-3.5 px-4 rounded-2xl border-2 border-dashed border-indigo-200 hover:border-indigo-400 bg-indigo-50/30 hover:bg-indigo-50 text-indigo-700 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>Добавить нового ученика</span>
              </button>

              {profiles.length >= 2 && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Общее устройство
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Спрашивать, кто сейчас занимается, при открытии приложения (чтобы не перепутать профили).
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 shrink-0 pt-0.5">
                    <input
                      type="checkbox"
                      checked={askProfileOnLaunch}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setAskProfileOnLaunch(checked);
                        saveAskProfileOnLaunch(checked);
                      }}
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-xs font-bold text-slate-800">
                      {askProfileOnLaunch ? 'Вкл' : 'Выкл'}
                    </span>
                  </label>
                </div>
              )}

              {/* Настройка цветовой темы */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Оформление темы
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    По умолчанию подстраивается под систему, но можно закрепить светлую или тёмную тему.
                  </p>
                </div>
                <ThemeToggle variant="segmented" />
              </div>

              {/* Облачная синхронизация (VPS SQLite) */}
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                      <Cloud className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      Семейная синхронизация (VPS)
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Один код синхронизирует все профили этого устройства между телефоном, планшетом и ПК.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 shrink-0">
                    <input
                      type="checkbox"
                      checked={cloudSyncEnabled}
                      onChange={(e) => handleToggleCloudSync(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-xs font-bold text-slate-800">
                      {cloudSyncEnabled ? 'Вкл' : 'Выкл'}
                    </span>
                  </label>
                </div>

                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={syncKey}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSyncKey(val);
                      saveCloudSyncConfig({
                        ...loadCloudSyncConfig(),
                        enabled: cloudSyncEnabled,
                        syncKey: val.trim(),
                        serverUrl: serverUrl.trim(),
                      });
                    }}
                    placeholder="Код (мин. 8 символов) или создайте"
                    aria-label="Код облачной синхронизации"
                    className="flex-1 min-w-[160px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono font-bold text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = generateSyncKey();
                      setSyncKey(next);
                      saveCloudSyncConfig({
                        ...loadCloudSyncConfig(),
                        enabled: cloudSyncEnabled,
                        syncKey: next,
                        serverUrl: serverUrl.trim(),
                      });
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Создать код
                  </button>
                  {syncKey.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={handleCopySyncKey}
                      aria-label="Скопировать код синхронизации"
                      title="Скопировать код"
                      className="rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleSyncNow()}
                    disabled={isSyncing}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    {isSyncing ? 'Синхронизация...' : 'Синхронизировать сейчас'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowAdvancedServerUrl((v) => !v)}
                    className="text-[11px] font-semibold text-indigo-700 hover:underline"
                  >
                    {showAdvancedServerUrl ? 'Скрыть адрес сервера' : 'Указать другой URL сервера'}
                  </button>
                </div>

                {showAdvancedServerUrl && (
                  <input
                    type="url"
                    value={serverUrl}
                    onChange={(e) => {
                      const val = e.target.value;
                      setServerUrl(val);
                      saveCloudSyncConfig({
                        ...loadCloudSyncConfig(),
                        enabled: cloudSyncEnabled,
                        syncKey: syncKey.trim(),
                        serverUrl: val.trim(),
                      });
                    }}
                    onBlur={() => {
                      void probeServerCapabilities();
                    }}
                    placeholder="По умолчанию: текущий сервер (оставьте пустым на VPS)"
                    aria-label="URL сервера синхронизации"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                )}

                {lastSyncedAt && (
                  <p className="text-[11px] text-slate-500">
                    Последняя синхронизация:{' '}
                    {new Date(lastSyncedAt).toLocaleString('ru-RU')}
                  </p>
                )}

                {syncFeedback && (
                  <p
                    role="status"
                    className={`rounded-xl border px-3 py-2 text-xs font-medium ${
                      syncFeedback.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-rose-200 bg-rose-50 text-rose-800'
                    }`}
                  >
                    {syncFeedback.text}
                  </p>
                )}
              </div>

              {/* Резервная копия прогресса (JSON Export / Import) */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Резервная копия прогресса (JSON)
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Сохраните весь прогресс, карточки SRS и личные слова в файл для переноса на другое устройство.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                  >
                    <Download className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                    Скачать бэкап (.json)
                  </button>

                  <button
                    type="button"
                    onClick={() => restoreInputRef.current?.click()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-900 hover:bg-indigo-100"
                  >
                    <Upload className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                    Восстановить из файла
                  </button>
                  <input
                    ref={restoreInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleSelectRestoreFile}
                    className="hidden"
                    aria-label="Выбрать файл резервной копии JSON"
                  />
                </div>

                {pendingRestore && (
                  <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 space-y-2 text-xs text-amber-950">
                    {profiles.length > 1 && (
                      <p className="font-bold text-amber-900">
                        ⚠️ На этом устройстве сейчас {formatRuProfiles(profiles.length)} — восстановление заменит данные всех профилей.
                      </p>
                    )}
                    <p className="font-semibold">
                      Заменить текущие данные бэкапом ({pendingRestore.summary.profilesCount} проф.,{' '}
                      {pendingRestore.summary.completedCount} упр./уроков,{' '}
                      {pendingRestore.summary.srsCount} карточ. SRS)?
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleConfirmRestore}
                        className="rounded-lg bg-amber-600 px-3 py-1.5 font-bold text-white hover:bg-amber-700"
                      >
                        Подтвердить восстановление
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingRestore(null)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold text-slate-700 hover:bg-slate-100"
                      >
                        Отмена
                      </button>
                    </div>
                  </div>
                )}

                {backupFeedback && (
                  <p
                    role="status"
                    className={`rounded-xl border px-3 py-2 text-xs font-medium ${
                      backupFeedback.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-rose-200 bg-rose-50 text-rose-800'
                    }`}
                  >
                    {backupFeedback.text}
                  </p>
                )}
              </div>
            </>
          ) : (
            /* Форма создания профиля */
            <form onSubmit={handleCreate} className="space-y-5">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>Новый профиль ученика</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  Отмена
                </button>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {errorMsg}
                </div>
              )}

              {/* Имя */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Имя ученика
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Например: Мария, Паша, Денис..."
                  maxLength={30}
                  autoFocus
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base sm:text-sm font-medium"
                />
              </div>

              {/* Выбор аватара */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Выберите аватар
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {DEFAULT_AVATARS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setAvatar(emoji)}
                      className={`h-12 rounded-xl text-2xl flex items-center justify-center transition-all ${
                        avatar === emoji
                          ? 'bg-indigo-100 ring-2 ring-indigo-600 scale-105'
                          : 'bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Выбор цвета */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Цветовой акцент
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {DEFAULT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setColor(c.id)}
                      className={`h-9 rounded-xl flex items-center justify-center transition-all ${c.bg} ${
                        color === c.id
                          ? 'ring-4 ring-offset-2 ring-indigo-500 scale-105'
                          : 'opacity-85 hover:opacity-100'
                      }`}
                      title={c.label}
                    >
                      {color === c.id && (
                        <Check className="w-4 h-4 text-white stroke-[3]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Кнопки сохранения */}
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-200 transition-all"
                >
                  Сохранить и начать
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
