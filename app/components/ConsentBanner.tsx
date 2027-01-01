'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/react';
import { CONSENT_EVENT, readConsent, writeConsent } from './consent';

/**
 * Shows the cookie notice until the visitor chooses, and only mounts analytics
 * once they have accepted. The choice lives in local storage, not a cookie,
 * and the cookie policy describes it that way.
 *
 * State is read through useSyncExternalStore rather than an effect so the
 * server render and the hydration render agree, with no flash of the banner
 * for people who already answered.
 */

// Set when the visitor reopens the notice from the footer link.
let reopened = false;

type Snapshot = `${'pending' | 'unset' | 'granted' | 'denied'}:${'open' | 'closed'}`;

function subscribe(onChange: () => void) {
  const handler = (event: Event) => {
    reopened = (event as CustomEvent).detail === 'reopen';
    onChange();
  };
  window.addEventListener(CONSENT_EVENT, handler);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, handler);
    window.removeEventListener('storage', onChange);
  };
}

function getSnapshot(): Snapshot {
  const stored = readConsent();
  const open = reopened || stored === null;
  return `${stored ?? 'unset'}:${open ? 'open' : 'closed'}`;
}

// Nothing is known server-side, so render neither the banner nor analytics.
const getServerSnapshot = (): Snapshot => 'pending:closed';

export default function ConsentBanner() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [consent, openState] = snapshot.split(':');

  const choose = (value: 'granted' | 'denied') => {
    reopened = false;
    writeConsent(value);
  };

  return (
    <>
      {consent === 'granted' && <Analytics />}

      {openState === 'open' && (
        <div className="consent-banner" role="region" aria-label="Cookie notice">
          <div className="wrap consent-inner">
            <p className="consent-copy">
              <strong>We would like to measure how this site is used.</strong>
              Taskive uses privacy-friendly, cookieless analytics to see which pages lead to an
              engagement request. Nothing is shared with advertisers, and nothing loads unless you
              accept. The <Link href="/cookie-policy">Cookie Policy</Link> has the detail.
            </p>
            <div className="consent-actions">
              <button type="button" className="btn btn-quiet" onClick={() => choose('denied')}>
                Decline
              </button>
              <button type="button" className="btn btn-primary" onClick={() => choose('granted')}>
                Accept analytics
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
