import type { ReactNode } from "react";
import Breadcrumb, { type Crumb } from "./Breadcrumb";
import CTASection, { type CTASectionProps } from "./CTASection";

export interface PageLayoutProps {
  children: ReactNode;
  /** The page hero. Rendered above the content, full width. */
  hero?: ReactNode;
  /** Shown inside the hero area when the hero takes one, otherwise above it. */
  breadcrumb?: Crumb[];
  /** The closing prompt. Omit on pages that should not sell. */
  cta?: CTASectionProps;
  /**
   * `article` narrows the body to the reading measure. `default` gives the
   * full grid. Nothing else: two layouts cover every page the spec describes.
   */
  variant?: "default" | "article";
}

/**
 * TASK-026. The shared page shape.
 *
 * Header, footer and the global effects live in the root layout, so they are
 * mounted once and never remount between routes; that is what keeps the
 * header from flickering on navigation. This component covers what sits
 * between them: hero, body, closing CTA, with the same vertical rhythm on
 * every page so spacing does not get re-invented per route.
 */
export default function PageLayout({
  children, hero, breadcrumb, cta, variant = "default",
}: PageLayoutProps) {
  return (
    <>
      {breadcrumb && !hero && (
        <div className="wrap"><Breadcrumb items={breadcrumb} /></div>
      )}
      {hero}
      <div className={variant === "article" ? "page-body page-body-article" : "page-body"}>
        {children}
      </div>
      {cta && <CTASection {...cta} />}
    </>
  );
}
