import type { Metadata } from "next";
import ClientReviewsSections from "@/components/pages/about/ClientReviewsSections";
import { CLIENT_REVIEWS_METADATA } from "@/data/aboutData";

export const metadata: Metadata = CLIENT_REVIEWS_METADATA;

export default function ClientReviewsPage() {
  return <ClientReviewsSections />;
}
