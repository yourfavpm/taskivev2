/**
 * TASK-074. Persistence for every enquiry, and TASK-076's duplicate check.
 *
 * The write happens before any email or CRM call. That ordering is the whole
 * point: once the row exists the enquiry cannot be lost, and everything after
 * it is a retryable side effect.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { createHash, randomInt } from 'node:crypto';
import type { FormEnv } from './env';

export type EnquiryType = 'engagement' | 'product_team' | 'contact';

export interface EnquiryRecord {
  type: EnquiryType;
  fullName: string;
  email: string;
  companyName?: string;
  payload: Record<string, unknown>;
  sourcePath?: string;
}

export interface StoredEnquiry {
  id: string;
  reference: string;
}

/**
 * Database calls are bounded. Without this, an unreachable or slow Supabase
 * leaves the visitor watching a spinner with no way to tell whether their
 * enquiry went anywhere; a bounded failure gives them a message and their
 * answers back. Eight seconds is far longer than a healthy insert and far
 * shorter than a person's patience.
 */
const DB_TIMEOUT_MS = 8000;

const timedFetch: typeof fetch = (input, init) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DB_TIMEOUT_MS);
  return fetch(input, { ...init, signal: controller.signal }).finally(() => clearTimeout(timer));
};

const client = (env: FormEnv): SupabaseClient =>
  createClient(env.supabaseUrl, env.supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: timedFetch },
  });

/**
 * A reference a person can read down a phone line. Date for ordering, then
 * six characters from an unambiguous alphabet: no O/0, no I/1.
 */
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function newReference(now = new Date()): string {
  const day = now.toISOString().slice(0, 10).replace(/-/g, '');
  let tail = '';
  for (let i = 0; i < 6; i += 1) tail += ALPHABET[randomInt(ALPHABET.length)];
  return `ENQ-${day}-${tail}`;
}

/**
 * Identifies a repeat of the same enquiry. Hashed, never the raw values, so
 * the column discloses nothing if the table is ever exported.
 */
export function dedupeHash(type: EnquiryType, email: string, payload: Record<string, unknown>): string {
  const meaningful = JSON.stringify(payload, Object.keys(payload).sort());
  return createHash('sha256').update(`${type}:${email.toLowerCase()}:${meaningful}`).digest('hex');
}

/** TASK-076. True when the same person sent the same thing very recently. */
export async function isDuplicate(
  env: FormEnv,
  hash: string,
  withinMinutes = 10
): Promise<boolean> {
  const since = new Date(Date.now() - withinMinutes * 60_000).toISOString();
  const { data, error } = await client(env)
    .from('enquiries')
    .select('id')
    .eq('dedupe_hash', hash)
    .gte('submitted_at', since)
    .limit(1);

  // A failed lookup must not block a real enquiry. Worst case a duplicate
  // gets through, which is far better than dropping a lead.
  if (error) {
    console.error('[enquiries] duplicate check failed:', error.message);
    return false;
  }
  return (data?.length ?? 0) > 0;
}

export async function storeEnquiry(
  env: FormEnv,
  record: EnquiryRecord,
  hash: string
): Promise<StoredEnquiry> {
  const reference = newReference();
  const { data, error } = await client(env)
    .from('enquiries')
    .insert({
      reference,
      type: record.type,
      full_name: record.fullName,
      email: record.email,
      company_name: record.companyName || null,
      payload: record.payload,
      source_path: record.sourcePath || null,
      dedupe_hash: hash,
    })
    .select('id, reference')
    .single();

  if (error) throw new Error(`enquiry insert failed: ${error.message}`);
  return { id: data.id as string, reference: data.reference as string };
}

export type CrmOutcome = 'sent' | 'failed' | 'skipped';

/**
 * Marks the outbox after a CRM attempt. Never throws into the request path.
 *
 * `skipped` means no CRM is configured, which is not a failure and must not
 * leave the row looking like one: a retry sweep picks up `pending` and
 * `failed`, and skipping both.
 */
export async function recordCrmResult(
  env: FormEnv,
  id: string,
  outcome: CrmOutcome,
  error?: string
): Promise<void> {
  try {
    const sb = client(env);
    const { data } = await sb.from('enquiries').select('crm_attempts').eq('id', id).single();
    const attempted = outcome !== 'skipped';
    const attempts = ((data?.crm_attempts as number) ?? 0) + (attempted ? 1 : 0);
    await sb
      .from('enquiries')
      .update({
        crm_status: outcome,
        crm_attempts: attempts,
        crm_last_error: outcome === 'failed' ? (error ?? 'unknown').slice(0, 500) : null,
        crm_synced_at: outcome === 'sent' ? new Date().toISOString() : null,
      })
      .eq('id', id);
  } catch (err) {
    console.error('[enquiries] could not record CRM result:', err);
  }
}

export interface EnquiryListRow {
  id: string;
  reference: string;
  type: EnquiryType;
  status: string;
  submitted_at: string;
  full_name: string;
  email: string;
  company_name: string | null;
  crm_status: string;
}

/** Administrator retrieval, behind the token check in the route. */
export async function listEnquiries(
  env: FormEnv,
  opts: { type?: EnquiryType; limit?: number; before?: string } = {}
): Promise<EnquiryListRow[]> {
  let query = client(env)
    .from('enquiries')
    .select('id, reference, type, status, submitted_at, full_name, email, company_name, crm_status')
    .order('submitted_at', { ascending: false })
    .limit(Math.min(opts.limit ?? 50, 200));

  if (opts.type) query = query.eq('type', opts.type);
  if (opts.before) query = query.lt('submitted_at', opts.before);

  const { data, error } = await query;
  if (error) throw new Error(`enquiry list failed: ${error.message}`);
  return (data ?? []) as EnquiryListRow[];
}
