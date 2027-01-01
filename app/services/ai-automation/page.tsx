import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { aiAutomationSpec } from "@/app/components/services/serviceSpecs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI & Intelligent Automation",
  description: "Assess practical AI and automation opportunities, connect capabilities to existing workflows and build appropriate controls into implementation.",
  alternates: { canonical: "/services/ai-automation" },
  openGraph: {
    url: `${site.url}/services/ai-automation`,
    title: `AI & Intelligent Automation — ${site.shortName}`,
    description: "Explore practical AI and workflow automation, with validation, integration and human review considered as part of the work.",
  },
};

export default function AIAndAutomationPage() {
  return <ServiceDetailPage spec={aiAutomationSpec} />;
}
