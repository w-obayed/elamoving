import type { Metadata } from "next";
import FAQPageSections from "@/components/pages/resources/FAQPageSections";
import { FAQ_PAGE_METADATA } from "@/data/resourcesData";

export const metadata: Metadata = FAQ_PAGE_METADATA;

export default function FAQPage() {
  return <FAQPageSections />;
}
