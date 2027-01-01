import Image from "next/image";
import Link from "next/link";

const industries = [
  { number: "01", name: "SaaS & Technology", description: "Product architecture, integrations and platform foundations that can evolve as a business grows.", href: "/industries/saas-technology", link: "Explore industry", image: "/images/industries/saas.jpg", alt: "SaaS analytics dashboard on a laptop" },
  { number: "02", name: "HR & People Operations", description: "Tools for people workflows, talent operations and the systems that connect them.", href: "/industries/hr-workforce-technology", link: "Explore industry", image: "/images/industries/hr.jpg", alt: "Human resources hiring and workforce dashboard" },
  { number: "03", name: "Education & EdTech", description: "Student-facing journeys, portals and operational software for education services.", href: "/industries/education", link: "Explore industry", image: "/images/industries/education.svg", alt: "Education industry illustration" },
  { number: "04", name: "Fintech & Payments", description: "Payment flows, financial integrations and dependable transaction experiences.", href: "/industries/financial-services-fintech", link: "Explore industry", image: "/images/industries/fintech.svg", alt: "Fintech industry illustration" },
  { number: "05", name: "Marketplaces & Commerce", description: "Product experiences that coordinate customers, providers, orders and service delivery.", href: "/industries/marketplaces-commerce", link: "Explore industry", image: "/images/industries/ecommerce.jpg", alt: "Shopping cart and parcels representing ecommerce" },
  { number: "06", name: "Nonprofits & Impact", description: "Digital services shaped around mission, access, accountability and practical operating needs.", href: "/industries/nonprofits-impact", link: "Explore industry", image: "/images/industries/nonprofit.svg", alt: "Nonprofit and social impact industry illustration" },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="home-industries">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Industry context</p>
          <h2>Technology shaped around how the work gets done.</h2>
          <p>Different sectors bring different users, rules and operating realities. These are the contexts our services are designed to support.</p>
        </div>
        <div className="home-industries-grid">
          {industries.map((item) => (
            <article className="home-industry reveal" key={item.name}>
              <div className="home-industry-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 40vw" /></div>
              <span className="home-industry-number">{item.number}</span>
              <div className="home-industry-copy"><h3>{item.name}</h3><p>{item.description}</p></div>
              <Link href={item.href}>{item.link} <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
