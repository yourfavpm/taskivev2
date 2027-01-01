/**
 * Fixed-window rate limiting for the enquiry endpoints.
 *
 * Two windows, because one number cannot do both jobs.
 *
 *   attempts     generous. Counts every request that reaches the route,
 *                including ones that fail validation. A person filling in a
 *                long form will mistype; locking them out after five tries
 *                would punish exactly the people the form exists for.
 *
 *   submissions  strict. Counted only once a request has passed validation
 *                and is about to be stored and emailed, which is the part
 *                that costs money and attention.
 *
 * This is per-instance memory, so on a serverless platform it limits each
 * warm instance rather than the whole deployment. It stops casual hammering
 * and is honest about not being a global control; for that, move the two
 * functions to Redis and keep the signatures.
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 40;
const MAX_SUBMISSIONS = 5;

export interface LimitResult {
  ok: boolean;
  retryAfterSeconds: number;
}

export function clientKey(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  return (
    forwarded?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    req.headers.get('cf-connecting-ip') ||
    'unknown'
  );
}

function consume(key: string, max: number): LimitResult {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    if (buckets.size > 5000) {
      for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
    }
    return { ok: true, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  if (bucket.count > max) {
    return { ok: false, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfterSeconds: 0 };
}

/** Every request through the route, valid or not. */
export function rateLimitAttempt(key: string): LimitResult {
  return consume(`attempt:${key}`, MAX_ATTEMPTS);
}

/** Only requests that are about to be stored and emailed. */
export function rateLimitSubmission(key: string): LimitResult {
  return consume(`submit:${key}`, MAX_SUBMISSIONS);
}

/** @deprecated Use rateLimitAttempt or rateLimitSubmission. */
export const rateLimit = rateLimitAttempt;
