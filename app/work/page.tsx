import type { Metadata } from "next";
import PageLayout from "@/app/components/PageLayout";
import FeaturedWorkSection from "@/app/components/home/FeaturedWorkSection";
import type { Crumb } from "@/app/components/Breadcrumb";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Explore Taskive products and platforms across SaaS, HR technology, education, digital commerce and product development.",
  alternates: { canonical: "/work" },
  openGraph: {
    url: `${site.url}/work`,
    title: `Our Work — ${site.shortName}`,
    description: "Products and platforms built around real operating needs.",
  },
};

const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "Work" }];

export default function WorkPage() {
  return (
    <PageLayout
      breadcrumb={crumbs}
      cta={{
        eyebrow: "Start a conversation",
        heading: "Have a challenge that needs the right engineering partner?",
        description: "Tell us what you are building and what needs to change. We will help identify the next practical step.",
        primary: { label: "Start an Engagement", href: "/start-an-engagement" },
        secondary: { label: "Explore Services", href: "/services" },
        background: "panel",
      }}
    >
      <main className="work-overview-page">
        <section className="work-overview-hero"><div className="wrap"><p className="eyebrow"><span className="dot" aria-hidden="true" />Selected work</p><h1>Software built to solve real business problems.</h1><p>Explore products and platforms across different industries, from SaaS and operations to education and digital commerce.</p><div className="work-category-row" aria-label="Project categories"><span>SaaS &amp; Technology</span><span>HR &amp; People Operations</span><span>Education &amp; EdTech</span><span>Fintech &amp; Payments</span><span>Marketplaces &amp; Commerce</span><span>Consumer Products</span><span>In Development</span></div></div></section>
        <FeaturedWorkSection />
      </main>
    </PageLayout>
  );
}
