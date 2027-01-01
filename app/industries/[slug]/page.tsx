import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryDetailPage from "@/app/components/industries/IndustryDetailPage";
import { getIndustry, industries } from "@/lib/industries";
import { contentMetadata, type CmsSeo } from "@/lib/seo";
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
  if (!industry) return { title: "Industry not found", robots: { index: false, follow: false } };
  return contentMetadata({ path: "/industries/" + industry.slug, title: industry.name, description: industry.intro, seo: (row?.status === "draft" ? row.draft_seo : row?.published_seo) as CmsSeo | null, image: industry.image, imageAlt: industry.imageAlt });
}
export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await getCmsRecord<IndustryPageData>("industry", slug);
  const industry = cmsData(row, getIndustry(slug) as IndustryPageData | undefined);
  if (!industry) notFound();
  return <IndustryDetailPage industry={industry} />;
}


