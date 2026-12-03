import type { Metadata } from "next";
import ContactSections from "@/components/pages/contact/ContactSections";
import { CONTACT_PAGE_METADATA } from "@/data/contactData";

export const metadata: Metadata = CONTACT_PAGE_METADATA;

interface ContactPageProps {
  searchParams: Promise<{ service?: string; from?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;

  return (
    <ContactSections
      defaultService={params?.service}
      defaultFrom={params?.from}
    />
  );
}
