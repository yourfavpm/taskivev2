import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    name: "Product & Technology Strategy",
    description: "Turn business objectives into a practical product and technical direction through discovery, architecture planning and technology roadmapping.",
    need: "You need to decide what to build next or how to approach a platform.",
    capabilities: "Discovery · Architecture · Roadmaps",
    href: "/services/product-technology-strategy",
    cta: "Explore Strategy & Advisory",
    image: "/images/website-assets/WhatsApp%20Image%202026-12-30%20at%2010.13.03%20PM.jpeg",
    alt: "Illustrative product team reviewing a software delivery board",
    size: "feature",
  },
  {
    number: "02",
    name: "Custom Software Engineering",
    description: "Design and build secure, scalable digital products, business applications and internal platforms around real operational needs.",
    need: "You need a product or business system built around your workflows.",
    capabilities: "Web products · Applications · APIs",
    href: "/services/custom-software-engineering",
    cta: "Explore Software Engineering",
    image: "/images/website-assets/daniil-komov-7lzjMwexxnU-unsplash.jpg",
    alt: "Illustrative laptop with a software development environment",
    size: "medium",
  },
  {
    number: "03",
    name: "Platform Modernization",
    description: "Improve ageing or constrained systems through thoughtful re-architecture, refactoring, migration and performance improvements.",
    need: "Your platform has become difficult to maintain, extend or connect.",
    capabilities: "Re-architecture · Refactoring · Migration",
    href: "/services/platform-modernization",
    cta: "Explore Platform Modernization",
    image: "/images/website-assets/WhatsApp%20Image%202026-12-30%20at%2010.13.04%20PM%20(3).jpeg",
    alt: "Illustrative close view of software code on a monitor",
    size: "medium",
  },
  {
    number: "04",
    name: "AI & Intelligent Automation",
    description: "Apply AI and automation to practical business workflows, decision-making and digital experiences.",
    need: "Repetitive work or information-heavy processes need a better flow.",
    capabilities: "Workflow automation · AI integration",
    href: "/services/ai-automation",
    cta: "Explore AI & Automation",
    image: "/images/website-assets/WhatsApp%20Image%202026-12-30%20at%2010.13.05%20PM%20(2).jpeg",
    alt: "Illustrative software interface showing application code",
    size: "small",
  },
  {
    number: "05",
    name: "Enterprise Integrations",
    description: "Connect applications, platforms, payments and data into dependable workflows.",
    need: "Your tools and data do not move reliably between systems.",
    capabilities: "APIs · Data flows · System connections",
    href: "/services/enterprise-integrations",
    cta: "Explore Integrations",
    image: "/images/website-assets/jakub-zerdzicki-zXA0jx1vrVk-unsplash.jpg",
    alt: "Illustrative business software dashboards displayed across devices",
    size: "small",
  },
  {
    number: "06",
    name: "Fractional CTO / Technical Advisory",
    description: "Access senior technical guidance for architecture, product direction and engineering priorities.",
    need: "You need an experienced technical voice for important decisions.",
    capabilities: "Technical direction · Architecture · Priorities",
    href: "/services/fractional-cto",
    cta: "Explore Technical Advisory",
    image: "/images/website-assets/WhatsApp%20Image%202026-12-30%20at%2010.13.04%20PM%20(2).jpeg",
    alt: "Illustrative product and engineering colleagues discussing a project",
    size: "small",
  },
];

export default function ServicesOverviewSection() {
  return (
    <section className="home-services" id="services" aria-labelledby="services-heading">
      <div className="wrap">
        <div className="home-editorial-heading reveal">
          <div>
            <p className="eyebrow">Services</p>
            <h2 id="services-heading">The capabilities to take your technology further.</h2>
            <p className="home-section-intro">
              Start with the business challenge. We’ll help identify the right technical work.
            </p>
          </div>
          <span className="home-section-index" aria-hidden="true">02 / SERVICES</span>
        </div>

        <div className="home-services-grid">
          {services.map((service) => (
            <article className={`home-service-card home-service-${service.size} reveal`} key={service.number}>
              <div className="home-service-image">
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 88vw, (max-width: 1023px) 45vw, 34vw" />
                <span className="home-service-number">{service.number}</span>
              </div>
              <div className="home-service-copy">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <p className="home-service-need"><span>Relevant when</span>{service.need}</p>
                <p className="home-service-capabilities">{service.capabilities}</p>
                <Link href={service.href}>{service.cta}<span aria-hidden="true"> ↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
