import Link from "next/link";
import { ArrowRightIcon, MapPinIcon } from "@heroicons/react/24/solid";
import type { HeadingTag, InternalLinkCardItem } from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export interface RelatedLinksSectionProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title: string;
  highlightedTitle?: string;
  description?: string;
  servicesHeading?: string;
  services?: InternalLinkCardItem[];
  areasHeading?: string;
  serviceAreas?: string[];
  backgroundVariant?: "white" | "light";
}

export default function RelatedLinksSection({
  id,
  headingTag: Heading = "h2",
  eyebrow = "Explore More Moving Solutions",
  title,
  highlightedTitle,
  description,
  servicesHeading = "Related Moving Services",
  services = [],
  areasHeading = "Greater Boston Communities We Serve",
  serviceAreas = [],
  backgroundVariant = "light",
}: RelatedLinksSectionProps) {
  if (services.length === 0 && serviceAreas.length === 0) return null;

  const headingId = id ? `${id}-heading` : "related-links-heading";
  const bgClass =
    backgroundVariant === "light"
      ? "bg-[#F5F7FA] border-t border-[#E5E7EB]"
      : "bg-white border-t border-[#E5E7EB]";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${bgClass} py-14 md:py-18 lg:py-22`}
    >
      <Container className="space-y-12">
        <FadeUpReveal className="max-w-2xl">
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
          {description && (
            <p className="mt-3 text-base text-[#64748B] leading-relaxed">
              {description}
            </p>
          )}
        </FadeUpReveal>

        {services.length > 0 && (
          <nav aria-labelledby={`${headingId}-services`}>
            <h3
              id={`${headingId}-services`}
              className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#10243E]"
            >
              {servicesHeading}
            </h3>
            <StaggerContainer
              as="ul"
              className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {services.map((svc) => (
                <StaggerItem key={svc.label} as="li">
                  <Link
                    href={svc.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 hover:border-[#F46B35] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-all"
                  >
                    <div>
                      <span className="flex items-center justify-between gap-2 text-base font-extrabold text-[#10243E] group-hover:text-[#F46B35] transition-colors">
                        <span>{svc.label}</span>
                        <ArrowRightIcon
                          className="h-4 w-4 shrink-0 text-[#F46B35] transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      {svc.description && (
                        <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                          {svc.description}
                        </p>
                      )}
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </nav>
        )}

        {serviceAreas.length > 0 && (
          <nav aria-labelledby={`${headingId}-areas`}>
            <h3
              id={`${headingId}-areas`}
              className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#10243E]"
            >
              {areasHeading}
            </h3>
            <StaggerContainer
              as="ul"
              staggerDelay={0.025}
              className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-4"
            >
              {serviceAreas.map((city) => (
                <StaggerItem key={city} as="li">
                  <Link
                    href={`/contact?from=${encodeURIComponent(city)}`}
                    aria-label={`Moving services in ${city}`}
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
            </StaggerContainer>
          </nav>
        )}
      </Container>
    </section>
  );
}
