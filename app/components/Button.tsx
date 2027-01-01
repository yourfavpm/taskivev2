import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary";
type Size = "sm" | "md" | "lg";

interface Common {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Fills the width of its container. Used inside forms and the mobile menu. */
  block?: boolean;
  className?: string;
}

type AsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common | "type"> & {
    href?: undefined;
    type?: "button" | "submit" | "reset";
    /** Shows a spinner, sets aria-busy, and stops further presses. */
    loading?: boolean;
  };

type AsLink = Common & {
  href: string;
  loading?: undefined;
  disabled?: undefined;
  /** Set when the link is the current page, so the style and AT agree. */
  current?: boolean;
};

export type ButtonProps = AsButton | AsLink;

const classes = (v: Variant, s: Size, block?: boolean, extra = "") =>
  ["btn", `btn-${v === "primary" ? "primary" : v === "secondary" ? "ghost" : "text"}`,
   s !== "md" ? `btn-${s}` : "", block ? "btn-block" : "", extra]
    .filter(Boolean)
    .join(" ");

/**
 * TASK-014. One button, three weights, rendered as a button or a link
 * depending on whether it does something or goes somewhere. That distinction
 * is not cosmetic: a link must be reachable by middle click and must appear in
 * the tab order as a link, and a control that submits a form must be a button.
 *
 * Focus, hover and disabled states live in public/style.css so that the same
 * classes work in the parts of the site still written as plain markup.
 */
export default function Button(props: ButtonProps) {
  const { children, variant = "primary", size = "md", block, className = "" } = props;

  if (props.href !== undefined) {
    const { href, current } = props;
    return (
      <Link
        href={href}
        className={classes(variant, size, block, className)}
        aria-current={current ? "page" : undefined}
      >
        {children}
      </Link>
    );
  }

  const { loading = false, disabled = false, type = "button", ...rest } = props;
  return (
    <button
      {...rest}
      type={type}
      className={classes(variant, size, block, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span className="btn-spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
