import { caseStudies } from '@/lib/case-studies';
import { industries } from '@/lib/industries';
import { insightArticles } from '@/lib/insights';
import { aiAutomationSpec, customEngineeringSpec, enterpriseIntegrationsSpec, fractionalCtoSpec, platformModernizationSpec, productStrategySpec } from '@/app/components/services/serviceSpecs';
import { site } from '@/lib/site';
import { companyNav, legalNav, primaryCta, primaryNav, serviceGroups, socialLinks } from '@/lib/navigation';

export function seedContent() {
  const records: Array<{ collection: string; slug: string; title: string; summary: string; status: 'published'; draft_data: unknown; published_data: unknown; draft_seo: unknown; published_seo: unknown }> = [];
  for (const row of industries) records.push({ collection: 'industry', slug: row.slug, title: row.name, summary: row.intro, status: 'published', draft_data: row, published_data: row, draft_seo: { title: row.name, description: row.intro }, published_seo: { title: row.name, description: row.intro } });
  for (const row of caseStudies) records.push({ collection: 'case_study', slug: row.slug, title: row.title, summary: row.subtitle, status: 'published', draft_data: row, published_data: row, draft_seo: { title: row.title, description: row.subtitle }, published_seo: { title: row.title, description: row.subtitle } });
  for (const row of insightArticles) records.push({ collection: 'insight', slug: row.slug, title: row.title, summary: row.excerpt, status: 'published', draft_data: row, published_data: row, draft_seo: { title: row.title, description: row.excerpt }, published_seo: { title: row.title, description: row.excerpt } });
  const specs = [productStrategySpec, customEngineeringSpec, platformModernizationSpec, aiAutomationSpec, enterpriseIntegrationsSpec, fractionalCtoSpec];
  for (const row of specs) records.push({ collection: 'service', slug: row.slug, title: row.name, summary: row.intro, status: 'published', draft_data: row, published_data: row, draft_seo: { title: row.name, description: row.intro }, published_seo: { title: row.name, description: row.intro } });
  const global = { name: site.name, shortName: site.shortName, description: site.description, tagline: site.tagline, email: site.email, offices: site.offices, url: site.url, primaryNav, primaryCta, serviceGroups, companyNav, legalNav, socialLinks };
  records.push({ collection: 'global_config', slug: 'site', title: 'Global site configuration', summary: 'Footer, contact, navigation, social links, global CTA and default SEO', status: 'published', draft_data: global, published_data: global, draft_seo: { title: `${site.name} — Software consulting and product engineering`, description: site.description }, published_seo: { title: `${site.name} — Software consulting and product engineering`, description: site.description } });
  return records;
}
