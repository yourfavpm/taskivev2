import Button from "../Button";

export interface CtaCardProps {
  heading: string;
  description?: string;
  action: { label: string; href: string };
  /** `cut` carries the brand's 45 degree corner. One per composition. */
  emphasis?: "plain" | "cut";
}

/**
 * TASK-017, CTA variant. The smallest of the family: a prompt that sits
 * inside a grid beside other cards, as opposed to CTASection which owns a
 * full band of the page.
 */
export default function CtaCard({ heading, description, action, emphasis = "plain" }: CtaCardProps) {
  return (
    <div className={`card-cta${emphasis === "cut" ? " card-cta-cut" : ""}`}>
      <h3 className="card-cta-heading">{heading}</h3>
      {description && <p className="card-cta-desc">{description}</p>}
      <Button href={action.href} variant="primary">{action.label}</Button>
    </div>
  );
}
