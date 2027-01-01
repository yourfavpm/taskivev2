import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/app/components/PageLayout";
import type { Crumb } from "@/app/components/Breadcrumb";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dedicated Product Development Teams",
  description: "Extend your product delivery capacity through an engineering partnership shaped around your roadmap, team and requirements.",
  alternates: { canonical: "/dedicated-product-teams" },
  openGraph: {
    url: `${site.url}/dedicated-product-teams`,
    title: `Dedicated Product Development Teams — ${site.shortName}`,
    description: "A product engineering partnership shaped around your roadmap and delivery needs.",
  },
};

const lifecycle = [
  { title: "Understand", text: "Review your product, roadmap, current team and the capabilities the work may require." },
  { title: "Define", text: "Agree responsibilities, delivery expectations, communication and a suitable working model." },
  { title: "Establish", text: "Set up the agreed access, repositories, tools, documentation and collaboration routines." },
  { title: "Deliver", text: "Work through agreed priorities with clear progress and decisions." },
  { title: "Evolve", text: "Review priorities and capacity as product needs change, within the engagement agreement." },
];

const capabilities = [
  { title: "Product management", text: "Discovery, product planning and roadmap priorities." },
  { title: "Product design", text: "Product and interface design shaped around the intended users and workflows." },
  { title: "Frontend engineering", text: "Build the interfaces people use across your product." },
  { title: "Backend engineering", text: "Develop application logic, APIs and data services." },
  { title: "Full-stack engineering", text: "Contribute across frontend and backend product work." },
  { title: "Mobile engineering", text: "Develop mobile product experiences for agreed platforms." },
  { title: "AI and machine learning engineering", text: "Build appropriate AI and machine learning capabilities around defined use cases." },
  { title: "DevOps and cloud engineering", text: "Support cloud infrastructure, deployment and operational workflows." },
  { title: "QA and testing", text: "Validate product behaviour and delivery against agreed requirements." },
  { title: "Technical leadership", text: "Guide architecture, engineering decisions and technical direction." },
];

const comparison = [
  ["Defined scope or outcome", "Evolving product roadmap"],
  ["Agreed milestones", "Continuous delivery priorities"],
  ["Project-specific arrangement", "Consistent collaboration"],
  ["Defined completion or handover", "Ongoing partnership"],
];

const crumbs: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Dedicated Product Teams" },
];

export default function DedicatedProductTeamsPage() {
  return (
    <PageLayout
      breadcrumb={crumbs}
      cta={{
        eyebrow: "Product engineering partnership",
        heading: "Build with a team that understands where your product is going.",
        description: "Share your product context and delivery goals. Taskive will review the requirements and discuss an appropriate next step.",
        primary: { label: "Discuss an Engineering Partnership", href: "/build-a-product-team" },
        secondary: { label: "Explore Our Services", href: "/services" },
        background: "panel",
      }}
    >
      <main className="dedicated-teams-page">
        <section className="dedicated-teams-hero">
          <div className="wrap dedicated-teams-hero-grid">
            <div className="dedicated-teams-hero-copy reveal">
              <p className="eyebrow"><span className="dot" aria-hidden="true" />Ongoing product development</p>
              <h1>A product engineering team aligned with your roadmap.</h1>
              <p>Extend your product and engineering capacity through a partnership shaped around your organisation, product priorities and delivery needs.</p>
              <div className="dedicated-teams-actions">
                <Link href="/build-a-product-team" className="btn btn-primary btn-lg">Build Your Product Team <span aria-hidden="true">→</span></Link>
                <Link href="#team-process" className="dedicated-teams-text-link">How the partnership works <span aria-hidden="true">↓</span></Link>
              </div>
            </div>
            <div className="dedicated-team-visual reveal" aria-label="Product partnership collaboration model">
              <Image src="/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (2).jpeg" alt="Product team collaborating around a shared roadmap" fill priority sizes="(max-width: 800px) 100vw, 46vw" />
              <div className="dedicated-team-map">
                <div className="dedicated-team-node dedicated-team-client"><span>01</span><strong>Your product direction</strong><small>Goals · users · priorities</small></div>
                <div className="dedicated-team-map-line" aria-hidden="true" />
                <div className="dedicated-team-node dedicated-team-center"><span>02</span><strong>Shared roadmap</strong><small>Agreed scope and delivery</small></div>
                <div className="dedicated-team-map-branches" aria-hidden="true"><i /><i /><i /></div>
                <div className="dedicated-team-node dedicated-team-capability"><span>03</span><strong>Product and engineering</strong><small>Capabilities assessed for the work</small></div>
                <div className="dedicated-team-node dedicated-team-delivery"><span>04</span><strong>Visible collaboration</strong><small>Tools · reviews · communication</small></div>
                <div className="dedicated-team-node dedicated-team-evolve"><span>05</span><strong>Continuous improvement</strong><small>Priorities reviewed together</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="dedicated-teams-problems">
          <div className="wrap">
            <div className="section-head reveal"><p className="eyebrow">When an ongoing partner helps</p><h2>Keep product work moving as priorities evolve.</h2><p>A sustained engineering partnership may be useful when delivery needs continuity and a shared understanding of the product.</p></div>
            <div className="dedicated-problem-grid">
              {["Internal product capacity is limited.", "A roadmap needs more consistent execution.", "Existing teams need additional technical support.", "Product priorities continue beyond one project.", "Leadership needs coordinated delivery visibility.", "The business wants continuity across product work."].map((item, index) => <article className="dedicated-problem reveal" key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></article>)}
            </div>
          </div>
        </section>

        <section className="dedicated-capabilities">
          <div className="wrap dedicated-capabilities-layout">
            <div className="section-head reveal"><p className="eyebrow">Product team capabilities</p><h2>Bring the skills your roadmap needs together.</h2><p>Taskive can provide these capabilities through a coordinated product engineering partnership. The right mix depends on your product, priorities and agreed engagement.</p><Link href="/build-a-product-team" className="text-link">Ask Taskive to recommend a team structure <span aria-hidden="true">↗</span></Link></div>
            <div className="dedicated-capability-list">{capabilities.map((item, index) => <article className="dedicated-capability reveal" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          </div>
        </section>

        <section className="dedicated-collaboration">
          <div className="wrap">
            <div className="section-head reveal"><p className="eyebrow">How collaboration works</p><h2>Work alongside your organisation, with responsibilities agreed.</h2><p>The working model is established around the people, tools and processes already supporting your product.</p></div>
            <div className="dedicated-collab-grid">
              <article className="dedicated-collab-card reveal"><span>YOUR ORGANISATION</span><h3>Product direction stays connected to your goals.</h3><ul><li>Set business priorities and product outcomes</li><li>Agree scope, access and decision ownership</li><li>Share context, feedback and relevant constraints</li></ul></article>
              <div className="dedicated-collab-bridge reveal" aria-hidden="true"><span>Shared roadmap</span><i /><span>Agreed tools and reviews</span></div>
              <article className="dedicated-collab-card is-taskive reveal"><span>TASKIVE PARTNERSHIP</span><h3>Delivery follows the agreed responsibilities.</h3><ul><li>Contribute to agreed product and engineering work</li><li>Make progress and technical decisions visible</li><li>Review priorities together as needs change</li></ul></article>
            </div>
          </div>
        </section>

        <section className="dedicated-lifecycle" id="team-process">
          <div className="wrap">
            <div className="section-head reveal"><p className="eyebrow">Engagement lifecycle</p><h2>A clear path into ongoing collaboration.</h2><p>Activities and sequence are tailored to the product and agreed engagement.</p></div>
            <ol className="dedicated-lifecycle-list">{lifecycle.map((item, index) => <li className="dedicated-lifecycle-item reveal" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
          </div>
        </section>

        <section className="dedicated-vs-project">
          <div className="wrap">
            <div className="section-head reveal"><p className="eyebrow">Choose an engagement shape</p><h2>Project delivery or an ongoing partnership?</h2><p>Both can be useful. The right approach depends on what needs to be delivered and how the product is expected to evolve.</p></div>
            <div className="dedicated-comparison reveal"><div className="dedicated-comparison-head"><strong>Project-based delivery</strong><strong>Ongoing engineering partnership</strong></div>{comparison.map(([project, partnership]) => <div className="dedicated-comparison-row" key={project}><span>{project}</span><span>{partnership}</span></div>)}</div>
          </div>
        </section>

        <section className="dedicated-fit">
          <div className="wrap dedicated-fit-layout"><div><p className="eyebrow">Potential fit</p><h2>For teams building and improving a real product.</h2></div><ul><li>Growing SaaS companies with an active roadmap</li><li>Businesses improving internal platforms</li><li>Product teams that need additional engineering capacity</li><li>Organisations seeking sustained technical collaboration</li></ul></div>
        </section>
      </main>
    </PageLayout>
  );
}
