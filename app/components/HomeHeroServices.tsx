import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
  { label: "Product & Technology Strategy", href: "/services/product-technology-strategy", icon: "strategy", offset: 0 },
  { label: "Custom Software Engineering", href: "/services/custom-software-engineering", icon: "code", offset: 10 },
  { label: "Platform Modernization", href: "/services/platform-modernization", icon: "layers", offset: 20 },
  { label: "AI & Intelligent Automation", href: "/services/ai-automation", icon: "spark", offset: 20 },
  { label: "Enterprise Integrations", href: "/services/enterprise-integrations", icon: "connect", offset: 10 },
  { label: "Fractional CTO / Technical Advisory", href: "/services/fractional-cto", icon: "shield", offset: 0 },
];

function ServiceIcon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };

  const paths: Record<string, ReactNode> = {
    strategy: <><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" /></>,
    code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /><circle cx="12" cy="12" r="3" /></>,
    connect: <><circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="m8.6 10.5 6.8-3M8.6 13.5l6.8 3" /></>,
    shield: <><path d="M12 3 19 6v5c0 4.7-2.8 8-7 10-4.2-2-7-5.3-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
}

export default function HomeHeroServices() {
  return (
    <div className="home-hero-services" aria-label="Taskive services">
      <svg className="home-hero-connections" viewBox="0 0 600 480" preserveAspectRatio="none" aria-hidden="true">
        <path d="M315 40C350 40 390 40 438 40M360 120C390 120 405 120 438 120M405 200C420 200 425 200 438 200M405 280C420 280 425 280 438 280M360 360C390 360 405 360 438 360M315 440C350 440 390 440 438 440M438 40V440M438 240C475 240 505 240 545 240" />
      </svg>
      <ul className="home-hero-service-list">
        {services.map((service) => (
          <li key={service.href}>
            <Link
              href={service.href}
              className="home-hero-service"
              style={{ "--service-offset": `${service.offset}%` } as CSSProperties}
            >
              <span className="home-hero-service-icon"><ServiceIcon name={service.icon} /></span>
              <span>{service.label}</span>
              <span className="home-hero-service-arrow" aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="home-hero-brand-node" aria-label="Taskive">
        <Image
          src="/brand/logos/taskive-icon-ink.svg"
          alt="Taskive"
          width={76}
          height={76}
          unoptimized
          priority
        />
      </div>
    </div>
  );
}
