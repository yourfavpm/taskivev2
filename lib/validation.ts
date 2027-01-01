/**
 * TASK-069. One validation layer, used unchanged on the client and the server.
 *
 * The client runs it to give a field its error the moment the visitor leaves
 * it. The server runs the same schema and is the only one that decides
 * anything, because client validation is a courtesy and not a control.
 *
 * Every failure comes back in one shape, `FieldErrors`, keyed by field name,
 * so the API, the form and the live region all read the same object and no
 * route invents its own error format.
 */

export type FieldErrors = Record<string, string>;

export type Validated<T> =
  | { ok: true; value: T }
  | { ok: false; errors: FieldErrors };

/** A single field's rule. Returns the cleaned value or a message. */
export type Rule<T> = (raw: unknown, label: string) => { value: T } | { error: string };

export type Schema = Record<string, Rule<unknown>>;

export type Infer<S extends Schema> = {
  [K in keyof S]: S[K] extends Rule<infer T> ? T : never;
};

/** Field name to the label a person reads. Keeps messages human. */
export type Labels = Record<string, string>;

const asString = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

export const LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  choice: 80,
  url: 300,
  phone: 40,
  short: 400,
  description: 4000,
} as const;

/* ------------------------------------------------------------------ rules */

export function text(opts: { required?: boolean; max?: number; min?: number } = {}): Rule<string> {
  const { required = true, max = LIMITS.short, min = 0 } = opts;
  return (raw, label) => {
    const v = asString(raw);
    if (!v) return required ? { error: `${label} is required.` } : { value: '' };
    if (min && v.length < min) return { error: `${label} must be at least ${min} characters.` };
    if (v.length > max) return { error: `${label} must be ${max} characters or fewer.` };
    return { value: v };
  };
}

// Deliberately permissive. The authoritative check is whether mail is
// accepted; this only catches obvious nonsense before we spend a send on it.
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function email(opts: { required?: boolean } = {}): Rule<string> {
  const { required = true } = opts;
  return (raw, label) => {
    const v = asString(raw).toLowerCase();
    if (!v) return required ? { error: `${label} is required.` } : { value: '' };
    if (v.length > LIMITS.email || !EMAIL.test(v)) {
      return { error: `${label} does not look like a valid email address.` };
    }
    return { value: v };
  };
}

export function url(opts: { required?: boolean } = {}): Rule<string> {
  const { required = true } = opts;
  return (raw, label) => {
    const v = asString(raw);
    if (!v) return required ? { error: `${label} is required.` } : { value: '' };
    if (v.length > LIMITS.url) return { error: `${label} is too long.` };
    try {
      const parsed = new URL(v.startsWith('http') ? v : `https://${v}`);
      if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('scheme');
      return { value: parsed.toString() };
    } catch {
      return { error: `${label} does not look like a valid web address.` };
    }
  };
}

/** One of a fixed set. Anything else is a tampered or stale form. */
export function choice<T extends string>(
  options: readonly T[],
  opts: { required?: boolean } = {}
): Rule<T | ''> {
  const { required = true } = opts;
  return (raw, label) => {
    const v = asString(raw) as T;
    if (!v) return required ? { error: `${label} is required.` } : { value: '' };
    if (!options.includes(v)) return { error: `Choose one of the listed options for ${label.toLowerCase()}.` };
    return { value: v };
  };
}

/** Several of a fixed set. */
export function multi<T extends string>(
  options: readonly T[],
  opts: { min?: number; max?: number } = {}
): Rule<T[]> {
  const { min = 0, max = options.length } = opts;
  return (raw, label) => {
    const list = Array.isArray(raw) ? raw.map(asString).filter(Boolean) : [];
    const valid = list.filter((v) => (options as readonly string[]).includes(v)) as T[];
    const unique = [...new Set(valid)];
    if (unique.length < min) {
      return { error: min === 1 ? `Select at least one ${label.toLowerCase()}.` : `Select at least ${min} options for ${label.toLowerCase()}.` };
    }
    if (unique.length > max) return { error: `Select no more than ${max} options for ${label.toLowerCase()}.` };
    return { value: unique };
  };
}

export function bool(): Rule<boolean> {
  return (raw) => ({ value: raw === true || raw === 'true' || raw === 'on' });
}

/**
 * A repeatable group, used by the product team form's role entries. Errors
 * from the rows are flattened to `field.0.subfield`, so a form can point at
 * the exact input that is wrong rather than failing the whole list.
 */
export function rows<S extends Schema>(
  schema: S,
  labels: Labels,
  opts: { max?: number; min?: number } = {}
): Rule<Infer<S>[]> {
  const { max = 12, min = 0 } = opts;
  return (raw, label) => {
    const list = Array.isArray(raw) ? raw : [];
    if (list.length < min) return { error: `Add at least ${min} to ${label.toLowerCase()}.` };
    if (list.length > max) return { error: `${label} is limited to ${max} entries.` };
    const out: Infer<S>[] = [];
    const errors: FieldErrors = {};
    list.forEach((item, i) => {
      const result = validate(schema, labels, (item ?? {}) as Record<string, unknown>);
      if (result.ok) out.push(result.value as Infer<S>);
      else for (const [k, v] of Object.entries(result.errors)) errors[`${i}.${k}`] = v;
    });
    if (Object.keys(errors).length > 0) {
      // Surfaced by the caller via validate(), which prefixes the field name.
      return { error: JSON.stringify(errors) };
    }
    return { value: out };
  };
}

/* --------------------------------------------------------------- validate */

export function validate<S extends Schema>(
  schema: S,
  labels: Labels,
  input: Record<string, unknown>
): Validated<Infer<S>> {
  const value: Record<string, unknown> = {};
  const errors: FieldErrors = {};

  for (const [field, rule] of Object.entries(schema)) {
    const label = labels[field] ?? field;
    const result = rule(input[field], label);
    if ('error' in result) {
      // A rows() rule packs its per-row errors into the message as JSON.
      if (result.error.startsWith('{')) {
        try {
          for (const [k, v] of Object.entries(JSON.parse(result.error) as FieldErrors)) {
            errors[`${field}.${k}`] = v;
          }
          continue;
        } catch {
          /* fall through and treat it as a plain message */
        }
      }
      errors[field] = result.error;
    } else {
      value[field] = result.value;
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, value: value as Infer<S> };
}

/** One line summarising a set of field errors, for the live region. */
export function summarise(errors: FieldErrors): string {
  const n = Object.keys(errors).length;
  if (n === 0) return '';
  const first = Object.values(errors)[0];
  return n === 1 ? first : `${n} fields need attention. ${first}`;
}

/** Validates one field, for blur-time feedback on the client. */
export function validateField<S extends Schema>(
  schema: S,
  labels: Labels,
  field: keyof S & string,
  raw: unknown
): string | undefined {
  const rule = schema[field];
  if (!rule) return undefined;
  const result = rule(raw, labels[field] ?? field);
  return 'error' in result ? result.error : undefined;
}
