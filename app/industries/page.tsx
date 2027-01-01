import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/app/components/PageLayout";
import type { Crumb } from "@/app/components/Breadcrumb";
import { industries } from "@/lib/industries";
import { site } from "@/lib/site";
import { cmsData, getCmsRecords } from "@/lib/admin/content";
import type { IndustryPageData } from "@/lib/industries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Industries",
  description: "Explore how Taskive approaches product and software challenges across SaaS, HR, education, fintech, marketplaces and mission-driven organisations.",
  alternates: { canonical: "/industries" },
  openGraph: {
    url: `${site.url}/industries`,
    title: `Industries — ${site.shortName}`,
    description: "Product engineering shaped around different business realities.",
  },
};

const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "Industries" }];

export default async function IndustriesPage() {
  const managed = await getCmsRecords<IndustryPageData>("industry");
  const bySlug = new Map(managed.map((row) => [row.slug, row]));
  const currentIndustries = industries.flatMap((item) => {
    const row = bySlug.get(item.slug);
    const content = row ? cmsData(row, item) : item;
    return content ? [content] : [];
  });
  return (
    <PageLayout
      breadcrumb={crumbs}
      cta={{
        eyebrow: "Industry context",
        heading: "Let's discuss the technology challenges in your industry.",
        description: "Tell us about the users, workflows and business priorities your software needs to support.",
        primary: { label: "Start an Engagement", href: "/start-an-engagement" },
        secondary: { label: "Explore Our Work", href: "/work" },
        background: "panel",
      }}
    >
      <main className="industries-overview-page">
        <section className="industries-overview-hero"><div className="wrap industries-overview-hero-grid"><div className="reveal"><p className="eyebrow"><span className="dot" aria-hidden="true" />Industry context</p><h1>Engineering solutions for different business realities.</h1><p>Different industries face different operational, customer and technology challenges. Taskive applies product thinking and software engineering to build systems around those needs.</p></div><div className="industries-overview-image reveal"><Image src="/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (2).jpeg" alt="A team collaborating around a table" fill priority sizes="(max-width: 800px) 100vw, 48vw" /></div></div></section>
        <section className="industries-overview-list"><div className="wrap"><div className="section-head reveal"><p className="eyebrow">Industry areas</p><h2>Start with the environment the product has to serve.</h2><p>Explore common needs, possible technical approaches and related work where a verified product connection exists.</p></div><div className="industries-overview-grid">{currentIndustries.map((industry, index) => <Link className="industry-overview-card reveal" href={`/industries/${industry.slug}`} key={industry.slug}><span>{String(index + 1).padStart(2, "0")}</span><div><p>{industry.eyebrow}</p><h3>{industry.shortName}</h3><strong>Explore industry <span aria-hidden="true">↗</span></strong></div></Link>)}</div></div></section>
        <section className="industry-capability-band"><div className="wrap industry-capability-band-inner"><p className="eyebrow">Cross-industry capability</p><h2>Shared engineering disciplines. Different operating realities.</h2><p>Product strategy, software engineering, modernisation, integrations and automation can apply across sectors. The right combination depends on the work and the requirements.</p><div className="industry-capability-flow"><span>Business context</span><b aria-hidden="true">→</b><span>Product and technical direction</span><b aria-hidden="true">→</b><span>Engineering and delivery</span></div></div></section>
      </main>
    </PageLayout>
  );
}
