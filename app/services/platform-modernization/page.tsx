import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { platformModernizationSpec } from "@/app/components/services/serviceSpecs";
import { generateServiceMetadata } from "@/app/components/services/ServiceDetailPage";

export function generateMetadata() {
  return generateServiceMetadata(platformModernizationSpec);
}

export default function PlatformModernizationPage() {
  return <ServiceDetailPage spec={platformModernizationSpec} />;
}



