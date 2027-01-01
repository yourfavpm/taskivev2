import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/app/components/PageLayout";
import type { Crumb } from "@/app/components/Breadcrumb";
import InsightsBrowser from "./InsightsBrowser";
import { articleReadingMinutes, insightArticles } from "@/lib/insights";
import { site } from "@/lib/site";
import { cmsData, getCmsRecords } from "@/lib/admin/content";
import type { InsightArticle } from "@/lib/insights";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical perspectives on software engineering, product strategy, platform modernization, automation and technology leadership.",
  alternates: { canonical: "/insights" },
  openGraph: { url: `${site.url}/insights`, title: `Insights — ${site.shortName}`, description: "Practical thinking on technology decisions, products and engineering delivery." },
};

const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "Insights" }];
export default async function InsightsPage() {
  const managed = await getCmsRecords<InsightArticle>("insight");
  const bySlug = new Map(managed.map((row) => [row.slug,row]));
  const current = insightArticles.flatMap((fallback) => {
    const row = bySlug.get(fallback.slug);
    const article = row ? cmsData(row,fallback) : fallback;
    return article ? [article] : [];
  });
  for (const row of managed.filter((item) => !insightArticles.some((article) => article.slug === item.slug))) {
    const article = cmsData(row,undefined);
    if (article) current.push(article);
  }
  const featured = current.find((article) => article.featured) ?? current[0];
  return <PageLayout breadcrumb={crumbs} cta={{
    eyebrow: "Put an idea into practice", heading: "Working through a technology decision?",
    description: "We can help connect your business context to a practical product and engineering approach.",
    primary: { label: "Start an Engagement", href: "/start-an-engagement" },
    secondary: { label: "Explore Services", href: "/services" }, background: "panel",
  }}>
    <main className="insights-page">
      <section className="insights-hero"><div className="wrap insights-hero-grid">
        <div><p className="eyebrow"><span className="dot" aria-hidden="true" />Insights</p><h1>Perspectives on building better technology.</h1><p>Practical thinking on software engineering, product strategy, architecture, AI, integrations and digital transformation.</p><Link className="insight-hero-link" href="#articles">Browse insights <span aria-hidden="true">↓</span></Link></div>
        <Link className="insights-hero-image" href={featured?`/insights/${featured.slug}`:'/insights#articles'} aria-label={featured?`Read ${featured.title}`:'Browse insights'}><Image src="/images/website-assets/vectorelements-IpkpFXQpqCI-unsplash.svg" alt="Abstract technology illustration" fill priority sizes="(max-width: 800px) 100vw, 48vw" /></Link>
      </div></section>
      <InsightsBrowser articles={current} />
      <section className="insights-invitation"><div className="wrap"><p className="eyebrow">Keep exploring</p><h2>Good technology starts with a useful question.</h2><p>Explore the services behind these perspectives or share a challenge with Taskive.</p><div><Link className="btn btn-primary" href="/services">Explore Services <span aria-hidden="true">→</span></Link><Link className="insight-text-link" href="/about">About Taskive <span aria-hidden="true">↗</span></Link></div></div></section>
      {featured&&<p className="sr-only">Featured article reading time: {articleReadingMinutes(featured)} minutes.</p>}
    </main>
  </PageLayout>;
}
