import Link from "next/link";
import type { ReactNode } from "react";

type Tone = "default" | "accent" | "quiet";

export interface TextLinkProps {
  href: string;
  children: ReactNode;
  tone?: Tone;
  /** Adds a trailing arrow that nudges on hover. */
  arrow?: boolean;
  className?: string;
}

const isExternal = (href: string) => /^https?:\/\//i.test(href);
const isAction = (href: string) => /^(mailto:|tel:)/i.test(href);

/**
 * TASK-015. One link style, with external destinations handled once.
 *
 * Named TextLink rather than Link so that a file importing both this and
 * next/link does not have to alias one of them. Conventions section 2 asks for
 * the spec's vocabulary; this is the one deliberate departure, and it is here
 * because a module called Link that is not next/link is a trap.
 *
 * An external link opens in a new tab with rel="noopener noreferrer" and an
 * accessible note that it does so, because a tab change with no warning is
 * disorienting for a screen reader.
 */
export default function TextLink({
  href,
  children,
  tone = "default",
  arrow = false,
  className = "",
}: TextLinkProps) {
  const cls = `tlink tlink-${tone}${arrow ? " tlink-arrow" : ""}${className ? ` ${className}` : ""}`;

  if (isExternal(href)) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  if (isAction(href)) {
    return (
      <a className={cls} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={cls} href={href}>
      {children}
    </Link>
  );
}
