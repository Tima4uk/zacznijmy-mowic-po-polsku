const ASK_PROFILE_ON_LAUNCH_KEY = 'polish_ask_profile_on_launch_v1';
const PROFILE_PICKED_SESSION_KEY = 'polish_profile_picked_session_v1';

export function loadAskProfileOnLaunch(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = localStorage.getItem(ASK_PROFILE_ON_LAUNCH_KEY);
    if (raw === null) return true;
    return raw !== 'false' && raw !== '0';
  } catch {
    return true;
  }
}

export function saveAskProfileOnLaunch(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ASK_PROFILE_ON_LAUNCH_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage quota errors
  }
}

export function hasPickedProfileThisSession(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return sessionStorage.getItem(PROFILE_PICKED_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markProfilePickedThisSession(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(PROFILE_PICKED_SESSION_KEY, '1');
  } catch {
    // Ignore storage quota errors
  }
}
