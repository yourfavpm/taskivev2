import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { enterpriseIntegrationsSpec } from "@/app/components/services/serviceSpecs";
import { generateServiceMetadata } from "@/app/components/services/ServiceDetailPage";

export function generateMetadata() {
  return generateServiceMetadata(enterpriseIntegrationsSpec);
}

export default function EnterpriseIntegrationsPage() {
  return <ServiceDetailPage spec={enterpriseIntegrationsSpec} />;
}



