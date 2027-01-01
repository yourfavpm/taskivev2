import Image from "next/image";
import Link from "next/link";

const projectStages = [
  "Discovery and scope definition",
  "Architecture and planning",
  "Engineering and implementation",
  "Testing and deployment",
  "Handover and agreed support",
];

const partnershipStages = [
  "Dedicated product engineering capability",
  "Ongoing development against your roadmap",
  "Consistent technical oversight",
  "Work within your tools and workflows",
  "Continued delivery and improvement",
];

function EngagementCard({
  kind,
  image,
  alt,
  label,
  title,
  description,
  items,
  href,
  cta,
}: {
  kind: "project" | "partnership";
  image: string;
  alt: string;
  label: string;
  title: string;
  description: string;
  items: string[];
  href: string;
  cta: string;
}) {
  return (
    <article className={`engagement-card engagement-${kind} reveal`}>
      <div className="engagement-image">
        <Image src={image} alt={alt} fill sizes="(max-width: 760px) 88vw, 44vw" />
        <span className="engagement-label">{label}</span>
      </div>
      <div className="engagement-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul>
          {items.map((item, index) => <li key={item}><span aria-hidden="true">0{index + 1}</span>{item}</li>)}
        </ul>
        <Link className="btn btn-primary btn-lg" href={href}>{cta}<span aria-hidden="true"> ↗</span></Link>
      </div>
    </article>
  );
}

export default function EngagementModelsSection() {
  return (
    <section className="home-engagement" id="engagement-models" aria-labelledby="engagement-heading">
      <div className="wrap">
        <div className="home-editorial-heading reveal">
          <div>
            <p className="eyebrow">Ways to work together</p>
            <h2 id="engagement-heading">The right way to build with Taskive.</h2>
            <p className="home-section-intro">
              Bring us a defined challenge or work together across an ongoing product roadmap.
            </p>
          </div>
          <span className="home-section-index" aria-hidden="true">03 / ENGAGEMENT</span>
        </div>

        <div className="home-engagement-grid">
          <EngagementCard
            kind="project"
            image="/images/website-assets/WhatsApp%20Image%202026-12-30%20at%2010.13.03%20PM.jpeg"
            alt="Illustrative product delivery board used to plan project work"
            label="Defined challenge or outcome"
            title="Project-based delivery"
            description="For a defined product, platform or technical challenge that needs structured delivery from discovery through implementation."
            items={projectStages}
            href="/start-an-engagement"
            cta="Discuss a Project"
          />
          <EngagementCard
            kind="partnership"
            image="/images/website-assets/WhatsApp%20Image%202026-12-30%20at%2010.13.04%20PM%20(2).jpeg"
            alt="Illustrative product and engineering colleagues collaborating around a roadmap"
            label="Ongoing product roadmap"
            title="Long-term engineering partnership"
            description="For organisations that need sustained product and engineering capacity, with a dedicated team working as part of their roadmap."
            items={partnershipStages}
            href="/dedicated-product-teams"
            cta="Build an Engineering Partnership"
          />
        </div>
        <p className="engagement-footnote">The scope, team and responsibilities are agreed around your needs. Neither model assumes a fixed path beyond that agreement.</p>
      </div>
    </section>
  );
}
