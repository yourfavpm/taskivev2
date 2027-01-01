import type { ReactNode } from "react";
import Button from "../Button";

export interface HomeHeroProps {
  eyebrow?: string;
  heading: string;
  /** The paragraph under the heading. Keep it to two or three lines. */
  intro: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** One short line under the buttons, e.g. "From product strategy to production systems." */
  note?: string;
  /** The technical composition. Reserves its space before it paints. */
  visual?: ReactNode;
}

/**
 * TASK-016, homepage variant. UIUX PAGE 1 section 1: two columns on desktop,
 * copy first on mobile with the visual beneath, so the primary action is not
 * pushed below the fold.
 *
 * The visual sits in a slot with a reserved aspect ratio, so it does not
 * shift the copy when its image or diagram finishes loading.
 */
export default function HomeHero({
  eyebrow, heading, intro, primary, secondary, note, visual,
}: HomeHeroProps) {
  return (
    <section id="hero" className="hero hero-home" aria-labelledby="hero-heading">
      <div className="wrap hero-home-grid">
        <div className="hero-copy">
          {eyebrow && <p className="eyebrow"><span className="dot" aria-hidden="true" />{eyebrow}</p>}
          <h1 id="hero-heading" className="hero-title">{heading}</h1>
          <p className="hero-intro">{intro}</p>
          <div className="hero-actions">
            <Button href={primary.href} variant="primary" size="lg">{primary.label}</Button>
            {secondary && (
              <Button href={secondary.href} variant="secondary" size="lg">{secondary.label}</Button>
            )}
          </div>
          {note && <p className="hero-note">{note}</p>}
        </div>
        {visual && <div className="hero-visual-slot">{visual}</div>}
      </div>
    </section>
  );
}
