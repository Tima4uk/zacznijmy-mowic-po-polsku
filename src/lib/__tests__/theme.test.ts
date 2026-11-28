import { describe, it, expect } from 'vitest';
import {
  computeTwoStateNextPreference,
  getEffectiveTheme,
} from '../theme';

describe('Theme controller (dark-mode-toggle semantics)', () => {
  it('1. getEffectiveTheme respects stored override and falls back to system preference', () => {
    expect(getEffectiveTheme(null, false)).toBe('light');
    expect(getEffectiveTheme(null, true)).toBe('dark');
    expect(getEffectiveTheme('dark', false)).toBe('dark');
    expect(getEffectiveTheme('light', true)).toBe('light');
  });

  it('2. Two-state toggle follows OS light -> dark override -> revert to system on undo', () => {
    // OS is light, currently following system -> user clicks -> pins 'dark'
    const step1 = computeTwoStateNextPreference(null, false);
    expect(step1).toBe('dark');

    // OS later switches to dark while user is pinned to 'dark' -> stored 'dark' remains pinned;
    // clicking now toggles opposite ('light')
    const step2WithDarkOs = computeTwoStateNextPreference(step1, true);
    expect(step2WithDarkOs).toBe('light');

    // OS switches back to light while pinned 'dark' -> clicking reverts to system (null)
    const step3BackToLightOs = computeTwoStateNextPreference(step1, false);
    expect(step3BackToLightOs).toBeNull();
  });

  it('3. Two-state toggle follows OS dark -> light override -> revert to system on undo', () => {
    const step1 = computeTwoStateNextPreference(null, true);
    expect(step1).toBe('light');

    const step2 = computeTwoStateNextPreference(step1, true);
    expect(step2).toBeNull();
  });
});
