import {
  StarIcon,
  ShieldCheckIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/solid";
import {
  REAL_ESTATE_PARTNERS,
  VERIFIED_CREDENTIALS,
  type HeadingTag,
  type RealEstatePartner,
  type TrustCredentialItem,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export interface TrustBadgesProps {
  headingTag?: HeadingTag;
  sectionHeading?: string;
  credentials?: TrustCredentialItem[];
  partners?: RealEstatePartner[];
  partnersHeading?: string;
  showPartners?: boolean;
}

function CredentialIcon({
  variant,
}: {
  variant: TrustCredentialItem["iconVariant"];
}) {
  switch (variant) {
    case "bbb":
      return (
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10243E] text-xs font-extrabold tracking-tight text-white"
        >
          BBB
        </span>
      );
    case "star":
      return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E5E7EB]">
          <StarIcon className="h-5 w-5 text-[#F46B35]" aria-hidden="true" />
        </div>
      );
    case "shield":
      return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E5E7EB]">
          <ShieldCheckIcon
            className="h-5 w-5 text-[#10243E]"
            aria-hidden="true"
          />
        </div>
      );
    case "verified":
      return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E5E7EB]">
          <CheckBadgeIcon
            className="h-5 w-5 text-[#F46B35]"
            aria-hidden="true"
          />
        </div>
      );
  }
}

function PartnerWordmark({ partner }: { partner: RealEstatePartner }) {
  switch (partner.displayStyle) {
    case "kw":
      return (
        <div className="flex flex-col items-center leading-none">
          <span className="text-xl font-black tracking-tighter text-[#B40101]">
            kw
          </span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-600">
            KELLERWILLIAMS.
          </span>
        </div>
      );
    case "coldwell":
      return (
        <div className="rounded bg-[#012169] px-2.5 py-1 text-center leading-tight">
          <span className="block text-[10px] font-extrabold uppercase tracking-wider text-white">
            COLDWELL
          </span>
          <span className="block text-[9px] font-semibold uppercase tracking-widest text-sky-200">
            BANKER
          </span>
        </div>
      );
    case "century21":
      return (
        <span className="text-base font-extrabold uppercase tracking-[0.15em] text-[#252526]">
          CENTURY 21<span className="text-[#BEAF87]">.</span>
        </span>
      );
    case "remax":
      return (
        <span className="text-lg font-black tracking-tight">
          <span className="text-[#DC1C2E]">RE</span>
          <span className="text-[#003DA5]">/</span>
          <span className="text-[#DC1C2E]">MAX</span>
        </span>
      );
    case "compass":
      return (
        <span className="text-lg font-extrabold tracking-tight text-[#10243E]">
          Compass
        </span>
      );
    case "sothebys":
      return (
        <div className="text-center leading-none">
          <span className="block font-serif text-base font-bold text-[#002349]">
            Sotheby&apos;s
          </span>
          <span className="block text-[8px] font-semibold uppercase tracking-[0.18em] text-slate-500 mt-0.5">
            INTERNATIONAL REALTY
          </span>
        </div>
      );
  }
}

export default function TrustBadges({
  headingTag: Heading = "h2",
  sectionHeading = "Verified Moving Credentials and Real Estate Partners",
  credentials = VERIFIED_CREDENTIALS,
  partners = REAL_ESTATE_PARTNERS,
  partnersHeading = "A Preferred Mover for Many Real Estate Professionals",
  showPartners = true,
}: TrustBadgesProps) {
  return (
    <section
      aria-labelledby="trust-credentials-heading"
      className="bg-[#F5F7FA] border-b border-[#E5E7EB]"
    >
      <Container className="py-10 md:py-12">
        <Heading id="trust-credentials-heading" className="sr-only">
          {sectionHeading}
        </Heading>

        {credentials.length > 0 && (
          <StaggerContainer
            as="ul"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5E7EB] sm:gap-y-6 lg:gap-y-0"
          >
            {credentials.map((credential) => (
              <StaggerItem
                key={credential.id}
                as="li"
                className="flex items-center justify-center gap-3.5 py-4 sm:py-2 sm:px-6"
              >
                <CredentialIcon variant={credential.iconVariant} />
                <div className="text-left leading-tight">
                  <strong className="block text-sm font-bold text-[#10243E]">
                    {credential.title}
                  </strong>
                  <span className="block text-xs text-[#64748B] mt-0.5">
                    {credential.subtitle}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        {showPartners && partners.length > 0 && (
          <aside
            aria-labelledby="real-estate-partners-heading"
            className="mt-10 border-t border-[#E5E7EB] pt-8"
          >
            <h3
              id="real-estate-partners-heading"
              className="text-center text-xs font-bold uppercase tracking-[0.2em] text-[#64748B]"
            >
              {partnersHeading}
            </h3>
            <StaggerContainer
              as="ul"
              className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center justify-items-center gap-6 lg:gap-8"
            >
              {partners.map((partner) => (
                <StaggerItem
                  key={partner.id}
                  as="li"
                  className="flex h-12 items-center justify-center grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-200"
                >
                  <span className="sr-only">{partner.name}</span>
                  <div aria-hidden="true">
                    <PartnerWordmark partner={partner} />
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </aside>
        )}
      </Container>
    </section>
  );
}
