import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageLayout from "@/app/components/PageLayout";
import type { Crumb } from "@/app/components/Breadcrumb";
import { articleReadingMinutes, getInsight, insightArticles } from "@/lib/insights";
import { contentMetadata, safeJsonLd, type CmsSeo } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import ShareArticleButton from "./ShareArticleButton";
import { cmsData, getCmsRecord } from "@/lib/admin/content";
import type { InsightArticle } from "@/lib/insights";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return insightArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const row = await getCmsRecord<InsightArticle>("insight", slug);
  const article = cmsData(row, getInsight(slug) as InsightArticle | undefined);
  if (!article) return { title: "Insight not found", robots: { index: false, follow: false } };
  return {
    ...contentMetadata({ path: "/insights/" + article.slug, title: article.title, description: article.excerpt, seo: (row?.status === "draft" ? row.draft_seo : row?.published_seo) as CmsSeo | null, type: "article", image: article.featuredImage, imageAlt: article.imageAlt, authors: [article.author], publishedTime: article.publishedAt, modifiedTime: article.updatedAt, tags: [article.category] }),
    authors: [{ name: article.author, url: "https://taskive.tech/about" }],
  };
}
function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

function ArticleBody({ article }: { article: NonNullable<ReturnType<typeof getInsight>> }) {
  return <div className="insight-article-body">{article.body.map((block, index) => {
    if (block.type === "paragraph") return <p key={index}>{block.text}</p>;
    if (block.type === "heading") return <h2 key={index}>{block.text}</h2>;
    if (block.type === "list") return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    if (block.type === "quote") return <blockquote key={index}><p>{block.text}</p></blockquote>;
    if (block.type === "code") return <pre key={index} aria-label={`${block.language} example`}><code>{block.code}</code></pre>;
    if (block.type === "table") return <div className="insight-table-scroll" key={index}><table><thead><tr>{block.headers.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead><tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>;
    return <aside className="insight-callout" key={index}><strong>{block.title}</strong><p>{block.text}</p></aside>;
  })}</div>;
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await getCmsRecord<InsightArticle>("insight", slug);
  const article = cmsData(row, getInsight(slug) as InsightArticle | undefined);
  if (!article) notFound();
  const related = insightArticles.filter((item) => item.slug !== article.slug && item.category === article.category).concat(insightArticles.filter((item) => item.slug !== article.slug && item.category !== article.category)).slice(0, 2);
  const minutes = articleReadingMinutes(article);
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }];

  return <PageLayout breadcrumb={crumbs} cta={{
    eyebrow: article.service.label, heading: "Need help applying this to your business?",
    description: "Talk through the problem, the systems involved and the right technical next step.",
    primary: { label: "Start an Engagement", href: "/start-an-engagement" },
    secondary: { label: `Explore ${article.service.label}`, href: article.service.href }, background: "panel",
  }}>
    <main className="insight-detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.excerpt,
        image: absoluteUrl(article.featuredImage),
        datePublished: article.publishedAt,
        ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
        author: { "@type": "Organization", name: site.name, url: site.url },
        publisher: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: site.name },
        mainEntityOfPage: absoluteUrl("/insights/" + article.slug),
      }) }} />
      <header className="insight-article-header"><div className="wrap-narrow"><Link className="insight-back-link" href="/insights">â† All insights</Link><p className="eyebrow">{article.category}</p><h1>{article.title}</h1><p className="insight-article-excerpt">{article.excerpt}</p><div className="insight-article-byline"><span>By <Link href="/about">{article.author}</Link></span><span><time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>{article.updatedAt && <> Â· Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time></>}</span><span>{minutes} min read</span><ShareArticleButton title={article.title} /></div></div></header>
      <figure className="insight-article-figure"><Image src={article.featuredImage} alt={article.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 1100px" /></figure>
      <article className="insight-article-content"><ArticleBody article={article} /><div className="insight-article-source"><span>Published by Taskive</span><span>Topic: {article.category}</span></div></article>
      <section className="insight-related"><div className="wrap-narrow"><div className="insight-related-heading"><div><p className="eyebrow">Continue reading</p><h2>Related perspectives</h2></div><Link href="/insights">View all insights <span aria-hidden="true">â†—</span></Link></div><div className="insight-related-grid">{related.map((item) => <Link className="insight-related-card" href={`/insights/${item.slug}`} key={item.slug}><span>{item.category}</span><h3>{item.title}</h3><p>{item.excerpt}</p><b>Read article <span aria-hidden="true">â†—</span></b></Link>)}</div></div></section>
    </main>
  </PageLayout>;
}


