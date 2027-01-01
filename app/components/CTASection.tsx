import Button from "./Button";

export interface CTASectionProps {
  heading: string;
  description?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /**
   * `plain` sits on the page ground. `panel` lifts onto a surface. `cut`
   * is the panel with the brand's 45 degree corner, and the brand allows
   * one cut per composition, so a page using it here should not use it again.
   */
  background?: "plain" | "panel" | "cut";
  eyebrow?: string;
}

/**
 * TASK-018. The closing prompt of a page. One or two actions, three
 * background weights, and a heading that is an h2 because it closes a page
 * rather than opening one.
 */
export default function CTASection({
  heading, description, primary, secondary, background = "plain", eyebrow,
}: CTASectionProps) {
  const cls = background === "plain" ? "cta-section" : `cta-section cta-section-${background}`;
  return (
    <section className={cls}>
      <div className="wrap">
        <div className="cta-inner">
          <div className="cta-copy">
            {eyebrow && <p className="eyebrow"><span className="dot" aria-hidden="true" />{eyebrow}</p>}
            <h2 className="cta-heading">{heading}</h2>
            {description && <p className="cta-desc measure">{description}</p>}
          </div>
          <div className="cta-actions">
            <Button href={primary.href} variant="primary" size="lg">{primary.label}</Button>
            {secondary && (
              <Button href={secondary.href} variant="secondary" size="lg">{secondary.label}</Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
