'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  summarise, validate, validateField,
  type FieldErrors, type Labels, type Schema, type Infer,
} from '@/lib/validation';
import { HONEYPOT_FIELD } from '@/lib/enquiry-handler';
import { trackEvent } from '@/lib/analytics-client';

/**
 * TASK-077. The behaviour every enquiry form shares.
 *
 * What it guarantees, which is the task's acceptance criteria:
 *
 *   - Entered data survives a recoverable failure. Nothing is cleared until
 *     the server has confirmed the enquiry, so a dropped connection or a 503
 *     leaves the visitor's answers on screen to resend.
 *   - A submission in flight cannot be submitted again. The button is
 *     disabled and a second call returns early.
 *   - Errors arrive per field and are announced once, not read out field by
 *     field as the visitor types.
 *
 * It runs the same schema the API runs, imported from lib, so a field cannot
 * pass here and fail there for a different reason.
 */

export type FormStatus = 'idle' | 'submitting' | 'error' | 'success';

export interface UseEnquiryForm {
  values: Record<string, unknown>;
  status: FormStatus;
  errors: FieldErrors;
  /** The failure that is not about one field: network, 503, rate limit. */
  formError: string;
  /** Set once the server has stored the enquiry. */
  reference: string;
  /** Written to the live region. Changes once per outcome. */
  announcement: string;
  setValue: (field: string, value: unknown) => void;
  /** Validates one field, used on blur. */
  checkField: (field: string) => void;
  submit: (event: React.FormEvent) => Promise<void>;
  /** Props for the hidden honeypot input. */
  honeypot: { name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void };
  errorFor: (field: string) => string | undefined;
  reset: () => void;
}

export function useEnquiryForm<S extends Schema>(opts: {
  endpoint: string;
  schema: S;
  labels: Labels;
  initial: Record<string, unknown>;
  /** Runs after field validation passes, for rules spanning several fields. */
  crossChecks?: (value: Infer<S>) => FieldErrors;
}): UseEnquiryForm {
  const { endpoint, schema, labels, initial, crossChecks } = opts;

  const [values, setValues] = useState<Record<string, unknown>>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [formError, setFormError] = useState('');
  const [reference, setReference] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const [trap, setTrap] = useState('');

  // When the form was first rendered. The server rejects anything completed
  // implausibly fast, which costs a real person nothing.
  //
  // Set in an effect rather than as the ref's initial value: reading the
  // clock during render is impure, and React may render a component more
  // than once before committing it. Null until mounted, and the server
  // treats a zero elapsed time as "no timing information" rather than as a
  // suspiciously fast submission.
  const startedAt = useRef<number | null>(null);
  const inFlight = useRef(false);
  const formStarted = useRef(false);
  const formKind = endpoint.includes('/product-team') ? 'product_team' : endpoint.includes('/contact') ? 'contact' : 'engagement';

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const setValue = useCallback((field: string, value: unknown) => {
    if (!formStarted.current) {
      formStarted.current = true;
      trackEvent(formKind === 'contact' ? 'contact_form_start' : `${formKind}_form_start`, { form_type: formKind });
    }
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear the error as soon as the visitor engages with the field again.
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, [formKind]);

  const checkField = useCallback(
    (field: string) => {
      const message = validateField(schema, labels, field, values[field]);
      setErrors((prev) => {
        if (!message) {
          if (!(field in prev)) return prev;
          const next = { ...prev };
          delete next[field];
          return next;
        }
        return { ...prev, [field]: message };
      });
    },
    [schema, labels, values]
  );

  const errorFor = useCallback((field: string) => errors[field], [errors]);

  const reset = useCallback(() => {
    formStarted.current = false;
    setValues(initial);
    setErrors({});
    setStatus('idle');
    setFormError('');
    setReference('');
    setAnnouncement('');
    startedAt.current = Date.now();
  }, [initial]);


  const submit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      if (inFlight.current) return;

      const local = validate(schema, labels, values);
      if (!local.ok) {
        trackEvent('form_validation_error', { form_type: formKind, page_path: window.location.pathname });
        setErrors(local.errors);
        setStatus('error');
        setFormError('');
        setAnnouncement(summarise(local.errors));
        return;
      }

      const cross = crossChecks?.(local.value as Infer<S>) ?? {};
      if (Object.keys(cross).length > 0) {
        trackEvent('form_validation_error', { form_type: formKind, page_path: window.location.pathname });
        setErrors(cross);
        setStatus('error');
        setFormError('');
        setAnnouncement(summarise(cross));
        return;
      }

      inFlight.current = true;
      setStatus('submitting');
      setErrors({});
      setFormError('');
      setAnnouncement('Sending your enquiry.');

      // A request that never returns is worse than one that fails: the
      // visitor cannot tell whether to wait or start again.
      const abort = new AbortController();
      const timeout = setTimeout(() => abort.abort(), 25_000);

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          signal: abort.signal,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            ...values,
            [HONEYPOT_FIELD]: trap,
            elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
            sourcePath: typeof window !== 'undefined' ? window.location.pathname : undefined,
          }),
        });

        const data = (await response.json().catch(() => ({}))) as {
          ok?: boolean; reference?: string; error?: string; fieldErrors?: FieldErrors;
        };

        if (response.ok && data.ok) {
          trackEvent(formKind === 'contact' ? 'contact_form_submit' : `${formKind}_form_submit`, { form_type: formKind });
          setReference(data.reference ?? '');
          setStatus('success');
          setAnnouncement('Your enquiry has been sent.');
          return;
        }

        // Everything below leaves `values` untouched, which is the point:
        // the visitor can correct one field or press send again without
        // retyping anything.
        if (data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setErrors(data.fieldErrors);
          setStatus('error');
          setAnnouncement(summarise(data.fieldErrors));
          return;
        }

        const message =
          data.error ||
          (response.status === 429
            ? 'Too many submissions from this connection. Please try again shortly.'
            : 'We could not send that just now. Your answers are still here, so you can try again.');
        setFormError(message);
        setStatus('error');
        setAnnouncement(message);
      } catch (error) {
        const timedOut = error instanceof DOMException && error.name === 'AbortError';
        const message = timedOut
          ? 'That took too long to send. Your answers are still here, so you can try again, or email info@taskive.tech.'
          : 'We could not reach the server. Check your connection and try again; your answers are still here.';
        setFormError(message);
        setStatus('error');
        setAnnouncement(message);
      } finally {
        clearTimeout(timeout);
        inFlight.current = false;
      }
    },
    [crossChecks, endpoint, formKind, labels, schema, trap, values]
  );

  const honeypot = useMemo(
    () => ({
      name: HONEYPOT_FIELD,
      value: trap,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setTrap(e.target.value),
    }),
    [trap]
  );

  return {
    values, status, errors, formError, reference, announcement,
    setValue, checkField, submit, honeypot, errorFor, reset,
  };
}




