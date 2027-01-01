import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { fractionalCtoSpec } from "@/app/components/services/serviceSpecs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fractional CTO & Technical Advisory",
  description: "Get technical leadership and advisory support for architecture, product direction, engineering priorities and technology decisions.",
  alternates: { canonical: "/services/fractional-cto" },
  openGraph: {
    url: `${site.url}/services/fractional-cto`,
    title: `Fractional CTO & Technical Advisory — ${site.shortName}`,
    description: "Bring experienced technical perspective to product, architecture, investment and engineering decisions.",
  },
};

export default function FractionalCtoPage() {
  return <ServiceDetailPage spec={fractionalCtoSpec} />;
}
