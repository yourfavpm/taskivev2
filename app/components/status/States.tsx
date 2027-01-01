import type { ReactNode } from "react";
import Button from "../Button";

/**
 * TASK-021. Loading, error, success and empty, plus the announcer they all
 * rely on. Every one of these is a change a sighted user sees instantly and
 * a screen reader user learns about only if we say so, which is what the
 * live regions below are for.
 */

export interface SpinnerProps {
  /** Describes what is loading. Read out when the spinner appears. */
  label?: string;
  size?: "sm" | "md";
}

export function Spinner({ label = "Loading", size = "md" }: SpinnerProps) {
  return (
    <span className={`spinner spinner-${size}`} role="status">
      <span className="spinner-ring" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export interface StateProps {
  title: string;
  description?: string;
  action?: { label: string; href?: string; onClick?: () => void };
  children?: ReactNode;
}

/**
 * An error the user can act on. role="alert" so it interrupts: an error that
 * is announced politely gets missed, which is the whole problem with a failed
 * submission.
 */
export function ErrorState({ title, description, action, children }: StateProps) {
  return (
    <div className="state state-error" role="alert">
      <p className="state-title">{title}</p>
      {description && <p className="state-desc">{description}</p>}
      {children}
      {action && (
        action.href
          ? <Button href={action.href} variant="secondary" size="sm">{action.label}</Button>
          : <Button onClick={action.onClick} variant="secondary" size="sm">{action.label}</Button>
      )}
    </div>
  );
}

/** Success. Announced politely, because the user already knows they acted. */
export function SuccessState({ title, description, action, children }: StateProps) {
  return (
    <div className="state state-success" role="status">
      <p className="state-title">{title}</p>
      {description && <p className="state-desc">{description}</p>}
      {children}
      {action && action.href && (
        <Button href={action.href} variant="secondary" size="sm">{action.label}</Button>
      )}
    </div>
  );
}

/** Nothing here yet, and what to do about it. Not an error, so no alert. */
export function EmptyState({ title, description, action }: StateProps) {
  return (
    <div className="state state-empty">
      <p className="state-title">{title}</p>
      {description && <p className="state-desc">{description}</p>}
      {action && action.href && (
        <Button href={action.href} variant="secondary" size="sm">{action.label}</Button>
      )}
    </div>
  );
}

export interface StatusAnnouncerProps {
  /** Changing this string is what gets announced. Empty says nothing. */
  message: string;
  /** `assertive` interrupts. Reserve it for failures. */
  urgency?: "polite" | "assertive";
}

/**
 * A visually hidden live region. Mount it once near a form and write to it
 * when state changes, for the cases where the visible change is somewhere the
 * focus is not.
 */
export function StatusAnnouncer({ message, urgency = "polite" }: StatusAnnouncerProps) {
  return (
    <div className="sr-only" role="status" aria-live={urgency} aria-atomic="true">
      {message}
    </div>
  );
}
