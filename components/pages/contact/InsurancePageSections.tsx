import { ShieldCheckIcon, CheckCircleIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import {
  INSURANCE_FAQ_ITEMS,
  buildContactSubpageJsonLd,
} from "@/data/contactData";
import Container from "@/components/common/Container";
import JsonLd from "@/components/common/JsonLd";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import VerifiedPlaceholderNote from "@/components/common/VerifiedPlaceholderNote";
import {
  InnerPageHero,
  FAQSection,
  ContactSection,
} from "@/components/sections";

const COI_CHECKLIST = [
  "Certificate holder legal name & property management company",
  "Origin and/or destination building street address",
  "Required general liability, auto & cargo limits from your building packet",
  "Scheduled moving date and reserved freight elevator window",
] as const;

export default function InsurancePageSections() {
  const jsonLd = buildContactSubpageJsonLd(
    "Moving Insurance, Valuation & COI — ELA Moving Boston",
    "/contact/insurance",
    "Moving valuation protection, building Certificate of Insurance (COI) coordination, and USDOT #3948120 licensing details."
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
          { label: "INSURANCE" },
        ]}
        title="Moving Insurance,"
        highlightedTitle="Valuation & Building COIs"
        description={`Licensed and insured moving protection (${COMPANY_INFO.usdot} • ${COMPANY_INFO.mcNumber}) plus prompt Certificate of Insurance documentation for residential condos and commercial buildings.`}
      />

      <section
        aria-labelledby="coi-valuation-heading"
        className="bg-white py-14 md:py-20 lg:py-24"
      >
        <Container className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <SectionEyebrow>Licensed &amp; Insured Protection</SectionEyebrow>
              <h2
                id="coi-valuation-heading"
                className="heading-section font-extrabold uppercase text-[#10243E]"
              >
                Peace of Mind for{" "}
                <span className="text-[#F46B35]">Homeowners &amp; Buildings</span>
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#64748B]">
                ELA Moving operates as a licensed and insured carrier (
                {COMPANY_INFO.usdot} &bull; {COMPANY_INFO.mcNumber}). Whether
                you are moving out of a luxury Back Bay condo, relocating a
                Seaport office suite, or crossing state lines, we combine
                physical floor-and-furniture protection with proper carrier
                credentials.
              </p>
              <div className="inline-flex items-center gap-3 rounded-xl bg-[#10243E] px-5 py-3.5 text-white">
                <ShieldCheckIcon
                  className="h-7 w-7 shrink-0 text-[#22C55E]"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <strong className="block font-extrabold">
                    Active Operating Credentials
                  </strong>
                  <span className="text-xs text-slate-300">
                    {COMPANY_INFO.usdot} &bull; {COMPANY_INFO.mcNumber}
                  </span>
                </div>
              </div>
            </div>

            <article className="lg:col-span-6 rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-[#10243E]">
                Requesting a Building Certificate of Insurance (COI)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                If your HOA, apartment management company, or commercial
                landlord requires a COI prior to move day, include these four
                items when booking or email them to{" "}
                <a
                  href={COMPANY_INFO.emailHref}
                  className="font-semibold text-[#10243E] hover:text-[#F46B35] underline"
                >
                  {COMPANY_INFO.email}
                </a>
                :
              </p>
              <ul className="mt-5 space-y-3">
                {COI_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircleIcon
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#F46B35]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#10243E]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <VerifiedPlaceholderNote
            title="Carrier Valuation Tiers, Policy Numbers & Deductible Schedule"
            description="Written valuation election forms, released-value vs. full-value protection rates, and specific insurance carrier policy documents are provided directly with your written moving estimate and Bill of Lading."
            pendingItems={[
              "Released Value vs. Full Value Protection rate & deductible table",
              "Downloadable sample Certificate of Insurance (COI) template",
              "High-value item inventory declaration form",
            ]}
          />
        </Container>
      </section>

      <FAQSection
        eyebrow="COI & Valuation FAQs"
        title="Common Insurance"
        highlightedTitle="Questions"
        items={INSURANCE_FAQ_ITEMS}
        backgroundVariant="light"
        includeJsonLd
      />

      <ContactSection
        eyebrow="Need a COI or Written Quote?"
        title="Connect With Our Coordinators"
        description="Include your building management COI notes in the Additional Move Details field below or call 781-ELA-2203."
      />
    </>
  );
}
