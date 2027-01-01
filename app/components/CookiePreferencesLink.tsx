'use client';

import { openConsentPreferences } from './consent';

export default function CookiePreferencesLink() {
  return (
    <button type="button" className="linklike" onClick={openConsentPreferences}>
      Cookie Preferences
    </button>
  );
}
