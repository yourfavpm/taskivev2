'use client';

import { useState, useRef, useEffect } from 'react';
import { site } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent';

export default function StartEngagementForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  const success = status === 'sent';
  const loading = status === 'sending';

  useEffect(() => {
    if (!success || !wrapperRef.current) return;
    const timer = setTimeout(() => {
      wrapperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(timer);
  }, [success]);

  const handleFocus = (e: React.FocusEvent<HTMLElement>) => {
    if (window.innerWidth < 768) {
      setTimeout(() => {
        e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setError('');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/start-engagement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          payload.error ||
            `We could not send that just now. Please try again, or email ${site.email}.`
        );
      }

      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      setError(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please try again, or email ${site.email}.`
      );
    }
  };

  return (
    <div ref={wrapperRef}>
      {success ? (
        /* ── SUCCESS STATE ──────────────────────────────────────── */
        <div style={{ padding: '48px 0 24px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'var(--signal-dim)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--signal)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div className="eyebrow" style={{ marginBottom: '14px' }}>
            <span className="dot"></span>REQUEST RECEIVED
          </div>
          <h2 style={{ fontSize: 'clamp(22px,3vw,32px)', marginBottom: '14px', lineHeight: 1.2 }}>
            We&apos;ll be in touch {site.responsePromise}.
          </h2>
          <p style={{ color: 'var(--slate)', fontSize: '15px', lineHeight: 1.7, maxWidth: '520px', marginBottom: '20px' }}>
            A senior team member is reviewing your submission now. Check your inbox, we&apos;ve sent
            a confirmation with everything you told us and what happens next.
          </p>
          <p style={{ fontSize: '13.5px', color: 'var(--slate-soft)' }}>
            Questions in the meantime?{' '}
            <a href={`mailto:${site.email}`} style={{ color: 'var(--signal)' }}>{site.email}</a>
          </p>
        </div>
      ) : (
        /* ── FORM STATE ─────────────────────────────────────────── */
        <form id="engagement-form" onSubmit={handleSubmit} noValidate={false}>
          {/* Honeypot. Hidden from people, irresistible to bots. */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
            <label htmlFor="companyWebsite">Company website</label>
            <input type="text" id="companyWebsite" name="companyWebsite" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="fullName">Full name</label>
              <input type="text" id="fullName" name="fullName" placeholder="Jordan Lee" maxLength={120} autoComplete="name" required onFocus={handleFocus} />
            </div>
            <div className="field">
              <label htmlFor="email">Work email</label>
              <input type="email" id="email" name="email" placeholder="jordan@company.com" maxLength={254} autoComplete="email" required onFocus={handleFocus} />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="companyName">Company name</label>
              <input type="text" id="companyName" name="companyName" placeholder="Company Inc." maxLength={160} autoComplete="organization" required onFocus={handleFocus} />
            </div>
            <div className="field">
              <label htmlFor="companySize">Company size</label>
              <select id="companySize" name="companySize" required onFocus={handleFocus}>
                <option value="">Select one</option>
                <option>1–10 employees</option>
                <option>11–50 employees</option>
                <option>51–200 employees</option>
                <option>201–1,000 employees</option>
                <option>1,000+ employees</option>
              </select>
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="projectType">Project type</label>
              <select id="projectType" name="projectType" required onFocus={handleFocus}>
                <option value="">Select one</option>
                <option>New platform or product build</option>
                <option>Platform modernisation</option>
                <option>Operational automation</option>
                <option>Systems integration</option>
                <option>Fractional technical leadership</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="timeline">Timeline</label>
              <select id="timeline" name="timeline" required onFocus={handleFocus}>
                <option value="">Select one</option>
                <option>ASAP / urgent</option>
                <option>Within 1 month</option>
                <option>1–3 months</option>
                <option>3+ months out</option>
                <option>Just exploring</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="budget">Estimated budget range (optional)</label>
            <select id="budget" name="budget" onFocus={handleFocus}>
              <option value="">Prefer not to say yet</option>
              <option>$15,000 – $50,000</option>
              <option>$50,000 – $150,000</option>
              <option>$150,000 – $400,000</option>
              <option>$400,000+</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="description">What are you building, and what&apos;s at stake?</label>
            <textarea id="description" name="description" rows={6} maxLength={4000} placeholder="Tell us about the business problem, the workflow, and what needs to be true for this to work." required onFocus={handleFocus}></textarea>
          </div>

          {error && (
            <div
              id="error-msg"
              role="alert"
              style={{ marginTop: '16px', color: 'var(--state-error)', fontSize: '14px', padding: '12px', backgroundColor: 'rgba(255,107,107,0.10)', border: '1px solid var(--state-error)', borderRadius: 'var(--radius)', marginBottom: '16px' }}
            >
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg btn-block" id="submit-btn" disabled={loading}>
            {loading ? 'Sending…' : 'Send to Taskive →'}
          </button>
        </form>
      )}
    </div>
  );
}
