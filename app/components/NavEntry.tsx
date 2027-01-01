import Link from "next/link";
import type { NavItem } from "@/lib/navigation";

export interface NavEntryProps {
  item: NavItem;
  /** Extra classes for the link or the pending span alike. */
  className?: string;
  active?: boolean;
  onNavigate?: () => void;
  children?: React.ReactNode;
}

/**
 * One navigation entry, in whichever of its two states applies.
 *
 * Live: an ordinary link.
 *
 * Not built yet: plain text with a "Soon" marker. Deliberately not an anchor,
 * not focusable and not clickable, because CONVENTIONS rule 7 says a control
 * that looks interactive must work. A screen reader reads the label followed
 * by "coming soon", so the state is not carried by dimming alone.
 */
export default function NavEntry({ item, className = "", active, onNavigate, children }: NavEntryProps) {
  if (item.live) {
    return (
      <Link
        href={item.href}
        className={className || undefined}
        data-section={item.section ? "true" : undefined}
        aria-current={active ? "page" : undefined}
        onClick={onNavigate}
      >
        {children ?? item.label}
      </Link>
    );
  }

  return (
    <span className={`nav-pending${className ? ` ${className}` : ""}`}>
      {children ?? item.label}
      <span className="nav-soon" aria-hidden="true">Soon</span>
      <span className="sr-only"> (coming soon)</span>
    </span>
  );
}
