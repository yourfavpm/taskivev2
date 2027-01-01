import type { ReactNode } from "react";

export interface IndustryHeroProps {
  eyebrow: string;
  heading: string;
  intro: string;
  /** Operating realities of the sector. Facts only, never invented metrics. */
  facts?: { label: string; value: string }[];
  breadcrumb?: ReactNode;
}

/**
 * TASK-016, industry variant. A single centred column over a strip of sector
 * facts. Distinct from the service hero on purpose: an industry page argues
 * that Taskive understands a context, not that it sells a capability.
 */
export default function IndustryHero({
  eyebrow, heading, intro, facts = [], breadcrumb,
}: IndustryHeroProps) {
  return (
    <section className="hero hero-industry" aria-labelledby="hero-heading">
      <div className="wrap">
        {breadcrumb}
        <div className="hero-copy measure">
          <p className="eyebrow"><span className="dot" aria-hidden="true" />{eyebrow}</p>
          <h1 id="hero-heading" className="hero-title hero-title-sm">{heading}</h1>
          <p className="hero-intro">{intro}</p>
        </div>
        {facts.length > 0 && (
          <dl className="hero-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
