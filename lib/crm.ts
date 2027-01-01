/**
 * TASK-078. Outbound delivery of enquiries to Taskive's own CRM.
 *
 * Decision D5, settled 2026-12-31: the CRM is being built in-house rather
 * than bought, so this targets a generic signed webhook instead of any
 * vendor's SDK. The contract is in docs/CRM-INTEGRATION.md and is the thing
 * the CRM has to implement; nothing in the forms or the API routes changes
 * when it does.
 *
 * Three properties matter, and they are the task's acceptance criteria:
 *
 *   - A failed push never loses an enquiry. The row is written and the
 *     confirmation sent before this is called, and a failure only marks the
 *     outbox so it can be retried.
 *   - Turning it on is configuration, not a rewrite. With no CRM_WEBHOOK_URL
 *     set, every enquiry is marked `skipped` and the site behaves as now.
 *   - The mapping is explicit and in one place, so the CRM team can read
 *     exactly what arrives.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { EnquiryType } from './enquiries';

export interface CrmConfig {
  url: string;
  secret: string;
  timeoutMs: number;
}

export function readCrmConfig(): CrmConfig | null {
  const url = process.env.CRM_WEBHOOK_URL ?? '';
  const secret = process.env.CRM_WEBHOOK_SECRET ?? '';
  if (!url) return null;
  if (!secret) {
    console.error('[crm] CRM_WEBHOOK_URL is set but CRM_WEBHOOK_SECRET is not. Refusing to send unsigned.');
    return null;
  }
  return { url, secret, timeoutMs: Number(process.env.CRM_TIMEOUT_MS ?? 4000) };
}

/**
 * The payload the CRM receives. Deliberately flat and stable: adding a field
 * is safe, renaming one is a breaking change for the CRM.
 */
export interface CrmLead {
  reference: string;
  type: EnquiryType;
  submittedAt: string;
  source: 'taskive.tech';
  sourcePath?: string;
  contact: { fullName: string; email: string; companyName?: string };
  /** Everything specific to the enquiry type, as the form collected it. */
  detail: Record<string, unknown>;
}

export function toCrmLead(input: {
  reference: string;
  type: EnquiryType;
  fullName: string;
  email: string;
  companyName?: string;
  payload: Record<string, unknown>;
  sourcePath?: string;
}): CrmLead {
  return {
    reference: input.reference,
    type: input.type,
    submittedAt: new Date().toISOString(),
    source: 'taskive.tech',
    sourcePath: input.sourcePath,
    contact: {
      fullName: input.fullName,
      email: input.email,
      companyName: input.companyName,
    },
    detail: input.payload,
  };
}

export function sign(body: string, secret: string): string {
  return createHmac('sha256', secret).update(body).digest('hex');
}

/**
 * Verifies a signature produced by sign(). Exported for the CRM's own tests
 * and for any inbound status callback.
 */
export function verify(body: string, secret: string, signature: string): boolean {
  const expected = Buffer.from(sign(body, secret), 'utf8');
  const given = Buffer.from(signature, 'utf8');
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export type CrmResult = { ok: true } | { ok: false; error: string; skipped?: boolean };

/**
 * Sends one lead. Never throws: the caller is in a request that has already
 * succeeded from the visitor's point of view, so every failure here is a
 * logged outbox state rather than an error the visitor sees.
 */
export async function pushToCrm(lead: CrmLead): Promise<CrmResult> {
  const config = readCrmConfig();
  if (!config) return { ok: false, error: 'CRM not configured', skipped: true };

  const body = JSON.stringify(lead);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs);

  try {
    const response = await fetch(config.url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-taskive-signature': sign(body, config.secret),
        'x-taskive-reference': lead.reference,
      },
      body,
      signal: controller.signal,
    });
    if (!response.ok) {
      return { ok: false, error: `CRM responded ${response.status}` };
    }
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, error: message };
  } finally {
    clearTimeout(timer);
  }
}
