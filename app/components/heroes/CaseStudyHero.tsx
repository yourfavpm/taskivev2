import type { ReactNode } from "react";

export interface CaseStudyHeroProps {
  client: string;
  heading: string;
  intro: string;
  /** Sector, scope, duration, status. Four at most, or the row wraps badly. */
  meta?: { label: string; value: string }[];
  visual?: ReactNode;
  breadcrumb?: ReactNode;
}

/**
 * TASK-016, case study variant. The client name leads, then the outcome, then
 * a meta row a reader can scan before deciding to read the study. The visual
 * sits below the fold of the copy rather than beside it, so a long project
 * title cannot squeeze it.
 */
export default function CaseStudyHero({
  client, heading, intro, meta = [], visual, breadcrumb,
}: CaseStudyHeroProps) {
  return (
    <section className="hero hero-case" aria-labelledby="hero-heading">
      <div className="wrap">
        {breadcrumb}
        <p className="eyebrow"><span className="dot" aria-hidden="true" />{client}</p>
        <h1 id="hero-heading" className="hero-title hero-title-sm measure">{heading}</h1>
        <p className="hero-intro measure">{intro}</p>
        {meta.length > 0 && (
          <dl className="cs-meta-row">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="label">{m.label}</dt>
                <dd className="val">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {visual && <div className="hero-case-visual">{visual}</div>}
      </div>
    </section>
  );
}
