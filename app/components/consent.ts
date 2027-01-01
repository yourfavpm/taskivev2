export const CONSENT_KEY = 'taskive-analytics-consent';
export const CONSENT_EVENT = 'taskive:consent-change';

export type ConsentValue = 'granted' | 'denied';

/** Reads the stored choice. Returns null when the visitor has not chosen yet. */
export function readConsent(): ConsentValue | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    return stored === 'granted' || stored === 'denied' ? stored : null;
  } catch {
    // Private mode and blocked storage both land here. Treat as no choice.
    return null;
  }
}

export function writeConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Nothing persisted, but still tell the page so the banner closes.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export function openConsentPreferences() {
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: 'reopen' }));
}
