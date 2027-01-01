import type { Metadata } from "next";
import ServiceDetailPage from "@/app/components/services/ServiceDetailPage";
import { aiAutomationSpec } from "@/app/components/services/serviceSpecs";
import { generateServiceMetadata } from "@/app/components/services/ServiceDetailPage";

export function generateMetadata() {
  return generateServiceMetadata(aiAutomationSpec);
}

export default function AIAndAutomationPage() {
  return <ServiceDetailPage spec={aiAutomationSpec} />;
}



