import { caseStudies } from "./case-studies";

export const services = [
  { slug: "product-technology-strategy", name: "Product & Technology Strategy", href: "/services/product-technology-strategy" },
  { slug: "custom-software-engineering", name: "Custom Software Engineering", href: "/services/custom-software-engineering" },
  { slug: "platform-modernization", name: "Platform Modernization", href: "/services/platform-modernization" },
  { slug: "ai-automation", name: "AI & Intelligent Automation", href: "/services/ai-automation" },
  { slug: "enterprise-integrations", name: "Enterprise Integrations", href: "/services/enterprise-integrations" },
  { slug: "fractional-cto", name: "Fractional CTO / Technical Advisory", href: "/services/fractional-cto" },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

const relationships: Record<ServiceSlug, { services: ServiceSlug[]; work: string[] }> = {
  "product-technology-strategy": {
    services: ["custom-software-engineering", "platform-modernization", "fractional-cto"],
    work: [],
  },
  "custom-software-engineering": {
    services: ["product-technology-strategy", "enterprise-integrations", "ai-automation"],
    work: ["skeduley", "opsly-hr", "eduplan360", "kongila"],
  },
  "platform-modernization": {
    services: ["product-technology-strategy", "custom-software-engineering", "enterprise-integrations"],
    work: [],
  },
  "ai-automation": {
    services: ["custom-software-engineering", "enterprise-integrations"],
    work: [],
  },
  "enterprise-integrations": {
    services: ["custom-software-engineering", "ai-automation"],
    work: ["skeduley"],
  },
  "fractional-cto": {
    services: ["product-technology-strategy", "custom-software-engineering"],
    work: [],
  },
};

export function relatedServicesFor(slug: ServiceSlug) {
  return relationships[slug].services
    .map((relatedSlug) => services.find((service) => service.slug === relatedSlug))
    .filter((service): service is (typeof services)[number] => Boolean(service));
}

export function relatedWorkFor(slug: ServiceSlug) {
  return relationships[slug].work
    .map((workSlug) => caseStudies.find((caseStudy) => caseStudy.slug === workSlug))
    .filter((caseStudy): caseStudy is (typeof caseStudies)[number] => Boolean(caseStudy))
    .map((caseStudy) => ({
      title: caseStudy.title,
      href: `/work/${caseStudy.slug}`,
      description: caseStudy.subtitle,
      status: caseStudy.status,
      industry: caseStudy.industry,
    }));
}

export function servicesForCaseStudy(workSlug: string) {
  return services.filter((service) => relationships[service.slug].work.includes(workSlug));
}
