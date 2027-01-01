import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { caseStudySlugs } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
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
    { path: "/industries/saas-technology", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industries/hr-workforce-technology", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industries/education", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industries/financial-services-fintech", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industries/marketplaces-commerce", priority: 0.75, changeFrequency: "monthly" },
    { path: "/industries/nonprofits-impact", priority: 0.75, changeFrequency: "monthly" },
    { path: "/dedicated-product-teams", priority: 0.85, changeFrequency: "monthly" },
    { path: "/build-a-product-team", priority: 0.7, changeFrequency: "yearly" },
    { path: "/work", priority: 0.9, changeFrequency: "monthly" },
    { path: "/start-an-engagement", priority: 0.8, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-of-service", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...pages.map((page) => ({
      url: `${site.url}${page.path}`,
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...caseStudySlugs.map((slug) => ({
      url: `${site.url}/work/${slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
