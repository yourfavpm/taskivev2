import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { productStrategySpec } from "@/app/components/services/serviceSpecs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product & Technology Strategy",
  description: "Clarify product direction, assess technical options and shape a practical technology roadmap around business priorities.",
  alternates: { canonical: "/services/product-technology-strategy" },
  openGraph: {
    url: `${site.url}/services/product-technology-strategy`,
    title: `Product & Technology Strategy — ${site.shortName}`,
    description: "Turn business context, user needs and technical constraints into a practical product direction and prioritised plan.",
  },
};

export default function ProductTechnologyStrategyPage() {
  return <ServiceDetailPage spec={productStrategySpec} />;
}
