import type { Metadata } from "next";
import TruckFleetSections from "@/components/pages/about/TruckFleetSections";
import { TRUCK_FLEET_METADATA } from "@/data/aboutData";

export const metadata: Metadata = TRUCK_FLEET_METADATA;

export default function TruckFleetPage() {
  return <TruckFleetSections />;
}
