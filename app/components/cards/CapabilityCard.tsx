import type { ReactNode } from "react";

export interface CapabilityCardProps {
  title: string;
  description: string;
  /** Two to five supporting lines. Omit rather than pad. */
  points?: string[];
  icon?: ReactNode;
}

/**
 * TASK-017, capability variant. A compact panel with an optional point list.
 * No link: a capability is an explanation, not a destination.
 */
export default function CapabilityCard({ title, description, points = [], icon }: CapabilityCardProps) {
  return (
    <div className="card-capability">
      {icon && <span className="icon">{icon}</span>}
      <h3 className="card-capability-title">{title}</h3>
      <p className="card-capability-desc">{description}</p>
      {points.length > 0 && (
        <ul className="card-capability-points">
          {points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      )}
    </div>
  );
}
