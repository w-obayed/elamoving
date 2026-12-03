import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import {
  buildContactSubpageJsonLd,
  type OfficeLocationConfig,
} from "@/data/contactData";
import Container from "@/components/common/Container";
import JsonLd from "@/components/common/JsonLd";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import VerifiedPlaceholderNote from "@/components/common/VerifiedPlaceholderNote";
import { InnerPageHero, ContactSection } from "@/components/sections";
import ContactMapSection from "./ContactMapSection";

export interface OfficeLocationSectionsProps {
  config: OfficeLocationConfig;
}

export default function OfficeLocationSections({
  config,
}: OfficeLocationSectionsProps) {
  const jsonLd = buildContactSubpageJsonLd(
    `${COMPANY_INFO.name} — ${config.breadcrumbLabel}`,
    config.canonicalPath,
    config.seo.description
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
          { label: config.breadcrumbLabel },
        ]}
        title={config.title}
        highlightedTitle={config.highlightedTitle}
        description={config.heroDescription}
      />

      <section
        aria-labelledby="office-details-heading"
        className="bg-white py-14 md:py-20"
      >
        <Container className="space-y-10">
          <div className="max-w-2xl">
            <SectionEyebrow>{config.regionLabel}</SectionEyebrow>
            <h2
              id="office-details-heading"
              className="heading-section mt-4 font-extrabold uppercase text-[#10243E]"
            >
              Direct Dispatch{" "}
              <span className="text-[#F46B35]">&amp; Office Details</span>
            </h2>
          </div>

          <address className="not-italic grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6">
              <PhoneIcon
                className="h-6 w-6 text-[#F46B35]"
                aria-hidden="true"
              />
              <span className="mt-3 block text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Dispatch Phone
              </span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="mt-1 inline-block text-lg font-extrabold text-[#10243E] hover:text-[#F46B35] transition-colors"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6">
              <EnvelopeIcon
                className="h-6 w-6 text-[#F46B35]"
                aria-hidden="true"
              />
              <span className="mt-3 block text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Email
              </span>
              <a
                href={COMPANY_INFO.emailHref}
                className="mt-1 inline-block text-base font-extrabold text-[#10243E] hover:text-[#F46B35] transition-colors break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6">
              <MapPinIcon
                className="h-6 w-6 text-[#F46B35]"
                aria-hidden="true"
              />
              <span className="mt-3 block text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Service Location
              </span>
              <span className="mt-1 block text-sm font-bold text-[#10243E]">
                {config.addressDisplay}
              </span>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6">
              <ClockIcon
                className="h-6 w-6 text-[#F46B35]"
                aria-hidden="true"
              />
              <span className="mt-3 block text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Dispatch Hours
              </span>
              <time
                dateTime={COMPANY_INFO.hoursDateTime}
                className="mt-1 block text-sm font-bold text-[#10243E]"
              >
                {config.hoursDisplay}
              </time>
              <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                <ShieldCheckIcon
                  className="h-4 w-4 text-[#22C55E]"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.usdot}</span>
              </span>
            </div>
          </address>

          <VerifiedPlaceholderNote {...config.placeholderNotice} />
        </Container>
      </section>

      <ContactSection defaultFrom={config.defaultFormOrigin} />

      {config.showBostonMapEmbed && <ContactMapSection />}
    </>
  );
}
