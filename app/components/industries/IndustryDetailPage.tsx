import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/app/components/PageLayout";
import type { Crumb } from "@/app/components/Breadcrumb";
import { services } from "@/lib/service-relationships";
import { getCaseStudy } from "@/lib/case-studies";
import type { IndustryPageData } from "@/lib/industries";

const workImages: Record<string, { src: string; alt: string }> = {
  skeduley: { src: "/images/skeduley-product.png", alt: "Screenshot of the Skeduley product website" },
  "opsly-hr": { src: "/images/opslyhr-product.png", alt: "Screenshot of the Opsly HR product website" },
  eduplan360: { src: "/images/eduplan360-product.png", alt: "Screenshot of the EduPlan360 product website" },
};

export default function IndustryDetailPage({ industry }: { industry: IndustryPageData }) {
  const relatedServices = industry.services
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));
  const relatedWork = industry.work
    .map((slug) => getCaseStudy(slug))
    .filter((caseStudy): caseStudy is NonNullable<typeof caseStudy> => Boolean(caseStudy));
  const crumbs: Crumb[] = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
    { label: industry.shortName },
  ];

  return (
    <PageLayout
      breadcrumb={crumbs}
      cta={{
        eyebrow: industry.shortName,
        heading: "Let's discuss the technology challenges in your industry.",
        description: "Share the business context and the change you need to make. Taskive can help define a practical next step.",
        primary: { label: "Start an Engagement", href: "/start-an-engagement" },
        secondary: { label: "Explore Our Work", href: "/work" },
        background: "panel",
      }}
    >
      <main className="industry-detail-page">
        <section className="industry-detail-hero">
          <div className="wrap industry-detail-hero-grid">
            <div className="industry-detail-copy reveal"><p className="eyebrow"><span className="dot" aria-hidden="true" />{industry.eyebrow}</p><h1>{industry.headline}</h1><p>{industry.intro}</p><Link href="/start-an-engagement" className="btn btn-primary btn-lg">Discuss Your Requirements <span aria-hidden="true">→</span></Link></div>
            <div className="industry-detail-visual reveal"><Image src={industry.image} alt={industry.imageAlt} fill priority sizes="(max-width: 800px) 100vw, 50vw" /></div>
          </div>
        </section>

        <section className="industry-detail-challenges"><div className="wrap"><div className="section-head reveal"><p className="eyebrow">Business context</p><h2>Technology requirements start with the work people need to do.</h2><p>These are common considerations in {industry.shortName.toLowerCase()}; each organisation has its own users, processes and constraints.</p></div><div className="industry-detail-grid">{industry.challenges.map((item, index) => <article className="industry-detail-card reveal" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section>

        <section className="industry-detail-solutions"><div className="wrap industry-detail-solutions-layout"><div className="section-head reveal"><p className="eyebrow">Relevant technical solutions</p><h2>Shape the software around the industry workflow.</h2><p>Taskive can help define and deliver capabilities that respond to the requirements in scope.</p></div><div className="industry-solution-list">{industry.solutions.map((item, index) => <article className="industry-solution reveal" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div></section>

        <section className="industry-detail-requirements"><div className="wrap industry-requirements-layout"><div><p className="eyebrow">Technology considerations</p><h2>Requirements to work through together.</h2></div><ul>{industry.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}</ul></div></section>

        {relatedServices.length > 0 && <section className="industry-detail-services"><div className="wrap"><div className="section-head reveal"><p className="eyebrow">Related services</p><h2>Capabilities that may fit the work.</h2><p>These are possible service connections, not claims that each has been delivered in every industry.</p></div><div className="industry-service-links">{relatedServices.map((service) => <Link href={service.href} key={service.slug}><span>{service.name}</span><b aria-hidden="true">↗</b></Link>)}</div></div></section>}

        {relatedWork.length > 0 && <section className="industry-detail-work"><div className="wrap"><div className="section-head reveal"><p className="eyebrow">Related work</p><h2>Products with a relevant connection.</h2><p>Each example is linked where its documented product context supports the connection.</p></div><div className="industry-work-grid">{relatedWork.map((caseStudy) => { const visual = workImages[caseStudy.slug]; return <Link className="industry-work-card reveal" href={`/work/${caseStudy.slug}`} key={caseStudy.slug}><div className="industry-work-image">{visual && <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />}</div><div className="industry-work-meta"><span>{caseStudy.industry}</span><span>{caseStudy.status}</span></div><h3>{caseStudy.title}</h3><p>{caseStudy.subtitle}</p><b>Explore project <span aria-hidden="true">↗</span></b></Link>; })}</div></div></section>}

        <section className="industry-detail-faq"><div className="wrap services-faq-layout"><div className="section-head reveal"><p className="eyebrow">Common questions</p><h2>Start with the situation you have.</h2></div><div className="services-faq-list reveal">{industry.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></div></section>
      </main>
    </PageLayout>
  );
}
