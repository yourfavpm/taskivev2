import type { Metadata } from "next";
import PageLayout from "@/app/components/PageLayout";
import { type Crumb } from "@/app/components/Breadcrumb";
import ProductTeamForm from "@/app/components/forms/ProductTeamForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Build a Product Team",
  description: "Tell Taskive about your product, roadmap and engineering needs. Request a recommendation for a suitable product development partnership.",
  alternates: { canonical: "/build-a-product-team" },
  openGraph: {
    url: `${site.url}/build-a-product-team`,
    title: `Build a Product Team — ${site.shortName}`,
    description: "Share your product context and discuss a dedicated product engineering partnership.",
  },
};

const crumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Dedicated Product Teams", href: "/dedicated-product-teams" },
  { label: "Build a Product Team" },
];

export default function BuildProductTeamPage() {
  return (
    <PageLayout breadcrumb={crumbs}>
      <main className="product-team-enquiry-page">
        <section className="product-team-enquiry-intro">
          <div className="wrap">
            <p className="eyebrow"><span className="dot" aria-hidden="true" />Product engineering partnership</p>
            <h1>Build a dedicated product engineering partnership.</h1>
            <p>Tell us about your product, roadmap and current engineering needs. You can request a recommendation even if you are unsure which capabilities to specify.</p>
          </div>
        </section>
        <div className="wrap">
          <ProductTeamForm />
        </div>
      </main>
    </PageLayout>
  );
}
