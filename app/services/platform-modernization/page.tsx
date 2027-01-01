import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { platformModernizationSpec } from "@/app/components/services/serviceSpecs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Platform Modernization",
  description: "Assess and improve existing platforms through considered architecture, codebase, migration, performance and integration work.",
  alternates: { canonical: "/services/platform-modernization" },
  openGraph: {
    url: `${site.url}/services/platform-modernization`,
    title: `Platform Modernization — ${site.shortName}`,
    description: "Understand what is limiting your platform and plan a proportionate path to improve it.",
  },
};

export default function PlatformModernizationPage() {
  return <ServiceDetailPage spec={platformModernizationSpec} />;
}
