import type { ReactNode } from "react";

export interface FieldProps {
  id: string;
  label: string;
  children: ReactNode;
  /** Shown beside the label. Optional is marked, not required, per UIUX 8. */
  optional?: boolean;
  hint?: string;
  error?: string;
}

/**
 * TASK-020. The wrapper every control shares: a real <label for>, a hint and
 * an error, wired to the control through aria-describedby. Marking what is
 * optional rather than what is required keeps the common path quiet.
 */
export default function Field({ id, label, children, optional, hint, error }: FieldProps) {
  return (
    <div className={`field${error ? " field-error" : ""}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field-optional"> (optional)</span>}
      </label>
      {hint && <p className="field-hint" id={`${id}-hint`}>{hint}</p>}
      {children}
      {error && (
        <p className="field-message" id={`${id}-error`} role="alert">{error}</p>
      )}
    </div>
  );
}

/** Builds the aria-describedby value for a control inside a Field. */
export const describedBy = (id: string, hint?: string, error?: string) =>
  [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
