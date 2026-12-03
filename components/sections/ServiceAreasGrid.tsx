import Link from "next/link";
import { ArrowRightIcon, MapPinIcon } from "@heroicons/react/24/solid";
import { SERVICE_AREAS, type HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export interface ServiceAreasGridProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  areas?: string[];
  extraAreaLabel?: string;
  extraAreaHref?: string;
}

export default function ServiceAreasGrid({
  id = "service-areas",
  headingTag: Heading = "h2",
  eyebrow = "Local Communities We Serve",
  title = "Our Service",
  highlightedTitle = "Areas",
  description = "Proudly serving Boston, MA and surrounding Greater Boston communities with reliable residential and commercial moving.",
  ctaLabel = "View All Service Areas",
  ctaHref = "/contact",
  areas = SERVICE_AREAS,
  extraAreaLabel = "Surrounding Areas",
  extraAreaHref = "/contact",
}: ServiceAreasGridProps) {
  const headingId = id ? `${id}-heading` : "service-areas-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-[#F5F7FA] py-12 md:py-16 lg:py-24 border-t border-[#E5E7EB] scroll-mt-24"
    >
      <Container>
        <FadeUpReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
            <Heading
              id={headingId}
              className="heading-section mt-4 font-extrabold uppercase text-[#10243E]"
            >
              {title}{" "}
              {highlightedTitle && (
                <span className="text-[#F46B35]">{highlightedTitle}</span>
              )}
            </Heading>
            <p className="mt-3 text-base text-[#64748B]">{description}</p>
          </div>

          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="inline-flex h-[50px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#10243E]/20 bg-white px-6 text-[15px] font-semibold text-[#10243E] hover:border-[#10243E] hover:bg-[#10243E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
            >
              <span>{ctaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </FadeUpReveal>

        <StaggerContainer
          as="ul"
          staggerDelay={0.025}
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-4"
        >
          {areas.map((city) => (
            <StaggerItem key={city} as="li">
              <Link
                href={`/contact?from=${encodeURIComponent(city)}`}
                aria-label={`Request a moving quote for ${city}`}
                className="group flex min-h-[44px] items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[#10243E] hover:border-[#F46B35] hover:text-[#F46B35] hover:shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-all"
              >
                <span className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <MapPinIcon
                    className="h-3.5 w-3.5 shrink-0 text-[#F46B35]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{city}</span>
                </span>
                <ArrowRightIcon
                  className="h-3.5 w-3.5 shrink-0 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#F46B35]"
                  aria-hidden="true"
                />
              </Link>
            </StaggerItem>
          ))}

          {extraAreaLabel && extraAreaHref && (
            <StaggerItem as="li">
              <Link
                href={extraAreaHref}
                className="group flex min-h-[44px] items-center justify-between rounded-lg border border-[#10243E] bg-[#10243E] px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#F46B35] hover:border-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
              >
                <span className="truncate">{extraAreaLabel}</span>
                <ArrowRightIcon
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </StaggerItem>
          )}
        </StaggerContainer>
      </Container>
    </section>
  );
}
