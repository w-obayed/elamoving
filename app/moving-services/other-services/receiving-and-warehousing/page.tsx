import type { Metadata } from "next";
import ServicePageSections from "@/components/pages/services/ServicePageSections";
import { buildServicePageMetadata } from "@/data/servicesData";
import { SPECIALTY_SERVICES_CATALOG } from "@/data/specialtyServicesCatalog";

const pageConfig = SPECIALTY_SERVICES_CATALOG["receiving-and-warehousing"];

export const metadata: Metadata = buildServicePageMetadata(pageConfig);

export default function ReceivingAndWarehousingPage() {
  return <ServicePageSections config={pageConfig} />;
}
