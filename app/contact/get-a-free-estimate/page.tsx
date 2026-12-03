import type { Metadata } from "next";
import FreeEstimateSections from "@/components/pages/contact/FreeEstimateSections";
import { FREE_ESTIMATE_METADATA } from "@/data/contactData";

export const metadata: Metadata = FREE_ESTIMATE_METADATA;

interface GetAFreeEstimatePageProps {
  searchParams: Promise<{ service?: string; from?: string }>;
}

export default async function GetAFreeEstimatePage({
  searchParams,
}: GetAFreeEstimatePageProps) {
  const params = await searchParams;

  return (
    <FreeEstimateSections
      defaultService={params?.service}
      defaultFrom={params?.from}
    />
  );
}
