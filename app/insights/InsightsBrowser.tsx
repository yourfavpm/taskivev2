'use client';

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { articleReadingMinutes, insightArticles, insightCategories } from "@/lib/insights";
import type { InsightArticle } from "@/lib/insights";

const formatDate = (value: string) => new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));

function ArticleMeta({ article }: { article: InsightArticle }) {
  return <div className="insight-card-meta"><span>{article.category}</span><time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time><span>{articleReadingMinutes(article)} min read</span><span>By {article.author}</span></div>;
}

export default function InsightsBrowser({ articles = insightArticles }: { articles?: InsightArticle[] }) {
  const [category, setCategory] = useState<string>("All topics");
  const categories = [...new Set([...insightCategories, ...articles.map((article) => article.category)])];
  const filtered = useMemo(() => category === "All topics" ? articles : articles.filter((article) => article.category === category), [category, articles]);
  const featured = filtered.find((article) => article.featured);
  const listed = filtered.filter((article) => article.slug !== featured?.slug);

  return <>
    <section className="insights-featured-section">
      <div className="wrap">
        <div className="section-head"><p className="eyebrow">Featured insight</p><h2>Ideas for the decisions behind better technology.</h2></div>
        {featured ? <article className="insight-featured-card">
          <Link className="insight-featured-image" href={`/insights/${featured.slug}`} aria-label={`Read ${featured.title}`}><Image src={featured.featuredImage} alt={featured.imageAlt} fill sizes="(max-width: 800px) 100vw, 55vw" /></Link>
          <div className="insight-featured-copy"><ArticleMeta article={featured} /><h3><Link href={`/insights/${featured.slug}`}>{featured.title}</Link></h3><p>{featured.excerpt}</p><Link className="insight-read-link" href={`/insights/${featured.slug}`}>Read the article <span aria-hidden="true">↗</span></Link></div>
        </article> : <div className="insights-empty"><span>Nothing featured in this topic yet.</span><button type="button" onClick={() => setCategory("All topics")}>View all insights</button></div>}
      </div>
    </section>

    <section className="insights-library" id="articles">
      <div className="wrap">
        <div className="section-head"><p className="eyebrow">Explore the library</p><h2>Perspectives for the work ahead.</h2><p>Browse practical thinking on product direction, engineering and the systems businesses depend on.</p></div>
        <div className="insights-filter" role="group" aria-label="Filter articles by topic">
          {["All topics", ...categories].map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <p className="insights-result-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "article" : "articles"}{category === "All topics" ? "" : ` in ${category}`}</p>
        {listed.length > 0 ? <div className="insights-card-grid">{listed.map((article) => <article className="insight-card" key={article.slug}>
          <Link className="insight-card-image" href={`/insights/${article.slug}`} aria-label={`Read ${article.title}`}><Image src={article.featuredImage} alt={article.imageAlt} fill sizes="(max-width: 680px) 100vw, (max-width: 1050px) 50vw, 33vw" /></Link>
          <div className="insight-card-copy"><ArticleMeta article={article} /><h3><Link href={`/insights/${article.slug}`}>{article.title}</Link></h3><p>{article.excerpt}</p><Link className="insight-read-link" href={`/insights/${article.slug}`}>Read article <span aria-hidden="true">↗</span></Link></div>
        </article>)}</div> : <div className="insights-empty"><span>There are no articles in this topic yet.</span><button type="button" onClick={() => setCategory("All topics")}>Browse all topics</button></div>}
      </div>
    </section>
  </>;
}
