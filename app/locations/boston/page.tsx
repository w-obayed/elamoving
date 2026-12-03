import type { Metadata } from "next";
import LocationPageSections from "@/components/pages/locations/LocationPageSections";
import {
  LOCATION_PAGES_CATALOG,
  buildLocationPageMetadata,
} from "@/data/locationsData";

const pageConfig = LOCATION_PAGES_CATALOG.boston;

export const metadata: Metadata = buildLocationPageMetadata(pageConfig);

export default function BostonLocationPage() {
  return <LocationPageSections config={pageConfig} />;
}
