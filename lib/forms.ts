/**
 * Shared input handling for the two public lead forms.
 *
 * Everything that reaches a database row or an email body goes through here:
 * trimmed, length-capped, and HTML-escaped at the point of interpolation.
 */

/** Escapes a value for safe interpolation into an HTML email body. */
export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  choice: 80,
  description: 4000,
} as const;

export class ValidationError extends Error {}

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Required free-text field. Throws when empty or over the cap. */
export function requiredText(value: unknown, label: string, max: number): string {
  const text = asString(value);
  if (!text) throw new ValidationError(`${label} is required.`);
  if (text.length > max) throw new ValidationError(`${label} must be ${max} characters or fewer.`);
  return text;
}

export function optionalText(value: unknown, label: string, max: number): string {
  const text = asString(value);
  if (text.length > max) throw new ValidationError(`${label} must be ${max} characters or fewer.`);
  return text;
}

// Deliberately permissive. Resend does the authoritative check; this only
// catches obvious nonsense before we spend a send on it.
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function requiredEmail(value: unknown, label = 'Work email'): string {
  const email = asString(value).toLowerCase();
  if (!email) throw new ValidationError(`${label} is required.`);
  if (email.length > LIMITS.email || !EMAIL.test(email)) {
    throw new ValidationError(`${label} does not look like a valid address.`);
  }
  return email;
}

/** Caps a string array and drops anything empty or oversized. */
export function stringList(value: unknown, max = 20, itemMax = LIMITS.choice): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map(asString)
    .filter((item) => item.length > 0 && item.length <= itemMax)
    .slice(0, max);
}

/**
 * Hidden field that real people never fill in. A non-empty value means a bot,
 * and the caller should return a success-shaped response without doing work.
 */
export const HONEYPOT_FIELD = 'companyWebsite';

export function isBot(body: Record<string, unknown>): boolean {
  return asString(body[HONEYPOT_FIELD]).length > 0;
}

export function submittedAt(): string {
  return (
    new Date().toLocaleString('en-GB', {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: 'UTC',
    }) + ' UTC'
  );
}
