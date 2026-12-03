import { COMPANY_INFO } from "@/data/siteData";
import {
  CONTACT_BREADCRUMBS,
  CONTACT_HERO_CONTENT,
  CONTACT_JSON_LD,
} from "@/data/contactData";
import JsonLd from "@/components/common/JsonLd";
import { InnerPageHero, ContactSection } from "@/components/sections";
import ContactMapSection from "./ContactMapSection";

export interface ContactSectionsProps {
  defaultService?: string;
  defaultFrom?: string;
}

export default function ContactSections({
  defaultService,
  defaultFrom,
}: ContactSectionsProps) {
  return (
    <>
      <JsonLd data={CONTACT_JSON_LD} />

      {/* [1. Hero] Contact Page Header & Breadcrumb Navigation */}
      <InnerPageHero
        breadcrumbs={CONTACT_BREADCRUMBS}
        title={CONTACT_HERO_CONTENT.title}
        description={
          <>
            {CONTACT_HERO_CONTENT.leadPrefix}{" "}
            <a
              href={COMPANY_INFO.phoneHref}
              className="font-semibold text-[#F46B35] hover:underline"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>{" "}
            {CONTACT_HERO_CONTENT.leadSuffix}
          </>
        }
      />

      {/* [6. Conversion] Direct Business Contact Details & Free Estimate Form */}
      <ContactSection
        defaultService={defaultService}
        defaultFrom={defaultFrom}
      />

      {/* [7. Service Areas] Greater Boston Coverage Map & Licensing Summary */}
      <ContactMapSection />
    </>
  );
}
