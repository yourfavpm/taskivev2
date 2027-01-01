import Link from "next/link";

export interface CaseStudyCardProps {
  name: string;
  summary: string;
  tags: string[];
  href?: string;
  /** Shown as a small labelled state, never colour alone. */
  status?: { label: string; tone: "live" | "early" | "building" };
  /** Confidential work renders dimmed and without a destination. */
  confidential?: boolean;
}

const toneClass = { live: "is-live", early: "is-early", building: "is-building" } as const;

/**
 * TASK-017, case study variant. A wide editorial row: name and tags, summary,
 * then the action. Built to survive a one-line summary and a four-line one.
 */
export default function CaseStudyCard({
  name, summary, tags, href, status, confidential = false,
}: CaseStudyCardProps) {
  return (
    <div className={`card-case${confidential ? " is-confidential" : ""}`}>
      <div className="card-case-head">
        <h3 className="card-case-name">{name}</h3>
        <p className="card-case-tags">{tags.join(" · ")}</p>
        {status && (
          <p className={`card-case-status ${toneClass[status.tone]}`}>
            <span className="dot" aria-hidden="true" />
            {status.label}
          </p>
        )}
      </div>
      <p className="card-case-summary">{summary}</p>
      {href && (
        <Link href={href} className="card-case-cta">
          <span>View case study</span>
          <span className="card-case-arrow" aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
