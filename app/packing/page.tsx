import type { Metadata } from "next";
import ServicePageSections from "@/components/pages/services/ServicePageSections";
import { buildServicePageMetadata } from "@/data/servicesData";
import { SPECIALTY_SERVICES_CATALOG } from "@/data/specialtyServicesCatalog";

const pageConfig = SPECIALTY_SERVICES_CATALOG.packing;

export const metadata: Metadata = buildServicePageMetadata(pageConfig);

export default function PackingPage() {
  return <ServicePageSections config={pageConfig} />;
}
