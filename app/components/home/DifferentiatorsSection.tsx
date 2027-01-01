import Image from "next/image";

const principles = [
  {
    number: "01",
    title: "Senior-led thinking",
    description: "Technical direction is considered with experience and business context, with the people responsible for that direction remaining accountable for the work.",
  },
  {
    number: "02",
    title: "Business-first engineering",
    description: "Technical choices are made in relation to business requirements, operating constraints and long-term objectives.",
  },
  {
    number: "03",
    title: "Direct communication",
    description: "Clients have a clear line to the people responsible for the work, including visibility into decisions, progress and trade-offs.",
  },
  {
    number: "04",
    title: "Continuity beyond launch",
    description: "Where agreed, Taskive can remain involved as a platform evolves and moves into ongoing operation.",
  },
];

export default function DifferentiatorsSection() {
  return (
    <section id="about" className="home-differentiators">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Why Taskive</p>
          <h2>A technology partner that thinks beyond the code.</h2>
          <p>How technical direction, delivery and communication connect to the work your business needs done.</p>
        </div>
        <div className="home-differentiators-layout">
          <figure className="home-differentiators-visual reveal">
            <Image src="/images/website-assets/WhatsApp Image 2026-12-30 at 10.13.04 PM (2).jpeg" alt="A team working together around a table" fill sizes="(max-width: 760px) 100vw, 45vw" />
            
          </figure>
          <div className="home-principles">
            {principles.map((principle) => (
              <article className="home-principle reveal" key={principle.number}>
                <span className="home-principle-number">{principle.number}</span>
                <div><h3>{principle.title}</h3><p>{principle.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
