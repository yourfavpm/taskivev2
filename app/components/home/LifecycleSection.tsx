import Image from "next/image";
import Link from "next/link";

const stages = [
  {
    number: "01",
    name: "Build",
    description: "Turn business requirements and product ideas into working software systems.",
    href: "/services/custom-software-engineering",
    link: "Explore software engineering",
    image: "/images/website-assets/daniil-komov-7lzjMwexxnU-unsplash.jpg",
    alt: "Illustrative software development environment on a laptop",
  },
  {
    number: "02",
    name: "Transform",
    description: "Modernise existing platforms, replace fragile architecture and make systems easier to extend.",
    href: "/services/platform-modernization",
    link: "Explore platform modernization",
    image: "/images/website-assets/WhatsApp%20Image%202026-12-30%20at%2010.13.04%20PM%20(3).jpeg",
    alt: "Illustrative code displayed on a development screen",
  },
  {
    number: "03",
    name: "Scale",
    description: "Strengthen engineering capacity and system foundations as operational and customer needs grow.",
    href: "/dedicated-product-teams",
    link: "Explore engineering partnerships",
    image: "/images/website-assets/jakub-zerdzicki-zXA0jx1vrVk-unsplash.jpg",
    alt: "Illustrative team dashboard and analytics display",
  },
  {
    number: "04",
    name: "Operate",
    description: "Stay involved through technical guidance, ongoing improvement and agreed platform support.",
    href: "/services/fractional-cto",
    link: "Explore technical advisory",
    image: "/images/website-assets/WhatsApp%20Image%202026-12-30%20at%2010.13.04%20PM%20(2).jpeg",
    alt: "Illustrative product and engineering colleagues working together",
  },
];

export default function LifecycleSection() {
  return (
    <section className="home-lifecycle" id="lifecycle" aria-labelledby="lifecycle-heading">
      <div className="wrap">
        <div className="home-editorial-heading reveal">
          <div>
            <p className="eyebrow">A technology lifecycle</p>
            <h2 id="lifecycle-heading">Build. Transform. Scale. Operate.</h2>
            <p className="home-section-intro">
              We join at the stage that fits your business and stay involved for the scope you agree.
            </p>
          </div>
          <span className="home-section-index" aria-hidden="true">01 / LIFECYCLE</span>
        </div>

        <div className="lifecycle-grid">
          {stages.map((stage) => (
            <article className="lifecycle-stage reveal" key={stage.name}>
              <div className="lifecycle-stage-image">
                <Image src={stage.image} alt={stage.alt} fill sizes="(max-width: 700px) 88vw, 25vw" />
                <span className="lifecycle-stage-number">{stage.number}</span>
              </div>
              <div className="lifecycle-stage-copy">
                <h3>{stage.name}</h3>
                <p>{stage.description}</p>
                <Link href={stage.href}>{stage.link}<span aria-hidden="true"> ↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
