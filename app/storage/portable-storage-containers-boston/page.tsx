import type { Metadata } from "next";
import ServicePageSections from "@/components/pages/services/ServicePageSections";
import { buildServicePageMetadata } from "@/data/servicesData";
import { SPECIALTY_SERVICES_CATALOG } from "@/data/specialtyServicesCatalog";

const pageConfig =
  SPECIALTY_SERVICES_CATALOG["portable-storage-containers-boston"];

export const metadata: Metadata = buildServicePageMetadata(pageConfig);

export default function PortableStorageContainersBostonPage() {
  return <ServicePageSections config={pageConfig} />;
}
