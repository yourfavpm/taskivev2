import type { ReactNode } from "react";

type Level = "h1" | "h2" | "h3";
type Align = "start" | "center" | "row";

export interface SectionHeaderProps {
  heading: string;
  /**
   * The heading level is chosen by where the section sits in the document
   * outline, never by how large it should look. Size comes from the class.
   * TASK-002 recorded the opposite habit as a defect.
   */
  as?: Level;
  eyebrow?: string;
  description?: string;
  /** Sits beside the heading when align is `row`, below it otherwise. */
  action?: ReactNode;
  align?: Align;
}

/**
 * TASK-013. Eyebrow, heading, description and an optional action.
 */
export default function SectionHeader({
  heading,
  as: Tag = "h2",
  eyebrow,
  description,
  action,
  align = "start",
}: SectionHeaderProps) {
  return (
    <div className={`section-head${align === "row" ? " row" : ""}${align === "center" ? " section-head-center" : ""}`}>
      <div className="section-head-copy">
        {eyebrow && (
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <Tag>{heading}</Tag>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="section-head-action">{action}</div>}
    </div>
  );
}
