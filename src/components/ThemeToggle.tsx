'use client';

import React, { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import {
  StoredThemeOverride,
  ThemePreference,
  THEME_STORAGE_KEY,
  applyThemePreference,
  computeTwoStateNextPreference,
  getEffectiveTheme,
  readStoredTheme,
} from '@/lib/theme';

interface ThemeToggleProps {
  variant?: 'compact' | 'segmented';
}

export function ThemeToggle({ variant = 'compact' }: ThemeToggleProps) {
  const [stored, setStored] = useState<StoredThemeOverride>(null);
  const [systemDark, setSystemDark] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    setStored(readStoredTheme());

    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (mq) {
      setSystemDark(mq.matches);
      const onMediaChange = (e: MediaQueryListEvent) => {
        // ВАЖНО: при изменении темы ОС НЕ удаляем сохранённый выбор пользователя
        setSystemDark(e.matches);
      };
      mq.addEventListener('change', onMediaChange);

      const onStorage = (e: StorageEvent) => {
        if (e.key === THEME_STORAGE_KEY || e.key === null) {
          const next = readStoredTheme();
          setStored(next);
          const meta = document.querySelector('meta[name="color-scheme"]');
          if (meta) {
            meta.setAttribute('content', next ?? 'light dark');
          }
        }
      };
      window.addEventListener('storage', onStorage);

      return () => {
        mq.removeEventListener('change', onMediaChange);
        window.removeEventListener('storage', onStorage);
      };
    }
  }, []);

  const effective = getEffectiveTheme(stored, systemDark);
  const currentPref: ThemePreference = stored ?? 'system';

  const handleCompactToggle = () => {
    const nextOverride = computeTwoStateNextPreference(stored, systemDark);
    const nextPref: ThemePreference = nextOverride ?? 'system';
    applyThemePreference(nextPref);
    setStored(nextOverride);
  };

  const handleSelectPref = (pref: ThemePreference) => {
    applyThemePreference(pref);
    setStored(pref === 'system' ? null : pref);
  };

  if (variant === 'segmented') {
    const systemLabel = mounted
      ? `Система (${systemDark ? 'тёмная' : 'светлая'})`
      : 'Система';

    return (
      <div
        role="group"
        aria-label="Выбор цветовой темы"
        className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-bold"
      >
        <button
          type="button"
          onClick={() => handleSelectPref('system')}
          aria-pressed={currentPref === 'system'}
          className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 transition-colors ${
            currentPref === 'system'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{systemLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectPref('light')}
          aria-pressed={currentPref === 'light'}
          className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 transition-colors ${
            currentPref === 'light'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Светлая</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectPref('dark')}
          aria-pressed={currentPref === 'dark'}
          className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 transition-colors ${
            currentPref === 'dark'
              ? 'bg-white text-slate-900 shadow-2xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Тёмная</span>
        </button>
      </div>
    );
  }

  const label =
    effective === 'dark'
      ? 'Переключить на светлую тему'
      : 'Переключить на тёмную тему';

  return (
    <button
      type="button"
      onClick={handleCompactToggle}
      title={label}
      aria-label={label}
      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 sm:px-2.5 sm:py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
    >
      {mounted && effective === 'dark' ? (
        <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-slate-600" aria-hidden="true" />
      )}
    </button>
  );
}
