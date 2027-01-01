/**
 * TASK-070. The general engagement enquiry page.
 *
 * Lives at /start-an-engagement, which is decision D10, confirmed by the
 * business owner. The old /start-engagement path permanently redirects here
 * from next.config.ts, so existing links and any printed material still land.
 */
import type { Metadata } from "next";
import EngagementForm from "@/app/components/forms/EngagementForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start an engagement",
  description:
    "Tell us what problem you need solved. A senior team member reviews every submission personally and replies within one business day.",
  alternates: { canonical: "/start-an-engagement" },
  openGraph: {
    url: `${site.url}/start-an-engagement`,
    title: `Start an engagement — ${site.shortName}`,
    description:
      "Tell us what problem you need solved. A senior team member reviews every submission personally and replies within one business day.",
  },
};

export default function StartAnEngagement() {
  return (
    <>
      <section style={{ paddingBottom: "20px" }}>
        <div className="wrap">
          <div className="eyebrow reveal"><span className="dot"></span>START AN ENGAGEMENT</div>
          <h1 className="reveal page-intro-title" style={{ margin: "18px 0 16px" }}>
            Tell us what problem you need solved.
          </h1>
          <p className="reveal" style={{ color: "var(--slate)", fontSize: "17.5px", maxWidth: "620px", fontWeight: 500 }}>
            The right engagement depends on the system, the workflow, and the outcome you need. Share the details and we’ll tell you honestly if Taskive is the right fit, usually {site.responsePromise}.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: "24px" }}>
        <div className="wrap form-grid">
          <div className="reveal">
            <EngagementForm />
          </div>

          <div className="reveal">
            <div className="side-card">
              <h4>How engagements begin</h4>
              <div className="step-mini">
                <span className="num">01</span>
                <p><strong>We review, usually {site.responsePromise}.</strong>A senior person reads every submission personally.</p>
              </div>
              <div className="step-mini">
                <span className="num">02</span>
                <p><strong>A short intro call.</strong>30 minutes to understand scope, constraints, and fit.</p>
              </div>
              <div className="step-mini">
                <span className="num">03</span>
                <p><strong>A scoping proposal.</strong>Timeline, team, and investment, specific to your engagement.</p>
              </div>
            </div>

            <div className="side-card">
              <h4>Direct contact</h4>
              <p style={{ color: "var(--slate)", fontSize: "14px", marginBottom: "10px" }}>Prefer email? Reach us directly:</p>
              <a href={`mailto:${site.email}`} className="btn btn-ghost btn-block">{site.email}</a>
            </div>

            <div className="side-card" style={{ marginBottom: 0 }}>
              <h4>Common questions</h4>
              <details className="faq-item" open>
                <summary>How fast do you actually respond?</summary>
                <p>{site.responsePromise.charAt(0).toUpperCase() + site.responsePromise.slice(1)} for the initial review, every time, not just for large budgets.</p>
              </details>
              <details className="faq-item">
                <summary>Do you sign NDAs?</summary>
                <p>Yes, routinely, including for the confidential engagement currently on our case studies page.</p>
              </details>
              <details className="faq-item">
                <summary>Do you work with earlier-stage companies too?</summary>
                <p>Our focus is mid-size and enterprise engagements, but we’ll always tell you honestly if we’re the right fit.</p>
              </details>
              <details className="faq-item">
                <summary>Is there a minimum engagement size?</summary>
                <p>There&apos;s no public number. It depends on scope and complexity, which is exactly why we start with a conversation, not a price list.</p>
              </details>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
