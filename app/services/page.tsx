import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTASection from "@/app/components/CTASection";
import PageLayout from "@/app/components/PageLayout";
import { site } from "@/lib/site";
import { cmsData, getCmsRecords } from '@/lib/admin/content';
import type { ServiceDetailSpec } from '@/app/components/services/ServiceDetailPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Software Engineering & Technology Services",
  description: "Product strategy, custom software engineering, platform modernization, AI and automation, enterprise integrations and technical advisory.",
  alternates: { canonical: "/services" },
  openGraph: {
    url: `${site.url}/services`,
    title: `Software Engineering & Technology Services â€” ${site.shortName}`,
    description: "Explore Taskive's product strategy, software engineering, modernization, automation, integration and technical advisory services.",
  },
};

const serviceNav = [
  { label: "Strategy", href: "#strategy" },
  { label: "Software engineering", href: "#engineering" },
  { label: "Modernization", href: "#modernization" },
  { label: "AI & automation", href: "#ai-automation" },
  { label: "Integrations", href: "#integrations" },
  { label: "Technical advisory", href: "#advisory" },
  { label: "Product teams", href: "/dedicated-product-teams" },
];

const problems = [
  { text: "We need to build a new software product.", href: "#engineering", label: "Software engineering" },
  { text: "Our platform is becoming difficult to maintain.", href: "#modernization", label: "Platform modernization" },
  { text: "Our systems do not communicate properly.", href: "#integrations", label: "Enterprise integrations" },
  { text: "Too much work depends on manual processes.", href: "#ai-automation", label: "AI & automation" },
  { text: "We need stronger technical direction.", href: "#advisory", label: "Technical advisory" },
  { text: "We need a consistent team for our roadmap.", href: "/dedicated-product-teams", label: "Engineering partnership" },
  { text: "We need to assess a product idea or investment.", href: "#strategy", label: "Product strategy" },
];

const catalogue = [
  {
    id: "strategy", index: "01", name: "Product & Technology Strategy", short: "Get a clearer direction before committing to a build.",
    summary: "Clarify business objectives, user needs and technical constraints, then shape options and priorities around the decision ahead.",
    capabilities: ["Product discovery", "Technical due diligence", "Architecture assessment", "Technology roadmapping"],
    examples: "A product opportunity, a major technology investment or an existing platform that needs an independent assessment.",
    deliverables: ["Discovery findings", "Technical assessment", "Prioritised roadmap"],
    image: "/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (2).jpeg", alt: "Team reviewing work together",
    href: "/services/product-technology-strategy", cta: "Explore strategy",
  },
  {
    id: "engineering", index: "02", name: "Custom Software Engineering", short: "Build software around your users and business requirements.",
    summary: "Design and engineer web applications, products and internal systems for the workflows and operating environment they need to support.",
    capabilities: ["Application architecture", "Frontend and backend engineering", "APIs and data modelling", "Testing and deployment preparation"],
    examples: "A customer-facing product, an internal operations system, a SaaS platform or a portal with role-based workflows.",
    deliverables: ["Working software", "Architecture and technical decisions", "Agreed handover material"],
    image: "/images/website-assets/daniil-komov-7lzjMwexxnU-unsplash.jpg", alt: "Laptop showing software code",
    href: "/services/custom-software-engineering", cta: "Explore software engineering",
  },
  {
    id: "modernization", index: "03", name: "Platform Modernization", short: "Improve what exists with a proportionate, staged plan.",
    summary: "Assess architecture, code, dependencies and operational constraints to identify improvements that fit the platformâ€™s actual needs.",
    capabilities: ["Technical assessment", "Codebase improvement", "Architecture redesign", "Migration and performance planning"],
    examples: "A platform that is difficult to change, a migration under consideration or a system with growing maintenance complexity.",
    deliverables: ["Current-state assessment", "Modernization roadmap", "Agreed platform improvements"],
    image: "/images/website-assets/jakub-zerdzicki-zXA0jx1vrVk-unsplash.jpg", alt: "Software dashboards on a laptop",
    href: "/services/platform-modernization", cta: "Explore modernization",
  },
  {
    id: "ai-automation", index: "04", name: "AI & Intelligent Automation", short: "Apply automation where it addresses a real workflow problem.",
    summary: "Assess practical opportunities to automate repetitive work or introduce AI into products and operations, with suitable validation and human oversight.",
    capabilities: ["Workflow analysis", "Automation engineering", "AI integration", "Testing and evaluation"],
    examples: "Document processing, internal reporting, information retrieval or a defined workflow that involves repeated manual steps.",
    deliverables: ["Workflow assessment", "Solution design", "Tested automation or AI capability"],
    image: "/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (3).jpeg", alt: "Close view of software code on a screen",
    href: "/services/ai-automation", cta: "Explore AI & automation",
  },
  {
    id: "integrations", index: "05", name: "Enterprise Integrations", short: "Connect applications and move information through dependable workflows.",
    summary: "Plan and build integrations between relevant applications, payment services, business systems and data environments.",
    capabilities: ["API integrations", "Payment and CRM connections", "Data pipelines", "Integration architecture"],
    examples: "Synchronising customer records, connecting transaction events or reducing manual transfer between business applications.",
    deliverables: ["Integration design", "Connected workflow", "Validation and documentation"],
    image: "/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.05 PM (2).jpeg", alt: "Application code displayed on a laptop",
    href: "/services/enterprise-integrations", cta: "Explore integrations",
  },
  {
    id: "advisory", index: "06", name: "Fractional CTO / Technical Advisory", short: "Bring experienced technical perspective to important decisions.",
    summary: "Get guidance on product and technology direction, architecture, engineering priorities and technical risk based on agreed needs.",
    capabilities: ["Technology strategy", "Architecture oversight", "Engineering direction", "Technical due diligence"],
    examples: "A leadership team evaluating a technical investment, a product team needing direction or an organisation reviewing delivery risk.",
    deliverables: ["Technical recommendations", "Architecture review", "Prioritised decision support"],
    image: "/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (1).jpeg", alt: "A laptop calendar interface",
    href: "/services/fractional-cto", cta: "Explore technical advisory",
  },
];

const work = [
  { name: "Skeduley", type: "Scheduling Â· Payments Â· Vertical SaaS", text: "A service-business platform for bookings, payments, scheduling and customer relationships.", href: "/work/skeduley", image: "/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.03 PM.jpeg", alt: "Tablet displaying a project board" },
  { name: "Opsly HR", type: "HR technology Â· Talent operations", text: "An HR technology and talent operations platform for growing businesses.", href: "/work/opsly-hr", image: "/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (2).jpeg", alt: "Team collaborating around a table" },
  { name: "EduPlan360", type: "Education Â· Student portal", text: "A study-abroad platform for destination discovery and the student journey.", href: "/work/eduplan360", image: "/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (1).jpeg", alt: "Laptop displaying a calendar interface" },
];

export default async function ServicesPage() {
  const managed=await getCmsRecords<ServiceDetailSpec>('service');
  const bySlug=new Map(managed.map((row)=>[row.slug,row]));
  const currentCatalogue=catalogue.flatMap((item)=>{
    const slug=item.href.split('/').pop()??'';const row=bySlug.get(slug);if(!row)return [item];
    const data=cmsData(row,undefined);if(!data)return [];
    return [{...item,name:data.name,short:data.headline,summary:data.intro,capabilities:data.capabilities.map((x)=>x.title),examples:data.problems.join(' '),deliverables:data.deliverables,image:data.image,alt:data.imageAlt}];
  });
  return (
    <PageLayout
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
      cta={{
        eyebrow: "Find the right next step",
        heading: "Not sure which technical approach fits your challenge?",
        description: "You do not need to diagnose the technical problem before getting in touch. Share the business context and we can help identify an appropriate next step.",
        primary: { label: "Tell Us What You Need to Solve", href: "/start-an-engagement" },
        secondary: { label: "Build Your Product Team", href: "/build-a-product-team" },
        background: "cut",
      }}
    >
      <main className="services-overview">
        <section className="services-hero">
          <div className="wrap services-hero-grid">
            <div className="services-hero-copy reveal">
              <p className="eyebrow"><span className="dot" aria-hidden="true" />Our services</p>
              <h1>Engineering the systems your business depends on.</h1>
              <p>From product strategy and custom software to platform modernization, integrations and technical leadership, Taskive helps businesses address complex technology problems with practical engineering.</p>
              <div className="services-hero-actions">
                <Link href="/start-an-engagement" className="btn btn-primary btn-lg">Discuss Your Requirements <span aria-hidden="true">â†’</span></Link>
                <Link href="#service-catalogue" className="btn btn-ghost btn-lg">Explore Services <span aria-hidden="true">â†“</span></Link>
              </div>
            </div>
            <figure className="services-hero-visual reveal">
              <Image src="/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (3).jpeg" alt="Software code on a monitor" fill priority sizes="(max-width: 800px) 100vw, 48vw" />
              <div className="services-hero-stack" aria-hidden="true"><span>Product direction</span><span>Software engineering</span><span>Connected systems</span></div>

            </figure>
          </div>
        </section>

        <nav className="service-anchor-nav" aria-label="Services on this page">
          <div className="wrap service-anchor-scroll">{serviceNav.map((item) => <a href={item.href} key={item.label}>{item.label}<span aria-hidden="true">â†˜</span></a>)}</div>
        </nav>

        <section className="services-problems">
          <div className="wrap">
            <div className="section-head reveal"><p className="eyebrow">Start with the business problem</p><h2>Find the challenge that sounds familiar.</h2><p>Choose a starting point. The right engagement may involve more than one service, based on the requirements and agreed scope.</p></div>
            <div className="services-problem-grid">
              {problems.map((item, index) => <Link href={item.href} className="services-problem reveal" key={item.text}><span>{String(index + 1).padStart(2, "0")}</span><p>{item.text}</p><strong>{item.label}<span aria-hidden="true">â†—</span></strong></Link>)}
            </div>
          </div>
        </section>

        <section className="services-catalogue" id="service-catalogue">
          <div className="wrap">
            <div className="section-head reveal"><p className="eyebrow">Six connected capabilities</p><h2>Services for the decisions and systems behind the work.</h2><p>Each capability addresses a distinct need. Some engagements combine them when the problem calls for it.</p></div>
            <div className="services-catalogue-list">
              {currentCatalogue.map((service, index) => <article className={`service-catalogue-item reveal${index % 2 ? " is-reversed" : ""}`} id={service.id} key={service.id}>
                <figure className="service-catalogue-visual"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 800px) 100vw, 46vw" /></figure>
                <div className="service-catalogue-copy">
                  <span className="service-catalogue-index">{service.index} / SERVICE</span>
                  <p className="service-catalogue-short">{service.short}</p>
                  <h3>{service.name}</h3>
                  <p className="service-catalogue-summary">{service.summary}</p>
                  <div className="service-catalogue-details"><div><h4>Relevant capabilities</h4><ul>{service.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul></div><div><h4>Examples</h4><p>{service.examples}</p><h4 className="service-catalogue-output-heading">Possible outputs</h4><ul>{service.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}</ul></div></div>
                  <Link href={service.href} className="service-catalogue-link">{service.cta}<span aria-hidden="true">â†—</span></Link>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="services-engagement-models">
          <div className="wrap">
            <div className="section-head reveal"><p className="eyebrow">Ways to work together</p><h2>One defined challenge or an ongoing roadmap.</h2></div>
            <div className="services-model-grid">
              <article className="services-model reveal"><span>01 / PROJECT DELIVERY</span><h3>Project-based delivery</h3><p>For a defined product, platform requirement or technical challenge. The work can include discovery, architecture, engineering, testing and release planning as agreed.</p><Link href="/start-an-engagement">Discuss a project <span aria-hidden="true">â†—</span></Link></article>
              <article className="services-model reveal"><span>02 / ENGINEERING PARTNERSHIP</span><h3>Long-term product development</h3><p>For businesses that need consistent product and engineering capacity working within an ongoing roadmap, with responsibilities and collaboration agreed together.</p><Link href="/dedicated-product-teams">Explore a dedicated team <span aria-hidden="true">â†—</span></Link></article>
            </div>
          </div>
        </section>

        <section className="services-connected">
          <div className="wrap">
            <div className="section-head reveal"><p className="eyebrow">How services work together</p><h2>Connected problems can need connected capabilities.</h2><p>These examples show possible combinations. They are not fixed packages; the right scope depends on the business need.</p></div>
            <div className="services-scenarios">
              <article className="services-scenario reveal"><span className="services-scenario-label">Example / New SaaS product</span><p>Product discovery</p><span aria-hidden="true">â†’</span><p>Software engineering</p><span aria-hidden="true">â†’</span><p>Payment integration</p><span aria-hidden="true">â†’</span><p>Ongoing product development</p></article>
              <article className="services-scenario reveal"><span className="services-scenario-label">Example / Existing enterprise platform</span><p>Technical assessment</p><span aria-hidden="true">â†’</span><p>Architecture redesign</p><span aria-hidden="true">â†’</span><p>Integration work</p><span aria-hidden="true">â†’</span><p>Technical oversight</p></article>
            </div>
          </div>
        </section>

        <section className="services-work">
          <div className="wrap">
            <div className="section-head row reveal"><div className="section-head-copy"><p className="eyebrow">Selected work</p><h2>Explore products and platforms in context.</h2><p>Open a public case study for the product description and project stage.</p></div><Link href="/work" className="btn btn-ghost">All case studies <span aria-hidden="true">â†—</span></Link></div>
            <div className="services-work-grid">
              {work.map((item) => <article className="services-work-card reveal" key={item.name}><Link href={item.href} className="services-work-image" aria-label={`View ${item.name} case study`}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 33vw" /></Link><div className="services-work-copy"><span>{item.type}</span><h3>{item.name}</h3><p>{item.text}</p><Link href={item.href}>View case study <b aria-hidden="true">â†—</b></Link></div></article>)}
            </div>
          </div>
        </section>

        <section className="services-industries">
          <div className="wrap services-industries-row">
            <div><p className="eyebrow">Industry context</p><h2>Work shaped by the environment it has to serve.</h2></div>
            <div className="services-industry-links"><Link href="/#industries">SaaS &amp; Technology</Link><Link href="/#industries">HR &amp; People Operations</Link><Link href="/#industries">Education &amp; EdTech</Link><Link href="/#industries">Fintech &amp; Payments</Link><Link href="/#industries">Marketplaces &amp; Commerce</Link><Link href="/#industries">Nonprofits &amp; Impact</Link></div>
          </div>
        </section>

        <section className="services-delivery">
          <div className="wrap">
            <div className="section-head row reveal"><div className="section-head-copy"><p className="eyebrow">A connected delivery process</p><h2>Discovery through ownership.</h2><p>The activities and responsibilities are agreed around each engagement.</p></div><Link href="/#process" className="btn btn-ghost">How We Work <span aria-hidden="true">â†—</span></Link></div>
            <ol className="services-delivery-flow"><li><span>01</span><strong>Discovery</strong></li><li><span>02</span><strong>Architecture</strong></li><li><span>03</span><strong>Delivery</strong></li><li><span>04</span><strong>Ownership</strong></li></ol>
          </div>
        </section>

        <section className="services-team-intro">
          <div className="wrap services-team-grid">
            <div className="services-team-copy reveal"><p className="eyebrow">Dedicated product teams</p><h2>Extend your product and engineering capability.</h2><p>For an ongoing roadmap, explore a dedicated engineering partnership with responsibilities and capabilities assessed against your product requirements.</p><ul><li>Agreed product priorities</li><li>Defined communication routines</li><li>Shared delivery visibility</li><li>Work within your tools and repositories where agreed</li><li>Scope and team composition confirmed together</li></ul><Link className="btn btn-primary" href="/dedicated-product-teams">Explore the partnership <span aria-hidden="true">â†—</span></Link></div>
            <figure className="services-team-visual reveal"><Image src="/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (2).jpeg" alt="Colleagues working together" fill sizes="(max-width: 800px) 100vw, 48vw" /></figure>
          </div>
        </section>

        <section className="services-faq">
          <div className="wrap services-faq-layout"><div className="section-head reveal"><p className="eyebrow">A few common questions</p><h2>Start with the question you have.</h2></div><div className="services-faq-list reveal">
            <details><summary>Do I need to know which service I need?</summary><p>No. Share the business situation and what needs to change. The first conversation can help clarify the right technical direction.</p></details>
            <details><summary>Can an engagement combine multiple services?</summary><p>Yes, where the work requires it. The scope and sequence are agreed around the specific problem, rather than treating every capability as a fixed package.</p></details>
            <details><summary>Can Taskive work with an existing team?</summary><p>Yes. Collaboration, tools, responsibilities and delivery visibility are agreed to fit the engagement and the clientâ€™s existing working environment.</p></details>
          </div></div>
        </section>
      </main>
    </PageLayout>
  );
}

