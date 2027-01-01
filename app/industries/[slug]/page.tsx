import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryDetailPage from "@/app/components/industries/IndustryDetailPage";
import { getIndustry, industries } from "@/lib/industries";
import { site } from "@/lib/site";
import { cmsData, getCmsRecord } from "@/lib/admin/content";
import type { IndustryPageData } from "@/lib/industries";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const row = await getCmsRecord<IndustryPageData>("industry", slug);
  const industry = cmsData(row, getIndustry(slug) as IndustryPageData | undefined);
  if (!industry) return { title: "Industry not found" };
  return {
    title: industry.name,
    description: industry.intro,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      url: `${site.url}/industries/${industry.slug}`,
      title: `${industry.name} — ${site.shortName}`,
      description: industry.intro,
    },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await getCmsRecord<IndustryPageData>("industry", slug);
  const industry = cmsData(row, getIndustry(slug) as IndustryPageData | undefined);
  if (!industry) notFound();
  return <IndustryDetailPage industry={industry} />;
}
