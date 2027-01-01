import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/app/components/forms/ContactForm";
import Breadcrumb, { type Crumb } from "@/app/components/Breadcrumb";
import { site } from "@/lib/site";

/** TASK-072. General contact, for anything that is not a project brief. */
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Taskive Technologies. For project enquiries use the engagement form; for anything else, this reaches the same team.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: `${site.url}/contact`,
    title: `Contact — ${site.shortName}`,
    description: "Reach the Taskive team in Lagos and Winnipeg.",
  },
};

const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "Contact" }];

export default function ContactPage() {
  return (
    <>
      <section style={{ paddingBottom: "20px" }}>
        <div className="wrap">
          <Breadcrumb items={crumbs} />
          <p className="eyebrow"><span className="dot" aria-hidden="true" />Contact</p>
          <h1 className="page-intro-title" style={{ margin: "18px 0 16px" }}>
            Talk to the people who do the work.
          </h1>
          <p style={{ color: "var(--slate)", fontSize: "17.5px", maxWidth: "620px", fontWeight: 500 }}>
            Every message reaches the team directly, and we reply {site.responsePromise}.
            If you are scoping a project, the{" "}
            <Link href="/start-an-engagement">engagement form</Link> asks the
            questions we would otherwise have to come back for.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: "24px" }}>
        <div className="wrap form-grid">
          <div>
            <ContactForm />
          </div>

          <div>
            <div className="side-card">
              <h4>Where we are</h4>
              {site.offices.map((office) => (
                <div key={office.city} style={{ marginBottom: "18px" }}>
                  <p style={{ color: "var(--ink)", fontWeight: 600, marginBottom: "4px" }}>{office.city}</p>
                  <p style={{ color: "var(--slate)", fontSize: "14px", marginBottom: "4px" }}>
                    {office.street}, {office.city}, {office.country}
                  </p>
                  <a href={`tel:${office.phone}`} style={{ fontSize: "14px" }}>{office.phoneDisplay}</a>
                </div>
              ))}
              <a href={`mailto:${site.email}`} className="btn btn-ghost btn-block">{site.email}</a>
            </div>

            <div className="side-card" style={{ marginBottom: 0 }}>
              <h4>Looking for something specific?</h4>
              <div className="step-mini">
                <span className="num">01</span>
                <p><strong>A project.</strong><Link href="/start-an-engagement">Start an engagement</Link>.</p>
              </div>
              <div className="step-mini">
                <span className="num">02</span>
                <p><strong>An embedded team.</strong><Link href="/build-a-product-team">Build a product team</Link>.</p>
              </div>
              <div className="step-mini">
                <span className="num">03</span>
                <p><strong>Our work.</strong><Link href="/work">See what we have built</Link>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
