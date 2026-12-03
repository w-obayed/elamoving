import type { Metadata } from "next";
import WhyChooseUsPageSections from "@/components/pages/about/WhyChooseUsPageSections";
import { WHY_CHOOSE_US_METADATA } from "@/data/aboutData";

export const metadata: Metadata = WHY_CHOOSE_US_METADATA;

export default function WhyChooseUsPage() {
  return <WhyChooseUsPageSections />;
}
