import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { fractionalCtoSpec } from "@/app/components/services/serviceSpecs";
import { generateServiceMetadata } from "@/app/components/services/ServiceDetailPage";

export function generateMetadata() {
  return generateServiceMetadata(fractionalCtoSpec);
}

export default function FractionalCtoPage() {
  return <ServiceDetailPage spec={fractionalCtoSpec} />;
}



