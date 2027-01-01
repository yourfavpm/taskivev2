import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Selected Taskive engagements in production: Skeduley, Opsly HR, EduPlan360, Kemuko and a confidential build.",
  alternates: { canonical: "/work" },
  openGraph: {
    url: `${site.url}/work`,
    title: `Case studies — ${site.shortName}`,
    description:
      "Selected Taskive engagements in production: Skeduley, Opsly HR, EduPlan360, Kemuko and a confidential build.",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section style={{ paddingBottom: "40px" }}>
        <div className="wrap">
          <div className="eyebrow reveal"><span className="dot"></span>CASE STUDIES</div>
          <h1 className="reveal page-intro-title" style={{ margin: "18px 0 18px" }}>
            Selected engagements. Systems in production.
          </h1>
          <p className="reveal" style={{ color: "var(--slate)", fontSize: "17.5px", maxWidth: "680px", fontWeight: 500 }}>
            A showcase of notable projects we’ve shipped and continue to support. Open any entry below to jump to the project highlight.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="work-list">
            <Link id="skeduley" className="work-row reveal" href="/work/skeduley">
              <div>
                <div className="work-name-wrap">
                  <span className="work-swatch" style={{ background: "var(--line-strong)" }}></span>
                  <span className="work-name">Skeduley</span>
                </div>
                <div className="work-tags">VERTICAL SAAS · PAYMENTS · SCHEDULING</div>
                <div className="status-live"><span className="dot"></span>Live in production</div>
              </div>
              <div className="work-desc">Like Shopify for service providers: create a booking website in minutes and manage bookings, payments, scheduling, CRM, staff, and more from one system.</div>
              <div className="work-cta"><span className="work-cta-label">View case study</span><span className="work-cta-arrow">→</span></div>
            </Link>

            <Link id="opsly-hr" className="work-row reveal" href="/work/opsly-hr">
              <div>
                <div className="work-name-wrap">
                  <span className="work-swatch" style={{ background: "var(--line-strong)" }}></span>
                  <span className="work-name">Opsly HR</span>
                </div>
                <div className="work-tags">HR TECH · MARKETPLACE · ENTERPRISE</div>
                <div className="status-live"><span className="dot"></span>Live in production</div>
              </div>
              <div className="work-desc">An enterprise talent and outsourcing platform connecting scaling companies with vetted product and operations professionals.</div>
              <div className="work-cta"><span className="work-cta-label">View case study</span><span className="work-cta-arrow">→</span></div>
            </Link>

            <Link id="eduplan360" className="work-row reveal" href="/work/eduplan360">
              <div>
                <div className="work-name-wrap">
                  <span className="work-swatch" style={{ background: "var(--line-strong)" }}></span>
                  <span className="work-name">EduPlan360</span>
                </div>
                <div className="work-tags">EDTECH · MULTI-REGION · STUDENT PORTAL</div>
                <div className="status-live"><span className="dot"></span>Live in production</div>
              </div>
              <div className="work-desc">A global study-abroad platform: destinations, university partners, and a student portal with 1,200+ students and a 95% visa success rate.</div>
              <div className="work-cta"><span className="work-cta-label">View case study</span><span className="work-cta-arrow">→</span></div>
            </Link>

            <Link id="kemuko" className="work-row reveal" href="/work/kemuko">
              <div>
                <div className="work-name-wrap">
                  <span className="work-swatch" style={{ background: "var(--line-strong)" }}></span>
                  <span className="work-name">Kemuko</span>
                </div>
                <div className="work-tags">CONSUMER · GROWTH · PRE-LAUNCH</div>
                <div className="status-live"><span className="dot"></span>Early access</div>
              </div>
              <div className="work-desc">A consumer waitlist product with early-access growth mechanics ahead of a full public launch.</div>
              <div className="work-cta"><span className="work-cta-label">View case study</span><span className="work-cta-arrow">→</span></div>
            </Link>

            <Link id="kongila" className="work-row reveal work-confidential" href="/work/kongila">
              <div>
                <div className="work-name-wrap">
                  <span className="work-swatch" style={{ background: "var(--line-strong)" }}></span>
                  <span className="work-name">Kongila</span>
                </div>
                <div className="work-tags">CONFIDENTIAL ENGAGEMENT</div>
                <div className="status-live" style={{ opacity: 0.6 }}>In development</div>
              </div>
              <div className="work-desc">Currently in active build. Details under wraps until launch.</div>
              <div className="work-cta"><span className="work-cta-label">View details</span><span className="work-cta-arrow">↗</span></div>
            </Link>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="wrap">
          <div className="eyebrow reveal"><span className="dot"></span>START AN ENGAGEMENT</div>
          <h2 className="reveal">See something like your problem?</h2>
          <p className="reveal">Tell us what you’re building. We’ll tell you honestly if we’re the right team for it.</p>
          <Link href="/start-an-engagement" className="btn btn-primary btn-lg reveal">Start an Engagement</Link>
        </div>
      </section>
    </>
  );
}
