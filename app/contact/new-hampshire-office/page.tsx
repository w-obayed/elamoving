import type { Metadata } from "next";
import OfficeLocationSections from "@/components/pages/contact/OfficeLocationSections";
import {
  OFFICE_LOCATIONS_CONFIG,
  buildOfficeMetadata,
} from "@/data/contactData";

const officeConfig = OFFICE_LOCATIONS_CONFIG["new-hampshire-office"];

export const metadata: Metadata = buildOfficeMetadata(officeConfig);

export default function NewHampshireOfficePage() {
  return <OfficeLocationSections config={officeConfig} />;
}
