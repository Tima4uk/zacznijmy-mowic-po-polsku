export type ThemePreference = 'system' | 'light' | 'dark';
export type StoredThemeOverride = 'light' | 'dark' | null;

export const THEME_STORAGE_KEY = 'color-scheme';

/**
 * Читает сохранённое пользователем явное переопределение темы из localStorage.
 * Возвращает null, если активна системная тема.
 */
export function readStoredTheme(): StoredThemeOverride {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    return raw === 'light' || raw === 'dark' ? raw : null;
  } catch {
    return null;
  }
}

/**
 * Вычисляет текущую отображаемую тему с учётом ручного выбора и предпочтения ОС.
 */
export function getEffectiveTheme(
  stored: StoredThemeOverride,
  systemPrefersDark: boolean
): 'light' | 'dark' {
  if (stored === 'light' || stored === 'dark') return stored;
  return systemPrefersDark ? 'dark' : 'light';
}

/**
 * Правило двухпозиционного переключателя (comfort toggle) из стандарта dark-mode-toggle:
 * - целевая тема = противоположность текущей отображаемой;
 * - если целевая тема отличается от системной — сохраняем её явно;
 * - если целевая тема совпадает с системной — удаляем ключ (возврат к system default),
 *   чтобы не фиксировать тему вопреки будущим сменам режима ОС.
 */
export function computeTwoStateNextPreference(
  stored: StoredThemeOverride,
  systemPrefersDark: boolean
): StoredThemeOverride {
  const effective = getEffectiveTheme(stored, systemPrefersDark);
  const target: 'light' | 'dark' = effective === 'dark' ? 'light' : 'dark';
  const systemScheme: 'light' | 'dark' = systemPrefersDark ? 'dark' : 'light';
  return target === systemScheme ? null : target;
}

/**
 * Применяет выбранную тему к <meta name="color-scheme"> и localStorage (без удаления на смену ОС).
 */
export function applyThemePreference(pref: ThemePreference): void {
  if (typeof window === 'undefined') return;

  const metaContent = pref === 'system' ? 'light dark' : pref;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', metaContent);
  }

  try {
    if (pref === 'system') {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, pref);
    }
  } catch {
    // Ignore restricted storage errors while still applying theme in DOM
  }
}
