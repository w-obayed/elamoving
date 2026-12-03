import type { Metadata } from "next";
import ServicePageSections from "@/components/pages/services/ServicePageSections";
import { buildServicePageMetadata } from "@/data/servicesData";
import { SPECIALTY_SERVICES_CATALOG } from "@/data/specialtyServicesCatalog";

const pageConfig =
  SPECIALTY_SERVICES_CATALOG["portable-storage-containers-new-hampshire"];

export const metadata: Metadata = buildServicePageMetadata(pageConfig);

export default function PortableStorageContainersNewHampshirePage() {
  return <ServicePageSections config={pageConfig} />;
}
