import Link from "next/link";
import type { ReactNode } from "react";

export interface ServiceCardProps {
  index: string;
  name: string;
  description: string;
  href: string;
  icon?: ReactNode;
}

/**
 * TASK-017, service variant. A horizontal row, not a tile. UIUX section 5.2
 * warns against one square card used everywhere; a service list reads faster
 * as rows because the eye runs down the names.
 */
export default function ServiceCard({ index, name, description, href, icon }: ServiceCardProps) {
  return (
    <Link href={href} className="card-service">
      <span className="card-service-index" aria-hidden="true">{index}</span>
      {icon && <span className="icon">{icon}</span>}
      <span className="card-service-body">
        <span className="card-service-name">{name}</span>
        <span className="card-service-desc">{description}</span>
      </span>
      <span className="card-service-arrow" aria-hidden="true">→</span>
    </Link>
  );
}
