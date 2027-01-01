import Link from "next/link";

export interface InsightCardProps {
  title: string;
  category: string;
  published: string;
  href: string;
  excerpt?: string;
  readingMinutes?: number;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/**
 * TASK-017, insight variant. Editorial split: category and date above a
 * title that is the link, with the excerpt optional so a list of headlines
 * and a list of summaries both look deliberate.
 */
export default function InsightCard({
  title, category, published, href, excerpt, readingMinutes,
}: InsightCardProps) {
  return (
    <article className="card-insight">
      <p className="card-insight-meta">
        <span className="card-insight-cat">{category}</span>
        <time dateTime={published}>{formatDate(published)}</time>
        {readingMinutes ? <span>{readingMinutes} min</span> : null}
      </p>
      <h3 className="card-insight-title">
        <Link href={href}>{title}</Link>
      </h3>
      {excerpt && <p className="card-insight-excerpt">{excerpt}</p>}
    </article>
  );
}
