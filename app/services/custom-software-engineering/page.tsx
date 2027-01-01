import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { customEngineeringSpec } from "@/app/components/services/serviceSpecs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom Software Engineering",
  description: "Design and engineer web applications, digital products and business systems around real requirements and operating needs.",
  alternates: { canonical: "/services/custom-software-engineering" },
  openGraph: {
    url: `${site.url}/services/custom-software-engineering`,
    title: `Custom Software Engineering — ${site.shortName}`,
    description: "Build custom software around your users, workflows, business rules and technology environment.",
  },
};

export default function CustomSoftwareEngineeringPage() {
  return <ServiceDetailPage spec={customEngineeringSpec} />;
}
