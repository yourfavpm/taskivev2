import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { customEngineeringSpec } from "@/app/components/services/serviceSpecs";
import { generateServiceMetadata } from "@/app/components/services/ServiceDetailPage";

export function generateMetadata() {
  return generateServiceMetadata(customEngineeringSpec);
}

export default function CustomSoftwareEngineeringPage() {
  return <ServiceDetailPage spec={customEngineeringSpec} />;
}



