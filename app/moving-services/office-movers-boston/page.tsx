import type { Metadata } from "next";
import ServicePageSections from "@/components/pages/services/ServicePageSections";
import { buildServicePageMetadata } from "@/data/servicesData";
import { MOVING_SERVICES_CATALOG } from "@/data/movingServicesCatalog";

const pageConfig = MOVING_SERVICES_CATALOG["office-movers-boston"];

export const metadata: Metadata = buildServicePageMetadata(pageConfig);

export default function OfficeMoversBostonPage() {
  return <ServicePageSections config={pageConfig} />;
}
