import Image from "next/image";
import Link from "next/link";

const stages = [
  { number: "01", name: "Discovery", description: "We clarify the business context, users, goals, constraints and existing systems so the problem and priorities are understood." },
  { number: "02", name: "Architecture", description: "We shape the product and technical approach, including system boundaries, integrations, data and delivery choices." },
  { number: "03", name: "Delivery", description: "The agreed solution is built and refined through implementation, review and release preparation." },
  { number: "04", name: "Ownership", description: "We plan for production operation, knowledge transfer and ongoing support according to the engagement scope." },
];

export default function DeliveryProcessSection() {
  return (
    <section id="process" className="home-process">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">How we work</p>
          <h2>From the first question to a system people can rely on.</h2>
          <p>Four connected stages give the work direction. The exact scope and sequence depend on the engagement.</p>
        </div>
        <div className="home-process-grid">
          {stages.map((stage) => (
            <details className="home-process-step reveal" key={stage.number} open>
              <summary><span className="home-process-number">{stage.number}</span><span>{stage.name}</span><span className="home-process-toggle" aria-hidden="true">+</span></summary>
              <p>{stage.description}</p>
            </details>
          ))}
        </div>
        <figure className="home-process-visual reveal">
          <Image src="/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (3).jpeg" alt="Close view of software code on a screen" fill sizes="(max-width: 760px) 100vw, 1200px" />
          
        </figure>
        <div className="home-process-cta reveal"><p>Need to work through a specific product or system challenge?</p><Link href="/start-an-engagement" className="btn btn-primary">Start an Engagement <span aria-hidden="true">→</span></Link></div>
      </div>
    </section>
  );
}
