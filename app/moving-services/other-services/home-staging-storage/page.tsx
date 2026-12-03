import type { Metadata } from "next";
import ServicePageSections from "@/components/pages/services/ServicePageSections";
import { buildServicePageMetadata } from "@/data/servicesData";
import { SPECIALTY_SERVICES_CATALOG } from "@/data/specialtyServicesCatalog";

const pageConfig = SPECIALTY_SERVICES_CATALOG["home-staging-storage"];

export const metadata: Metadata = buildServicePageMetadata(pageConfig);

export default function HomeStagingStoragePage() {
  return <ServicePageSections config={pageConfig} />;
}
