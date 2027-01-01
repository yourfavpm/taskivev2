import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageLayout from "@/app/components/PageLayout";
import type { Crumb } from "@/app/components/Breadcrumb";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How We Work",
  description: "See how Taskive moves from business context and technical decisions through delivery, handover and ongoing ownership.",
  alternates: { canonical: "/how-we-work" },
  openGraph: { url: `${site.url}/how-we-work`, title: `How We Work — ${site.shortName}`, description: "A clear process for building and supporting technology around business needs." },
};

const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "How We Work" }];
const stages = [
  { number: "01", name: "Discovery", purpose: "Understand what needs to be solved.", detail: "We clarify business objectives, users, requirements, the existing technology environment, constraints and desired outcomes.", outputs: ["Requirements and context", "Initial scope and assumptions", "Priorities, dependencies and open questions"] },
  { number: "02", name: "Architecture", purpose: "Determine how the solution should be structured.", detail: "We work through technical direction, system boundaries, integrations, data considerations, delivery priorities and important trade-offs.", outputs: ["Technical direction", "Architecture and integration decisions", "Agreed scope and delivery plan"] },
  { number: "03", name: "Delivery", purpose: "Build and validate the agreed solution.", detail: "Design and engineering work proceeds in reviewable increments, with testing, quality checks, documentation and stakeholder feedback built into delivery.", outputs: ["Working product capabilities", "Progress and review points", "Validation and deployment preparation"] },
  { number: "04", name: "Ownership", purpose: "Plan for what happens after implementation.", detail: "Deployment, knowledge transfer, support, maintenance and continued product development are defined around the engagement agreement.", outputs: ["Handover and documentation", "Agreed support responsibilities", "A path for continued improvement"] },
];

export default function HowWeWorkPage() {
  return (
    <PageLayout breadcrumb={crumbs} cta={{
      eyebrow: "The next step", heading: "Let’s discuss how to approach your next project.",
      description: "Share the business context and what needs to change. We can work through a useful next step together.",
      primary: { label: "Start an Engagement", href: "/start-an-engagement" },
      secondary: { label: "Explore Services", href: "/services" }, background: "panel",
    }}>
      <main className="how-work-page">
        <section className="how-work-hero">
          <div className="wrap how-work-hero-grid">
            <div className="how-work-hero-copy">
              <p className="eyebrow"><span className="dot" aria-hidden="true" />How we work</p>
              <h1>From business challenge to dependable technology.</h1>
              <p>A structured approach to understanding problems, making technical decisions, delivering software and supporting what comes next.</p>
            </div>
            <div className="how-work-hero-visual">
              <Image src="/images/website-assets/daniil-komov-7lzjMwexxnU-unsplash.jpg" alt="Software engineers reviewing a working product" fill priority sizes="(max-width: 800px) 100vw, 48vw" />
              <span className="how-work-visual-rule" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="how-work-process" id="delivery-process">
          <div className="wrap">
            <div className="section-head"><p className="eyebrow">Four stages, shared understanding</p><h2>A clear path from the first question to ongoing ownership.</h2><p>The stages help organise the work. Their depth and sequence are shaped around the problem, delivery scope and engagement.</p></div>
            <ol className="how-work-stage-list">
              {stages.map((stage) => <li className="how-work-stage" key={stage.number}>
                <div className="how-work-stage-marker"><span>{stage.number}</span></div>
                <div className="how-work-stage-copy"><p className="how-work-stage-purpose">{stage.purpose}</p><h3>{stage.name}</h3><p>{stage.detail}</p><ul>{stage.outputs.map((output) => <li key={output}>{output}</li>)}</ul></div>
              </li>)}
            </ol>
          </div>
        </section>

        <section className="how-work-collaboration">
          <div className="wrap how-work-collaboration-grid">
            <div className="section-head"><p className="eyebrow">How we collaborate</p><h2>Make decisions and progress visible.</h2><p>Good delivery depends on clear working agreements and shared context throughout the engagement.</p></div>
            <div className="how-work-principles">
              {[
                ["Communication", "Agree useful channels, points of contact and progress updates around the people involved."],
                ["Reviews and approvals", "Set review points and decision ownership so requirements, designs and delivered work can be discussed clearly."],
                ["Documentation", "Record important requirements, technical decisions and handover details so context is available to the teams who need it."],
                ["Risks and issues", "Raise material constraints and issues with context, impact and a clear route to resolution."],
              ].map(([title, body], index) => <article className="how-work-principle" key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="how-work-engagements">
          <div className="wrap">
            <div className="section-head"><p className="eyebrow">Engagement flexibility</p><h2>One delivery mindset, shaped to the work.</h2></div>
            <div className="how-work-engagement-grid">
              <article><span className="how-work-engagement-index">01 / Defined scope</span><h3>Project engagement</h3><p>A project starts with an agreed problem, scope and delivery objectives. The plan includes the necessary decisions, implementation, validation and handover for that work.</p><ul><li>Defined outcomes and responsibilities</li><li>Scope and milestones agreed together</li><li>Handover and any support agreed for the project</li></ul></article>
              <article><span className="how-work-engagement-index">02 / Continuing roadmap</span><h3>Engineering partnership</h3><p>An ongoing partnership supports continued product work. Priorities are revisited as the roadmap, product context and delivery needs evolve.</p><ul><li>Shared product and roadmap context</li><li>Priorities reviewed as needs change</li><li>Responsibilities and collaboration agreed together</li></ul></article>
            </div>
          </div>
        </section>

        <section className="how-work-quality"><div className="wrap how-work-quality-inner"><div><p className="eyebrow">Quality and accountability</p><h2>Build with the next stage in mind.</h2></div><p>Requirements validation, testing, maintainable code, security considerations, documentation and deployment readiness are considered in the context of the work. Ownership after launch is defined by the engagement agreement.</p><Link href="/services">Explore Taskive services <span aria-hidden="true">↗</span></Link></div></section>
      </main>
    </PageLayout>
  );
}
