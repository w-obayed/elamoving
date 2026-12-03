import Image from "next/image";
import { COMPANY_INFO } from "@/data/siteData";
import {
  FLEET_EQUIPMENT_STANDARDS,
  buildAboutSubpageJsonLd,
} from "@/data/aboutData";
import Container from "@/components/common/Container";
import JsonLd from "@/components/common/JsonLd";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import VerifiedPlaceholderNote from "@/components/common/VerifiedPlaceholderNote";
import {
  SlideInReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import {
  SplitHeroBanner,
  TrustBadges,
  CTASection,
} from "@/components/sections";

export default function TruckFleetSections() {
  const jsonLd = buildAboutSubpageJsonLd(
    "ELA Moving Boston Truck Fleet",
    "/about/truck-fleet",
    "Explore ELA Moving Boston's equipped commercial box trucks, protective blankets, runners, dollies, and interstate licensing."
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <SplitHeroBanner
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/#about" },
          { label: "Truck Fleet" },
        ]}
        eyebrow={`${COMPANY_INFO.usdot} • ${COMPANY_INFO.mcNumber}`}
        title="Clean, Equipped"
        highlightedPill="Moving Truck Fleet"
        description="Our lettered Greater Boston box trucks arrive swept, stocked with heavy-duty blankets, floor runners, dollies, and straps, and sized for urban streets and interstate highways alike."
        imageSrc="/images/ELA Moving Truck on Suburban Street.png"
        imageAlt="ELA Moving Boston box truck parked on a Greater Boston street"
        primaryCtaLabel="Request a Quote"
        primaryCtaHref="/contact/get-a-free-estimate"
      />

      <TrustBadges showPartners={false} />

      <section
        aria-labelledby="fleet-standards-heading"
        className="bg-white py-14 md:py-20 lg:py-24"
      >
        <Container className="space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <SlideInReveal direction="left" className="lg:col-span-6 space-y-5">
              <SectionEyebrow>Onboard Protection &amp; Gear</SectionEyebrow>
              <h2
                id="fleet-standards-heading"
                className="heading-section font-extrabold uppercase text-[#10243E]"
              >
                Prepared for Narrow Streets{" "}
                <span className="text-[#F46B35]">&amp; Long Highways</span>
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#64748B]">
                Boston streets demand nimble, well-maintained box trucks rather
                than oversized tractor-trailers that cannot turn onto Back Bay,
                Beacon Hill, or Cambridge side streets.
              </p>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#64748B]">
                Every ELA Moving truck is inspected regularly and stocked with
                professional moving hardware so furniture stays immobilized and
                protected in transit.
              </p>
            </SlideInReveal>

            <SlideInReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-6"
            >
              <figure className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl chamfer-tr border border-[#E5E7EB] bg-[#10243E] shadow-xl">
                <Image
                  src="/images/photo_6077715127613462540_w.jpg"
                  alt="ELA Moving Boston fleet vehicles lined up ready for dispatch"
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover"
                />
              </figure>
            </SlideInReveal>
          </div>

          <StaggerContainer
            as="ul"
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {FLEET_EQUIPMENT_STANDARDS.map((item) => (
              <StaggerItem key={item.title} as="li">
                <article className="h-full rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6">
                  <h3 className="text-lg font-extrabold text-[#10243E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <VerifiedPlaceholderNote
            title="Detailed Truck Dimensions & Fleet Specifications"
            description="Exact vehicle count, box lengths (ft), interior cubic-foot capacities, and liftgate specifications are matched to each move's inventory and street clearance by our dispatch team."
            pendingItems={[
              "Box truck length & cubic-foot capacity chart (e.g., studio vs. 4-bedroom)",
              "Clearance height & liftgate specifications for commercial docks",
            ]}
          />
        </Container>
      </section>

      <CTASection
        align="center"
        overlayStyle="gradient"
        eyebrow="Right-Sized Truck & Crew"
        title="Let Us Match the Right"
        highlightedTitle="Truck to Your Move"
        description="Tell us your home or office size and neighborhood access, and our dispatch team will assign the right truck and crew."
        backgroundImage={{
          src: "/images/hero-boston-truck.jpg",
          alt: "ELA Moving truck ready for Greater Boston relocation",
        }}
        primaryAction={{
          label: `Call ${COMPANY_INFO.phoneDisplay}`,
          href: COMPANY_INFO.phoneHref,
          variant: "primary",
          icon: "phone",
        }}
        secondaryAction={{
          label: "Get a Free Estimate",
          href: "/contact/get-a-free-estimate",
          variant: "light",
          icon: "arrow",
        }}
      />
    </>
  );
}
