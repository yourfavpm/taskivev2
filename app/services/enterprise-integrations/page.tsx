import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { enterpriseIntegrationsSpec } from "@/app/components/services/serviceSpecs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enterprise Integrations",
  description: "Connect applications, payment systems, CRM and HR tools, and data environments through considered integration workflows.",
  alternates: { canonical: "/services/enterprise-integrations" },
  openGraph: {
    url: `${site.url}/services/enterprise-integrations`,
    title: `Enterprise Integrations — ${site.shortName}`,
    description: "Plan and build system integrations with clear data flow, validation, failure handling and operational responsibilities.",
  },
};

export default function EnterpriseIntegrationsPage() {
  return <ServiceDetailPage spec={enterpriseIntegrationsSpec} />;
}
