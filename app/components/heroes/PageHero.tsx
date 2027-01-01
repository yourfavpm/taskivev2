import type { ReactNode } from "react";

export interface PageHeroProps {
  eyebrow?: string;
  heading: string;
  intro?: string;
  breadcrumb?: ReactNode;
}

/**
 * TASK-016, interior page variant. Compact by design: legal pages, contact
 * and anything else that exists to be read rather than to persuade. No CTA,
 * no visual, short vertical padding.
 */
export default function PageHero({ eyebrow, heading, intro, breadcrumb }: PageHeroProps) {
  return (
    <section className="hero hero-page" aria-labelledby="hero-heading">
      <div className="wrap">
        {breadcrumb}
        {eyebrow && <p className="eyebrow"><span className="dot" aria-hidden="true" />{eyebrow}</p>}
        <h1 id="hero-heading" className="hero-title hero-title-xs">{heading}</h1>
        {intro && <p className="hero-intro measure">{intro}</p>}
      </div>
    </section>
  );
}
