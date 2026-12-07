'use client';

import React, { useState } from 'react';
import { Award, Flame, UserPlus, Users, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { DEFAULT_COLORS } from '@/types/profile';
import {
  getTodayIsoDate,
  loadNotificationSettings,
} from '@/lib/notifications';
import {
  hasPickedProfileThisSession,
  loadAskProfileOnLaunch,
  markProfilePickedThisSession,
  saveAskProfileOnLaunch,
} from '@/lib/profile-preferences';

export function ProfileChooserOverlay() {
  const {
    isHydrated,
    profiles,
    currentProfile,
    switchProfile,
    setProfileModalOpen,
  } = useAppStore();

  const [dismissed, setDismissed] = useState(() =>
    hasPickedProfileThisSession()
  );
  const [dontAskAgain, setDontAskAgain] = useState(
    () => !loadAskProfileOnLaunch()
  );

  if (!isHydrated || profiles.length < 2 || dismissed || dontAskAgain) {
    return null;
  }

  const todayIso = getTodayIsoDate();

  const handleSelectProfile = async (profileId: string) => {
    markProfilePickedThisSession();
    setDismissed(true);
    await switchProfile(profileId);
  };

  const handleAddProfile = () => {
    markProfilePickedThisSession();
    setDismissed(true);
    setProfileModalOpen(true);
  };

  const handleToggleDontAsk = (checked: boolean) => {
    saveAskProfileOnLaunch(!checked);
    if (checked) {
      markProfilePickedThisSession();
      setDontAskAgain(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-chooser-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-6 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10">
              <Users className="h-5 w-5 text-indigo-300" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="profile-chooser-title"
                className="text-xl font-extrabold tracking-tight"
              >
                Кто сейчас учит польский?
              </h2>
              <p className="text-xs text-indigo-200 mt-0.5">
                На этом устройстве несколько учеников — выберите свой профиль перед началом
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {profiles.map((p) => {
              const colorScheme =
                DEFAULT_COLORS.find((c) => c.id === p.color) || DEFAULT_COLORS[0];
              const notif = loadNotificationSettings(p.id, todayIso);
              const todayDone =
                notif.todayDate === todayIso ? notif.todayExercisesDone : 0;
              const todayGoal = Math.max(1, notif.dailyGoalExercises);
              const isLastActive = currentProfile?.id === p.id;

              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => void handleSelectProfile(p.id)}
                  className={`group flex items-center gap-3.5 rounded-2xl border-2 p-3.5 text-left transition-all hover:border-indigo-500 hover:bg-indigo-50/40 active:scale-[0.99] ${
                    isLastActive
                      ? 'border-indigo-200 bg-indigo-50/20'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl text-white shadow-inner ${colorScheme.bg}`}
                  >
                    <span>{p.avatar}</span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-bold text-slate-900 truncate">
                        {p.name}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-indigo-600 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Flame className="h-3 w-3 text-amber-500 fill-amber-500" aria-hidden="true" />
                        {p.streakDays} дн.
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Award className="h-3 w-3 text-indigo-500" aria-hidden="true" />
                        {p.totalExercisesSolved} упр.
                      </span>
                      <span className="text-slate-600 font-semibold">
                        Сегодня: {todayDone}/{todayGoal}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleAddProfile}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 transition-colors"
            >
              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
              Добавить ученика
            </button>

            <label className="inline-flex items-center gap-2 text-xs text-slate-500 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dontAskAgain}
                onChange={(e) => handleToggleDontAsk(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Не спрашивать при входе на этом устройстве</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
