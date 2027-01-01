import type { ReactNode } from "react";
import Link from "next/link";

export interface IndustryCardProps {
  name: string;
  description: string;
  href?: string;
  icon?: ReactNode;
}

/**
 * TASK-017, industry variant. A panel in a hairline grid. Links only when
 * there is a page to link to, so the set can render before the industry
 * detail pages exist without producing dead controls.
 */
export default function IndustryCard({ name, description, href, icon }: IndustryCardProps) {
  const inner = (
    <>
      {icon && <span className="icon">{icon}</span>}
      <h3 className="card-industry-name">{name}</h3>
      <p className="card-industry-desc">{description}</p>
    </>
  );
  return href ? (
    <Link href={href} className="card-industry card-industry-link">{inner}</Link>
  ) : (
    <div className="card-industry">{inner}</div>
  );
}
