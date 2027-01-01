export interface ArticleHeroProps {
  category: string;
  heading: string;
  /** ISO date. Rendered for people, kept machine-readable in datetime. */
  published: string;
  readingMinutes?: number;
  standfirst?: string;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * TASK-016, article variant. One narrow column at the reading measure, no
 * call to action and no visual. An article hero that behaves like a landing
 * page hero gets in the way of the thing the reader came for.
 */
export default function ArticleHero({
  category, heading, published, readingMinutes, standfirst,
}: ArticleHeroProps) {
  return (
    <header className="hero hero-article">
      <div className="wrap wrap-narrow">
        <p className="eyebrow"><span className="dot" aria-hidden="true" />{category}</p>
        <h1 className="hero-title hero-title-sm">{heading}</h1>
        {standfirst && <p className="hero-intro">{standfirst}</p>}
        <p className="hero-article-meta">
          <time dateTime={published}>{formatDate(published)}</time>
          {readingMinutes ? <span> · {readingMinutes} min read</span> : null}
        </p>
      </div>
    </header>
  );
}
