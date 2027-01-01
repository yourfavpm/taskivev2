/**
 * TASK-073 and TASK-076. The one request pipeline all three enquiry
 * endpoints run through, so none of them can forget a step.
 *
 * Order matters, and it is this:
 *
 *   1  rate limit            cheapest rejection first
 *   2  body size cap         before parsing, so a huge body is never held
 *   3  parse                 malformed JSON is a 400, not a 500
 *   4  honeypot              answer like a success, do no work
 *   5  timing                a form completed in under two seconds is a bot
 *   6  validate              the shared schema, authoritative here
 *   7  duplicate check       same person, same content, last ten minutes
 *   8  persist               after this the enquiry cannot be lost
 *   9  notify                internal mail, then the visitor's confirmation
 *  10  CRM outbox           best effort, never blocks the response
 *
 * Steps 8 onward are deliberately ordered by what the business cannot afford
 * to lose. The row is first, the internal notification second, the visitor's
 * auto-responder third, the CRM last.
 */
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

import { ConfigError, readFormEnv, type FormEnv } from './env';
import { clientKey, rateLimitAttempt, rateLimitSubmission } from './rate-limit';
import { validate, summarise, type FieldErrors, type Labels, type Schema, type Infer } from './validation';
import { dedupeHash, isDuplicate, recordCrmResult, storeEnquiry, type EnquiryType } from './enquiries';
import { pushToCrm, toCrmLead } from './crm';

/** Hidden input real people never fill in. */
export const HONEYPOT_FIELD = 'companyWebsiteUrl';

/** Below this, nobody read the form. */
const MIN_COMPLETION_MS = 2000;

/** Nothing legitimate approaches this. */
const MAX_BODY_BYTES = 64 * 1024;

const GENERIC_ERROR =
  'We could not submit that just now. Please try again in a moment, or email info@taskive.tech.';

export interface EnquiryResponse {
  ok: boolean;
  reference?: string;
  error?: string;
  fieldErrors?: FieldErrors;
}

export interface EnquiryConfig<S extends Schema> {
  type: EnquiryType;
  /** Safe default attribution if an older form does not send its page path. */
  sourcePath?: string;
  schema: S;
  labels: Labels;
  /** Rules that span more than one field, e.g. "roles or a recommendation". */
  crossChecks?: (value: Infer<S>) => FieldErrors;
  /** Subject and body of the mail that reaches the team. */
  internalEmail: (value: Infer<S>, meta: { reference: string; submittedAt: string }) => { subject: string; html: string };
  /** Subject and body of the visitor's confirmation. */
  replyEmail: (value: Infer<S>, meta: { reference: string; submittedAt: string }) => { subject: string; html: string };
  /** Which validated fields identify the person, for the denormalised columns. */
  identity: (value: Infer<S>) => { fullName: string; email: string; companyName?: string };
}

const json = (body: EnquiryResponse, status = 200) => NextResponse.json(body, { status });

function submittedAtLabel(): string {
  return `${new Date().toLocaleString('en-GB', {
    dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC',
  })} UTC`;
}

async function sendWithRetry(
  send: () => Promise<{ error: { statusCode?: number | null; message?: string } | null }>
): Promise<void> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const { error } = await send();
    if (!error) return;
    const transient = error.statusCode === 429 || (typeof error.statusCode === 'number' && error.statusCode >= 500);
    if (!transient || attempt === 2) throw error;
    await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
  }
}

export async function handleEnquiry<S extends Schema>(
  req: Request,
  config: EnquiryConfig<S>
): Promise<NextResponse> {
  // 1 ---------------------------------------------------------- rate limit
  // The generous window. A mistyped field must not count towards the strict
  // one, or correcting a long form locks the person out.
  const who = clientKey(req);
  const limit = rateLimitAttempt(`${config.type}:${who}`);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions from this connection. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  // 2 ------------------------------------------------------- body size cap
  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'That submission is too large.' }, 413);
  }
  const reader = req.body?.getReader();
  if (!reader) return json({ ok: false, error: 'Malformed request.' }, 400);
  const chunks: Uint8Array[] = [];
  let bodyBytes = 0;
  try {
    while (true) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      bodyBytes += chunk.byteLength;
      if (bodyBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return json({ ok: false, error: 'That submission is too large.' }, 413);
      }
      chunks.push(chunk);
    }
  } catch {
    return json({ ok: false, error: 'Could not read that submission.' }, 400);
  }
  const raw = new TextDecoder().decode(Buffer.concat(chunks));
  if (bodyBytes > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'That submission is too large.' }, 413);
  }

  // 3 ------------------------------------------------------------- parse
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
    if (typeof body !== 'object' || body === null || Array.isArray(body)) throw new Error('shape');
  } catch {
    return json({ ok: false, error: 'Malformed request.' }, 400);
  }

  // 4 ----------------------------------------------------------- honeypot
  // Answer in the shape of a success so a bot learns nothing, and do no work.
  if (typeof body[HONEYPOT_FIELD] === 'string' && (body[HONEYPOT_FIELD] as string).trim() !== '') {
    return json({ ok: true, reference: 'ENQ-RECEIVED' });
  }

  // 5 ------------------------------------------------------------- timing
  const elapsed = Number(body.elapsedMs ?? 0);
  if (Number.isFinite(elapsed) && elapsed > 0 && elapsed < MIN_COMPLETION_MS) {
    return json({ ok: true, reference: 'ENQ-RECEIVED' });
  }

  // 6 ----------------------------------------------------------- validate
  const result = validate(config.schema, config.labels, body);
  if (!result.ok) {
    return json({ ok: false, error: summarise(result.errors), fieldErrors: result.errors }, 400);
  }
  const value = result.value as Infer<S>;

  const crossErrors = config.crossChecks?.(value) ?? {};
  if (Object.keys(crossErrors).length > 0) {
    return json({ ok: false, error: summarise(crossErrors), fieldErrors: crossErrors }, 400);
  }

  // ------------------------------------------------------------ configuration
  let env: FormEnv;
  try {
    env = readFormEnv();
  } catch (error) {
    // This used to answer "thanks, we'll be in touch" and drop the lead.
    console.error(`[${config.type}] configuration error:`, error instanceof ConfigError ? error.message : error);
    return json({ ok: false, error: GENERIC_ERROR }, 503);
  }

  // The strict window, spent only now that the request is real work.
  const submissions = rateLimitSubmission(`${config.type}:${who}`);
  if (!submissions.ok) {
    return NextResponse.json(
      { ok: false, error: 'You have sent several enquiries already. Please give us a chance to reply before sending another.' },
      { status: 429, headers: { 'Retry-After': String(submissions.retryAfterSeconds) } }
    );
  }

  const identity = config.identity(value);
  const payload = value as unknown as Record<string, unknown>;
  const hash = dedupeHash(config.type, identity.email, payload);

  // 7 ---------------------------------------------------------- duplicate
  if (await isDuplicate(env, hash)) {
    // Almost always a double click or an impatient second press. Treat it as
    // the success it is, rather than an error the person cannot act on.
    return json({ ok: true, reference: 'ENQ-RECEIVED' });
  }

  // 8 ------------------------------------------------------------ persist
  let stored;
  try {
    stored = await storeEnquiry(
      env,
      {
        type: config.type,
        fullName: identity.fullName,
        email: identity.email,
        companyName: identity.companyName,
        payload,
        sourcePath: typeof body.sourcePath === 'string' && body.sourcePath.startsWith('/') && !body.sourcePath.startsWith('//')
          ? body.sourcePath.slice(0, 200)
          : config.sourcePath,
      },
      hash
    );
  } catch (error) {
    console.error(`[${config.type}] enquiry insert failed:`, error);
    return json({ ok: false, error: GENERIC_ERROR }, 503);
  }

  // 9 ------------------------------------------------------------- notify
  const meta = { reference: stored.reference, submittedAt: submittedAtLabel() };
  const resend = new Resend(env.resendApiKey);

  try {
    const internal = config.internalEmail(value, meta);
    await sendWithRetry(() => resend.emails.send({
      from: env.mailFrom,
      to: [env.notifyTo],
      replyTo: identity.email,
      subject: internal.subject,
      html: internal.html,
    }));
  } catch (error) {
    // The enquiry is already safely stored and visible in the admin portal.
    // An email outage must not tell the visitor their submission failed and
    // encourage a duplicate submission.
    console.error(`[${config.type}] notification email failed for ${stored.reference}:`, error);
  }

  try {
    const reply = config.replyEmail(value, meta);
    await sendWithRetry(() => resend.emails.send({
      from: env.mailFrom,
      to: [identity.email],
      replyTo: env.notifyTo,
      subject: reply.subject,
      html: reply.html,
    }));
  } catch (error) {
    // The team has the lead. A missing auto-responder is not the visitor's
    // problem and must not turn a captured lead into a visible failure.
    console.error(`[${config.type}] auto-responder failed for ${stored.reference}:`, error);
  }

  // 10 -------------------------------------------------------- CRM outbox
  try {
    const crm = await pushToCrm(
      toCrmLead({ reference: stored.reference, type: config.type, ...identity, payload })
    );
    if (crm.ok) {
      await recordCrmResult(env, stored.id, 'sent');
    } else if (crm.skipped) {
      // No CRM configured yet. Not a failure, and not something to retry.
      await recordCrmResult(env, stored.id, 'skipped');
    } else {
      await recordCrmResult(env, stored.id, 'failed', crm.error);
    }
  } catch (error) {
    console.error(`[${config.type}] CRM push threw for ${stored.reference}:`, error);
  }

  return json({ ok: true, reference: stored.reference });
}
