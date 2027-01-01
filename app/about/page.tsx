import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/app/components/PageLayout";
import type { Crumb } from "@/app/components/Breadcrumb";
import { caseStudies } from "@/lib/case-studies";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Taskive",
  description: "Taskive Technologies is a software engineering and technology consulting company focused on useful, dependable digital systems.",
  alternates: { canonical: "/about" },
  openGraph: { url: `${site.url}/about`, title: `About ${site.shortName}`, description: "Meet the thinking behind Taskive’s product engineering and technology consulting work." },
};

const beliefs = [
  ["Technology should serve the business.", "Software should support meaningful objectives and the people doing the work."],
  ["Good engineering requires good decisions.", "Requirements, architecture and delivery choices shape the long-term usefulness of a system."],
  ["Products need continuity.", "The work does not necessarily end when an initial build is complete."],
  ["Partnership requires accountability.", "Clear communication, shared understanding and ownership matter throughout delivery."],
];
const capabilities = [
  ["Build", "Create new digital products and software systems."],
  ["Transform", "Modernise existing platforms, processes and technology environments."],
  ["Scale", "Strengthen software, architecture and engineering capacity as needs grow."],
  ["Operate", "Support ongoing engineering, technical oversight and platform ownership."],
];
const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "About" }];
const selectedWork = ["skeduley", "opsly-hr", "eduplan360"]
  .map((slug) => caseStudies.find((item) => item.slug === slug))
  .filter((item) => item !== undefined);
const workVisuals: Record<string, { src: string; alt: string }> = {
  skeduley: { src: "/images/skeduley-product.png", alt: "Skeduley product experience" },
  "opsly-hr": { src: "/images/opslyhr-product.png", alt: "Opsly HR product experience" },
  eduplan360: { src: "/images/eduplan360-product.png", alt: "EduPlan360 product experience" },
};

export default function AboutPage() {
  return (
    <PageLayout breadcrumb={crumbs} cta={{
      eyebrow: "Work with Taskive", heading: "Looking for a technology partner?",
      description: "Tell us what you are building, improving or operating. We can discuss a practical next step around your needs.",
      primary: { label: "Start an Engagement", href: "/start-an-engagement" },
      secondary: { label: "See Our Work", href: "/work" }, background: "panel",
    }}>
      <main className="about-page">
        <section className="about-hero">
          <div className="wrap about-hero-grid">
            <div className="about-hero-copy"><p className="eyebrow"><span className="dot" aria-hidden="true" />About Taskive</p><h1>We build technology with business purpose.</h1><p>Taskive Technologies is a software engineering and technology consulting company focused on helping organisations design, build, modernise and operate digital systems.</p><Link className="btn btn-primary btn-lg" href="/services">Explore Our Services <span aria-hidden="true">→</span></Link></div>
            <div className="about-hero-visual"><Image src="/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (2).jpeg" alt="A product team collaborating around a shared work table" fill priority sizes="(max-width: 800px) 100vw, 48vw" /></div>
          </div>
        </section>

        <section className="about-introduction"><div className="wrap about-intro-layout"><p className="eyebrow">Why Taskive exists</p><div><h2>Make technology useful to the work a business needs to do.</h2><p>Taskive exists to help businesses make better use of technology by designing, building and supporting software systems that solve meaningful problems. The work starts with the business context, then connects product thinking and engineering decisions to what needs to change.</p><p>Taskive works with organisations that need to create a digital product, improve an existing platform or build continuing engineering capacity around a roadmap.</p><p>Delivery is senior-led: technical judgment stays close to product and engineering decisions. Direct communication keeps context, progress, trade-offs and open questions visible as the work moves forward.</p></div></div></section>

        <section className="about-mission"><div className="wrap about-mission-grid"><article><p className="eyebrow">Our mission</p><h2>Help businesses use technology to solve meaningful problems.</h2><p>Taskive designs, builds and supports software systems around business needs and the people who use them.</p></article><article><p className="eyebrow">Our vision</p><h2>Dependable digital capability that can keep pace with business needs.</h2><p>We work toward technology that remains useful as products, organisations and operating requirements evolve.</p></article></div></section>

        <section className="about-beliefs"><div className="wrap"><div className="section-head"><p className="eyebrow">What we believe</p><h2>Principles for useful, dependable software.</h2></div><div className="about-belief-grid">{beliefs.map(([title, body], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>

        <section className="about-capabilities"><div className="wrap"><div className="section-head"><p className="eyebrow">How we think about engineering</p><h2>Build. Transform. Scale. Operate.</h2><p>Technology needs change over time. Taskive can contribute at different stages of a product or platform’s lifecycle.</p></div><div className="about-capability-grid">{capabilities.map(([name, description], index) => <article key={name}><span>{String(index + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{description}</p></article>)}</div><Link className="about-inline-link" href="/how-we-work">See how we work <span aria-hidden="true">↗</span></Link></div></section>

        <section className="about-services"><div className="wrap about-services-layout"><div className="section-head"><p className="eyebrow">What we do</p><h2>Product direction through engineering and ongoing support.</h2><p>Capabilities can be combined around the business problem, product context and delivery requirements.</p></div><ul>{["Product & Technology Strategy", "Custom Software Engineering", "Platform Modernization", "AI & Intelligent Automation", "Enterprise Integrations", "Fractional CTO & Technical Advisory", "Dedicated Product Development Teams"].map((item) => <li key={item}>{item}</li>)}</ul></div></section>

        <section className="about-work"><div className="wrap"><div className="section-head"><p className="eyebrow">Our work</p><h2>Real products, built around real workflows.</h2><p>Selected products show how product thinking and engineering come together in practice.</p></div><div className="about-work-grid">{selectedWork.map((item) => { const visual = workVisuals[item.slug]; return <Link className="about-work-card" href={`/work/${item.slug}`} key={item.slug}><div className="about-work-image"><Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 680px) 100vw, 33vw" /></div><span>{item.industry}</span><h3>{item.title}</h3><p>{item.subtitle}</p><b>Explore project <span aria-hidden="true">↗</span></b></Link>; })}</div><Link className="about-inline-link" href="/work">View all work <span aria-hidden="true">↗</span></Link></div></section>

        <section className="about-contact" id="contact"><div className="wrap"><div className="section-head"><p className="eyebrow">Locations and contact</p><h2>Work with Taskive across locations.</h2><p>Taskive works with Nigerian and international clients. Contact details below are the business information currently published for its operating locations.</p></div><div className="about-contact-grid">{site.offices.map((office) => <article key={office.city}><span className="about-contact-country">{office.country}</span><h3>{office.city}</h3><address>{office.street}<br />{office.region}, {office.country}</address><a href={`tel:${office.phone}`}>{office.phoneDisplay}</a><a href={`mailto:${site.email}`}>{site.email}</a></article>)}</div></div></section>
      </main>
    </PageLayout>
  );
}
