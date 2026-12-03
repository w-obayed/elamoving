import type { Metadata } from "next";
import InsurancePageSections from "@/components/pages/contact/InsurancePageSections";
import { INSURANCE_METADATA } from "@/data/contactData";

export const metadata: Metadata = INSURANCE_METADATA;

export default function InsurancePage() {
  return <InsurancePageSections />;
}
