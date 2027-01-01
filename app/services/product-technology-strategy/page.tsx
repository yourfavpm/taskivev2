import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { productStrategySpec } from "@/app/components/services/serviceSpecs";
import { generateServiceMetadata } from "@/app/components/services/ServiceDetailPage";

export function generateMetadata() {
  return generateServiceMetadata(productStrategySpec);
}

export default function ProductTechnologyStrategyPage() {
  return <ServiceDetailPage spec={productStrategySpec} />;
}



