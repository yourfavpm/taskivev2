'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { StatusAnnouncer } from '../status/States';
import type { UseEnquiryForm } from './useEnquiryForm';


/**
 * TASK-077. The frame every enquiry form sits in: the live region, the
 * honeypot, the failure panel, the submit button and the success state.
 *
 * Having it in one place is what stops the three forms drifting into three
 * different ideas of what a failure looks like.
 */
export function EnquiryShell({
  form, children, submitLabel, successTitle, successBody, legend,
}: {
  form: UseEnquiryForm;
  children: ReactNode;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  legend?: string;
}) {
  if (form.status === 'success') {
    return (
      <div className="enquiry-success" role="status">
        <p className="enquiry-success-mark" aria-hidden="true">✓</p>
        <h2 className="enquiry-success-title">{successTitle}</h2>
        <p className="enquiry-success-body">{successBody}</p>
        {form.reference && form.reference !== 'ENQ-RECEIVED' && (
          <p className="enquiry-reference">
            Your reference <strong>{form.reference}</strong>
            <span className="enquiry-reference-note">
              We have emailed a copy. Quote it if you need to follow up.
            </span>
          </p>
        )}
        <div className="enquiry-success-actions">
          <Link href="/work" className="btn btn-ghost">See our work</Link>
          <Link href="/" className="btn btn-text">Back to the homepage</Link>
        </div>
      </div>
    );
  }

  const busy = form.status === 'submitting';

  return (
    <form className="enquiry-form" onSubmit={form.submit} noValidate>
      <StatusAnnouncer
        message={form.announcement}
        urgency={form.status === 'error' ? 'assertive' : 'polite'}
      />

      {legend && <p className="enquiry-legend">{legend}</p>}

      {form.formError && (
        <div className="state state-error enquiry-form-error" role="alert">
          <p className="state-title">That did not send</p>
          <p className="state-desc">{form.formError}</p>
        </div>
      )}

      {children}

      {/*
        The honeypot. Hidden from sight and from assistive technology, and
        left out of the tab order, so only something filling the form
        programmatically will complete it.
      */}
      <div className="enquiry-trap" aria-hidden="true">
        <label htmlFor={form.honeypot.name}>Leave this field empty</label>
        <input
          id={form.honeypot.name}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...form.honeypot}
        />
      </div>

      <div className="enquiry-actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={busy} aria-busy={busy || undefined}>
          {busy && <span className="btn-spinner" aria-hidden="true" />}
          {busy ? 'Sending…' : submitLabel}
        </button>
        <p className="enquiry-smallprint">
          We reply within one business day. Your details are used to answer this
          enquiry and nothing else, as set out in our{' '}
          <Link href="/privacy-policy">privacy policy</Link>.
        </p>
      </div>
    </form>
  );
}
