import type { Metadata } from "next";
import HomeSections from "@/components/pages/home/HomeSections";
import { HOME_PAGE_METADATA } from "@/data/homeData";

export const metadata: Metadata = HOME_PAGE_METADATA;

export default function HomePage() {
  return <HomeSections />;
}
