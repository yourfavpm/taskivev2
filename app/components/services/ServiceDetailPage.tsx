import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageLayout from "@/app/components/PageLayout";
import type { Crumb } from "@/app/components/Breadcrumb";
import { relatedServicesFor, relatedWorkFor, type ServiceSlug } from "@/lib/service-relationships";
import { getCmsRecord, cmsData } from "@/lib/admin/content";
import type { Metadata } from "next";
import { contentMetadata, safeJsonLd, type CmsSeo } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export interface ServiceDetailSpec {
  slug: ServiceSlug;
  name: string;
  eyebrow: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  problemHeading: string;
  problems: string[];
  capabilityHeading: string;
  capabilities: { title: string; description: string }[];
  processHeading: string;
  processIntro: string;
  process: { title: string; description: string }[];
  useCases?: { title: string; description: string }[];
  useCasesHeading?: string;
  workflow?: { title: string; description: string }[];
  engagementStructure?: string[];
  engagementHeading?: string;
  qualityHeading?: string;
  deliverableHeading: string;
  deliverablesIntro: string;
  deliverables: string[];
  audienceHeading: string;
  audience: string[];
  quality?: { title: string; description: string }[];
  faqs?: { question: string; answer: string }[];
  ctaHeading: string;
  ctaLabel: string;
}

export async function generateServiceMetadata(fallbackSpec: ServiceDetailSpec): Promise<Metadata> {
  const row = await getCmsRecord<ServiceDetailSpec>("service", fallbackSpec.slug);
  const spec = row ? cmsData(row, fallbackSpec) : fallbackSpec;
  if (row?.status === "unpublished") return { title: "Service not found", robots: { index: false, follow: false } };
  const pagePath = "/services/" + fallbackSpec.slug;
  return contentMetadata({ path: pagePath, title: spec?.name ?? fallbackSpec.name, description: spec?.intro ?? fallbackSpec.intro, seo: (row?.status === "draft" ? row.draft_seo : row?.published_seo) as CmsSeo | null, image: spec?.image ?? fallbackSpec.image, imageAlt: spec?.imageAlt ?? fallbackSpec.imageAlt });
}

export default async function ServiceDetailPage({ spec: fallbackSpec }: { spec: ServiceDetailSpec }) {
  const cms = await getCmsRecord<ServiceDetailSpec>("service", fallbackSpec.slug);
  const spec = cms ? cmsData(cms, fallbackSpec) : fallbackSpec;
  if (!spec) notFound();
  const relatedServices = relatedServicesFor(spec.slug);
  const relatedWork = relatedWorkFor(spec.slug);
  const crumbs: Crumb[] = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: spec.name },
  ];

  return (
    <PageLayout
      breadcrumb={crumbs}
      cta={{
        eyebrow: spec.name,
        heading: spec.ctaHeading,
        description: "Share the business context and what needs to change. We can help define the right next step and scope.",
        primary: { label: spec.ctaLabel, href: "/start-an-engagement" },
        secondary: { label: "Explore an Engineering Partnership", href: "/dedicated-product-teams" },
        background: "panel",
      }}
    >
      <main className="service-detail-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          name: spec.name,
          description: spec.intro,
          serviceType: spec.name,
          url: absoluteUrl("/services/" + spec.slug),
          image: absoluteUrl(spec.image),
          provider: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: site.name },
          areaServed: site.offices.map((office) => ({ "@type": "Country", name: office.country })),
        }) }} />
        <section className="service-detail-hero">
          <div className="wrap service-detail-hero-grid">
            <div className="service-detail-hero-copy reveal">
              <p className="eyebrow"><span className="dot" aria-hidden="true" />{spec.eyebrow}</p>
              <h1>{spec.headline}</h1>
              <p>{spec.intro}</p>
              <Link href="/start-an-engagement" className="btn btn-primary btn-lg">{spec.ctaLabel} <span aria-hidden="true">â†’</span></Link>
            </div>
            <figure className="service-detail-hero-image reveal">
              <Image src={spec.image} alt={spec.imageAlt} fill priority sizes="(max-width: 800px) 100vw, 50vw" />
              
            </figure>
          </div>
        </section>

        <section className="service-detail-problems">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">When this work helps</p>
              <h2>{spec.problemHeading}</h2>
            </div>
            <div className="service-problem-grid">
              {spec.problems.map((problem, index) => (
                <div className="service-problem reveal" key={problem}>
                  <span>{String(index + 1).padStart(2, "0")}</span><p>{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="service-detail-capabilities">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">The work</p>
              <h2>{spec.capabilityHeading}</h2>
            </div>
            <div className="service-capability-grid">
              {spec.capabilities.map((capability, index) => (
                <article className="service-capability reveal" key={capability.title}>
                  <span className="service-capability-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {spec.useCases && spec.useCases.length > 0 && (
          <section className="service-use-cases">
            <div className="wrap">
              <div className="section-head reveal"><p className="eyebrow">Potential applications</p><h2>{spec.useCasesHeading || "Start with the workflow, then choose the tool."}</h2><p>These are examples of possible use cases, not claims of completed client deployments.</p></div>
              <div className="service-use-case-grid">{spec.useCases.map((item, index) => <article className="service-use-case reveal" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
            </div>
          </section>
        )}

        <section className="service-detail-approach">
          <div className="wrap service-approach-layout">
            <div className="section-head reveal">
              <p className="eyebrow">A considered approach</p>
              <h2>{spec.processHeading}</h2>
              <p>{spec.processIntro}</p>
            </div>
            <ol className="service-process-list">
              {spec.process.map((step, index) => (
                <li className="service-process-item reveal" key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {spec.workflow && spec.workflow.length > 0 && (
          <section className="service-workflow">
            <div className="wrap">
              <div className="section-head reveal"><p className="eyebrow">System flow</p><h2>{spec.workflow[0].title}</h2><p>{spec.workflow[0].description}</p></div>
              <ol className="service-workflow-flow">{spec.workflow.slice(1).map((step, index) => <li className="reveal" key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step.title}</strong><p>{step.description}</p></li>)}</ol>
            </div>
          </section>
        )}

        {spec.quality && (
          <section className="service-quality">
            <div className="wrap">
              <div className="section-head reveal"><p className="eyebrow">Quality and continuity</p><h2>{spec.qualityHeading || "Build for the conditions the system will meet."}</h2></div>
              <div className="service-quality-grid">
                {spec.quality.map((item, index) => (
                  <article className="service-quality-item reveal" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.description}</p></article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="service-detail-deliverables">
          <div className="wrap service-deliverables-layout">
            <div className="section-head reveal"><p className="eyebrow">Possible outputs</p><h2>{spec.deliverableHeading}</h2><p>{spec.deliverablesIntro}</p></div>
            <ul className="service-deliverables-list reveal">
              {spec.deliverables.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="service-detail-audience">
          <div className="wrap service-audience-layout">
            <div><p className="eyebrow">A useful fit for</p><h2>{spec.audienceHeading}</h2></div>
            <ul>{spec.audience.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        {spec.engagementStructure && spec.engagementStructure.length > 0 && (
          <section className="service-engagement-structure"><div className="wrap service-audience-layout"><div><p className="eyebrow">Engagement structure</p><h2>{spec.engagementHeading || "Shape the advisory around the decisions ahead."}</h2><p className="service-engagement-note">Frequency, scope and responsibilities are agreed to fit the engagement.</p></div><ul>{spec.engagementStructure.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
        )}

        {(relatedServices.length > 0 || relatedWork.length > 0) && (
          <section className="service-detail-related">
            <div className="wrap service-related-layout">
              {relatedServices.length > 0 && <div><p className="eyebrow">Related services</p><div className="service-related-links">{relatedServices.map((item) => <Link href={item.href} key={item.slug}>{item.name}<span aria-hidden="true">â†—</span></Link>)}</div></div>}
              {relatedWork.length > 0 && <div><p className="eyebrow">Related work</p><div className="service-related-work">{relatedWork.map((item) => <Link href={item.href} className="service-related-work-card" key={item.href}><span>{item.industry} Â· {item.status}</span><strong>{item.title}</strong><p>{item.description}</p><b>View case study â†—</b></Link>)}</div></div>}
            </div>
          </section>
        )}

        {spec.faqs && spec.faqs.length > 0 && (
          <section className="service-detail-faq">
            <div className="wrap services-faq-layout">
              <div className="section-head reveal"><p className="eyebrow">Common questions</p><h2>Understand the work before you begin.</h2></div>
              <div className="services-faq-list reveal">{spec.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
            </div>
          </section>
        )}
      </main>
    </PageLayout>
  );
}



