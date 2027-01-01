'use client';

import { track } from '@vercel/analytics';
import { readConsent } from '@/app/components/consent';

/** Consent-gated event helper. Form values and query strings are never sent. */
export function trackEvent(name: string, properties: Record<string, string | number | boolean>) {
  if (readConsent() !== 'granted') return;
  try {
    track(name, properties);
  } catch {
    // Analytics must never interrupt navigation or form submission.
  }
}
