import type { Metadata } from "next";
import MovingChecklistSections from "@/components/pages/resources/MovingChecklistSections";
import { CHECKLIST_METADATA } from "@/data/resourcesData";

export const metadata: Metadata = CHECKLIST_METADATA;

export default function MovingDayChecklistPage() {
  return <MovingChecklistSections />;
}
