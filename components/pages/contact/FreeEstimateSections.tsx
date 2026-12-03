import { COMPANY_INFO } from "@/data/siteData";
import { buildContactSubpageJsonLd } from "@/data/contactData";
import JsonLd from "@/components/common/JsonLd";
import {
  InnerPageHero,
  ContactSection,
  TrustBadges,
  ProcessSteps,
} from "@/components/sections";

export interface FreeEstimateSectionsProps {
  defaultService?: string;
  defaultFrom?: string;
}

export default function FreeEstimateSections({
  defaultService,
  defaultFrom,
}: FreeEstimateSectionsProps) {
  const jsonLd = buildContactSubpageJsonLd(
    "Get a Free Moving Estimate — ELA Moving Boston",
    "/contact/get-a-free-estimate",
    "Request a free, no-obligation moving estimate in Greater Boston or New Hampshire from ELA Moving."
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
          { label: "Get a Free Estimate" },
        ]}
        title="Get a Free"
        highlightedTitle="Moving Estimate"
        description={
          <>
            Complete your move details below for a fast, transparent quote—or
            call our dispatch coordinators directly at{" "}
            <a
              href={COMPANY_INFO.phoneHref}
              className="font-semibold text-[#F46B35] hover:underline"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
            .
          </>
        }
      />

      <ContactSection
        defaultService={defaultService}
        defaultFrom={defaultFrom}
      />

      <TrustBadges />

      <ProcessSteps />
    </>
  );
}
