import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { caseStudies } from "@/lib/case-studies";
import { insightArticles } from "@/lib/insights";
import { industries } from "@/lib/industries";
import { getCmsRecords } from "@/lib/admin/content";
import type { CmsSeo } from "@/lib/seo";

const publicCmsRow = (row: { slug: string; status: string; updated_at: string; published_seo: Record<string, unknown> | null; published_data: unknown }) => {
  const data = (row.published_data && typeof row.published_data === "object" ? row.published_data : {}) as Record<string, unknown>;
  const seo = (row.published_seo ?? {}) as CmsSeo;
  return row.status === "published" && !seo.noIndex && row.slug !== "kemuko" && data.confidential !== true && data.isConfidential !== true && String(data.visibility ?? "").toLowerCase() !== "confidential";
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/product-technology-strategy", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/custom-software-engineering", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/platform-modernization", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/ai-automation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/enterprise-integrations", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/fractional-cto", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.85, changeFrequency: "monthly" },
    ...industries.map(({ slug }) => ({ path: `/industries/${slug}`, priority: 0.75, changeFrequency: "monthly" as const })),
    { path: "/dedicated-product-teams", priority: 0.85, changeFrequency: "monthly" },
    { path: "/build-a-product-team", priority: 0.7, changeFrequency: "yearly" },
    { path: "/work", priority: 0.9, changeFrequency: "monthly" },
    { path: "/insights", priority: 0.85, changeFrequency: "weekly" },
    { path: "/start-an-engagement", priority: 0.8, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-of-service", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
  ];

  const [managedIndustries, managedInsights, managedCaseStudies] = await Promise.all([
    getCmsRecords("industry"), getCmsRecords("insight"), getCmsRecords("case_study"),
  ]);
  const listed = new Set([
    ...pages.map((page) => page.path),
    ...insightArticles.map((item) => `/insights/${item.slug}`),
  ]);
  const dynamicRows = [
    ...managedIndustries.filter(publicCmsRow).map((row) => ({ path: `/industries/${row.slug}`, updated: row.updated_at, priority: 0.75, changeFrequency: "monthly" as const })),
    ...managedInsights.filter(publicCmsRow).map((row) => ({ path: `/insights/${row.slug}`, updated: row.updated_at, priority: 0.65, changeFrequency: "monthly" as const })),
  ].filter((row) => !listed.has(row.path));

  return [
    ...pages.filter((page) => {
      if (!page.path.startsWith("/industries/")) return true;
      const cms = managedIndustries.find((row) => row.slug === page.path.slice("/industries/".length));
      return !cms || publicCmsRow(cms);
    }).map((page) => ({ url: `${site.url}${page.path}`, lastModified: now, changeFrequency: page.changeFrequency, priority: page.priority })),
    ...dynamicRows.map((row) => ({ url: `${site.url}${row.path}`, lastModified: new Date(row.updated), changeFrequency: row.changeFrequency, priority: row.priority })),
    ...caseStudies.filter((item) => {
      const cms = managedCaseStudies.find((row) => row.slug === item.slug);
      return item.slug === "kongila" || !cms || publicCmsRow(cms);
    }).map((item) => ({ url: `${site.url}/work/${item.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...managedCaseStudies.filter(publicCmsRow).filter((row) => row.slug !== "kemuko" && !caseStudies.some((item) => item.slug === row.slug)).map((row) => ({ url: `${site.url}/work/${row.slug}`, lastModified: new Date(row.updated_at), changeFrequency: "yearly" as const, priority: 0.7 })),
    ...insightArticles.filter((item) => {
      const cms = managedInsights.find((row) => row.slug === item.slug);
      return !cms || publicCmsRow(cms);
    }).map((item) => ({ url: `${site.url}/insights/${item.slug}`, lastModified: item.updatedAt ? new Date(item.updatedAt) : new Date(item.publishedAt), changeFrequency: "monthly" as const, priority: 0.65 })),
  ];
}


