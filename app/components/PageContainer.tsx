import type { ElementType, ReactNode } from "react";

type Width = "default" | "text" | "full";

export interface PageContainerProps {
  children: ReactNode;
  /** `default` is the 1280 grid. `text` is the 760 reading measure. */
  width?: Width;
  /** Render as something other than a div, e.g. `section` or `header`. */
  as?: ElementType;
  className?: string;
  id?: string;
}

const widthClass: Record<Width, string> = {
  default: "wrap",
  text: "wrap wrap-narrow",
  full: "wrap-full",
};

/**
 * TASK-012. The single horizontal container. Padding steps with the viewport
 * (24 mobile, 32 tablet, 64 desktop) and the maximum width comes from
 * --t-container-max, so no page sets its own gutters.
 */
export default function PageContainer({
  children,
  width = "default",
  as: Tag = "div",
  className = "",
  id,
}: PageContainerProps) {
  return (
    <Tag id={id} className={`${widthClass[width]}${className ? ` ${className}` : ""}`}>
      {children}
    </Tag>
  );
}
