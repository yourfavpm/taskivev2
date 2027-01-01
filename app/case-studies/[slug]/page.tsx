import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { servicesForCaseStudy } from "@/lib/service-relationships";
import { contentMetadata, type CmsSeo } from "@/lib/seo";
import { cmsData, getCmsRecord } from "@/lib/admin/content";
import type { CaseStudy } from "@/lib/case-studies";
import Breadcrumb from "@/app/components/Breadcrumb";

export const dynamic = "force-dynamic";


export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "kemuko") return { title: "Case study not found", robots: { index: false, follow: false } };
  const row = slug === "kongila" ? null : await getCmsRecord<CaseStudy>("case_study", slug);
  const caseStudy = cmsData(row, getCaseStudy(slug) as CaseStudy | undefined);
  if (!caseStudy) return { title: "Case study not found", robots: { index: false, follow: false } };
  const path = "/work/" + caseStudy.slug;
  return contentMetadata({ path, title: caseStudy.title + " case study", description: caseStudy.subtitle, seo: (row?.status === "draft" ? row.draft_seo : row?.published_seo) as CmsSeo | null, type: "article", image: "/opengraph-image.png", imageAlt: caseStudy.title + " case study" });
}
export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "kemuko") notFound();
  const row = slug === "kongila" ? null : await getCmsRecord<CaseStudy>("case_study", slug);
  const caseStudy = cmsData(row, getCaseStudy(slug) as CaseStudy | undefined);

  if (!caseStudy) {
    notFound();
  }
  const relatedServices = servicesForCaseStudy(caseStudy.slug);

  return (
    <>
      <div className="wrap"><Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: caseStudy.title }]} /></div>
      <section className="cs-hero">
        <div className="wrap">
          <div className="eyebrow reveal"><span className="dot" style={{ background: caseStudy.color }}></span>{caseStudy.eyebrow}</div>
          <h1 className="reveal page-intro-title" style={{ margin: "16px 0 16px" }}>{caseStudy.title}</h1>
          <p className="reveal" style={{ color: "var(--slate)", fontSize: "18px", maxWidth: "680px", fontWeight: 500 }}>{caseStudy.subtitle}</p>

          <div className="cs-meta-row reveal">
            <div><div className="label">Industry</div><div className="val">{caseStudy.industry}</div></div>
            <div><div className="label">Engagement</div><div className="val">{caseStudy.engagement}</div></div>
            <div><div className="label">Status</div><div className="val">{caseStudy.status}</div></div>
            <div>
              <div className="label">Site</div>
              <div className="val" style={{ fontSize: "14px" }}>
                {caseStudy.siteHref ? <a href={caseStudy.siteHref} target="_blank" rel="noopener noreferrer" style={{ color: "var(--signal)" }}>{caseStudy.siteLabel}</a> : <span style={{ color: "var(--slate-soft)" }}>{caseStudy.siteLabel}</span>}
              </div>
            </div>
          </div>

          <div className="cs-visual reveal" style={{ background: `linear-gradient(135deg,${caseStudy.color}10,${caseStudy.color}22)` }}>
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", maxWidth: "640px" }}>
                {caseStudy.heroCards.map((card) => (
                  <div key={card.tag} className="ui-card" style={{ width: "220px" }}>
                    <div className="top">
                      <span></span><span></span><span></span><span className="tag">{card.tag}</span>
                    </div>
                    {card.lines.map((line, idx) => (
                      <div key={idx} className={`bar ${idx === 0 ? "w80" : "w60"}`} style={{ background: card.chipBg || "var(--paper-dim)" }}></div>
                    ))}
                    {card.graph ? (
                      <div className="graph">
                        {card.graph.bars.map((bar, idx) => (
                          <i key={idx} style={{ height: bar.height, background: bar.color }}></i>
                        ))}
                      </div>
                    ) : null}
                    {card.chip ? <div className="chip" style={{ background: card.chipBg, color: card.chipColor }}>{card.chip}</div> : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: "40px" }}>
        <div className="wrap cs-layout">
          <div className="cs-toc">
            <a href="#overview" className="active">Overview</a>
            <a href="#problem">The Problem</a>
            <a href="#built">What We Built</a>
            <a href="#outcome">Outcome</a>
            <a href="#stack">Tech Stack</a>
          </div>
          <div className="cs-body reveal">
            <h3 id="overview">Overview</h3>
            <p>{caseStudy.overview}</p>

            <h3 id="problem">The problem</h3>
            <p>{caseStudy.problem}</p>

            <h3 id="built">What we built</h3>
            <ul>
              {caseStudy.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 id="outcome">Outcome</h3>
            <div className="cs-stats">
              {caseStudy.stats.map((stat) => (
                <div key={stat.value}>
                  <div className="stat-num" style={{ fontSize: "26px" }}>{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <h3 id="stack">Tech stack</h3>
            <div className="tech-chips">
              {caseStudy.stack.map((item) => (
                <span key={item} className="tech-chip">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="case-related-services">
          <div className="wrap">
            <p className="eyebrow">Related services</p>
            <h2>Capabilities connected to this project</h2>
            <div className="service-related-links">
              {relatedServices.map((service) => (
                <Link href={service.href} key={service.slug}>{service.name}<span aria-hidden="true">â†—</span></Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cs-nav reveal">
            <Link href={caseStudy.prev.href}><div className="label">â† Previous</div><div className="name">{caseStudy.prev.label}</div></Link>
            <Link href={caseStudy.next.href}><div className="label">Next â†’</div><div className="name">{caseStudy.next.label}</div></Link>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="wrap">
          <div className="eyebrow reveal"><span className="dot"></span>START AN ENGAGEMENT</div>
          <h2 className="reveal">Have a system like this to build?</h2>
          <p className="reveal">Tell us what youâ€™re building. Weâ€™ll tell you honestly if weâ€™re the right team for it.</p>
          <Link href="/start-an-engagement" className="btn btn-primary btn-lg reveal">Start an Engagement</Link>
        </div>
      </section>
    </>
  );
}



