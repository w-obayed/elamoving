import Image from "next/image";
import { COMPANY_INFO } from "@/data/siteData";
import {
  PHOTO_GALLERY_ITEMS,
  buildAboutSubpageJsonLd,
} from "@/data/aboutData";
import Container from "@/components/common/Container";
import JsonLd from "@/components/common/JsonLd";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import {
  InnerPageHero,
  VideoShowcaseSection,
  CTASection,
} from "@/components/sections";

export default function PhotoGallerySections() {
  const jsonLd = buildAboutSubpageJsonLd(
    "ELA Moving Boston Photo Gallery",
    "/about/photo-gallery",
    "Photos of ELA Moving Boston's branded moving fleet, commercial office relocations, uniformed crew attire, and packing supplies."
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/#about" },
          { label: "Photo Gallery" },
        ]}
        title="ELA Moving"
        highlightedTitle="Photo Gallery"
        description="A real look at our Greater Boston moving trucks, commercial-grade packing materials, office relocations, and uniformed crew gear."
      />

      <section
        aria-labelledby="fleet-gallery-heading"
        className="bg-white py-14 md:py-20 lg:py-24"
      >
        <Container>
          <FadeUpReveal className="max-w-2xl">
            <SectionEyebrow>Real Trucks, Gear &amp; Supplies</SectionEyebrow>
            <h2
              id="fleet-gallery-heading"
              className="heading-section mt-4 font-extrabold uppercase text-[#10243E]"
            >
              Our Fleet &amp; Crew{" "}
              <span className="text-[#F46B35]">At Work</span>
            </h2>
            <p className="mt-3 text-base text-[#64748B] leading-relaxed">
              Every photograph below shows authentic ELA Moving trucks, custom
              packing tape, commercial moving cartons, and crew uniforms serving
              Greater Boston.
            </p>
          </FadeUpReveal>

          <StaggerContainer
            as="ul"
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {PHOTO_GALLERY_ITEMS.map((photo) => (
              <StaggerItem key={photo.id} as="li" hoverLift>
                <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] shadow-xs hover:shadow-lg transition-all duration-300">
                  <div className="relative aspect-[4/3] w-full overflow-hidden chamfer-tr bg-[#10243E]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                      className={
                        photo.category === "Crew"
                          ? "object-contain bg-white p-3 transition-transform duration-500 group-hover:scale-105"
                          : "object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#10243E]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {photo.category}
                    </span>
                  </div>
                  <figcaption className="flex-1 p-5 text-sm leading-relaxed text-[#64748B]">
                    {photo.caption}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      <VideoShowcaseSection />

      <CTASection
        align="center"
        overlayStyle="gradient"
        eyebrow="Book Our Boston Crew"
        title="Ready to Schedule"
        highlightedTitle="Your Move?"
        description="Put our clean trucks, commercial packing supplies, and trained Boston movers to work on your upcoming relocation."
        backgroundImage={{
          src: "/images/ELA Moving Truck on Suburban Street.png",
          alt: "ELA Moving truck parked on a Greater Boston suburban street",
        }}
        primaryAction={{
          label: `Call ${COMPANY_INFO.phoneDisplay}`,
          href: COMPANY_INFO.phoneHref,
          variant: "primary",
          icon: "phone",
        }}
        secondaryAction={{
          label: "Request Free Estimate",
          href: "/contact/get-a-free-estimate",
          variant: "light",
          icon: "arrow",
        }}
      />
    </>
  );
}
