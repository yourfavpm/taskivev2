import type { ReactNode } from "react";
import Button from "../Button";

export interface ServiceHeroProps {
  eyebrow: string;
  heading: string;
  intro: string;
  /** Three to six capability lines. They are the proof, so keep them concrete. */
  capabilities?: string[];
  cta?: { label: string; href: string };
  breadcrumb?: ReactNode;
}

/**
 * TASK-016, service variant. Copy on the left, a capability rail on the right
 * rather than a picture. A service page has to answer "what exactly do you
 * do" in the first screen, and a list does that better than an image.
 */
export default function ServiceHero({
  eyebrow, heading, intro, capabilities = [], cta, breadcrumb,
}: ServiceHeroProps) {
  return (
    <section className="hero hero-service" aria-labelledby="hero-heading">
      <div className="wrap">
        {breadcrumb}
        <div className="hero-service-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" aria-hidden="true" />{eyebrow}</p>
            <h1 id="hero-heading" className="hero-title hero-title-sm">{heading}</h1>
            <p className="hero-intro measure">{intro}</p>
            {cta && (
              <div className="hero-actions">
                <Button href={cta.href} variant="primary" size="lg">{cta.label}</Button>
              </div>
            )}
          </div>
          {capabilities.length > 0 && (
            <div className="hero-rail">
              <p className="hero-rail-label">What this covers</p>
              <ul className="hero-rail-list">
                {capabilities.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
