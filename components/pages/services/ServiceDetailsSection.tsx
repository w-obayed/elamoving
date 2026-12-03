import Image from "next/image";
import Link from "next/link";
import { CheckCircleIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import type { HeadingTag } from "@/data/siteData";
import type { ServiceDetailsConfig } from "@/data/servicesData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import VerifiedPlaceholderNote from "@/components/common/VerifiedPlaceholderNote";
import {
  FadeUpReveal,
  SlideInReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export interface ServiceDetailsSectionProps {
  id?: string;
  headingTag?: HeadingTag;
  details: ServiceDetailsConfig;
}

export default function ServiceDetailsSection({
  id = "service-details",
  headingTag: Heading = "h2",
  details,
}: ServiceDetailsSectionProps) {
  const headingId = `${id}-heading`;
  const hasOptions = Boolean(details.options && details.options.length > 0);

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-white py-14 md:py-20 lg:py-24 scroll-mt-24"
    >
      <Container className="space-y-16">
        {/* Service Introduction & Detailed Deliverables Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <SlideInReveal direction="left" className="lg:col-span-6 space-y-5">
            {details.eyebrow && (
              <SectionEyebrow>{details.eyebrow}</SectionEyebrow>
            )}
            <Heading
              id={headingId}
              className="heading-section font-extrabold uppercase text-[#10243E]"
            >
              {details.introTitle}{" "}
              {details.introHighlightedTitle && (
                <span className="text-[#F46B35]">
                  {details.introHighlightedTitle}
                </span>
              )}
            </Heading>

            <div className="space-y-4">
              {details.introParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] leading-relaxed text-[#64748B]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {details.includedItems && details.includedItems.length > 0 && (
              <div className="pt-2">
                {details.includedHeading && (
                  <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#10243E] mb-3">
                    {details.includedHeading}
                  </h3>
                )}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {details.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircleIcon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#F46B35]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-[#10243E]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </SlideInReveal>

          <SlideInReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-6"
          >
            <figure className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl chamfer-tr border border-[#E5E7EB] bg-[#10243E] shadow-xl">
              <Image
                src={details.image.src}
                alt={details.image.alt}
                title={details.image.title}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </figure>
          </SlideInReveal>
        </div>

        {/* Clearly Identified Business Information Placeholder (When Applicable) */}
        {details.placeholderNotice && (
          <VerifiedPlaceholderNote {...details.placeholderNotice} />
        )}

        {/* Relevant Service Options (Optional — rendered only when configured) */}
        {hasOptions && details.options && (
          <div className="border-t border-[#E5E7EB] pt-14">
            <FadeUpReveal className="max-w-2xl">
              {details.optionsEyebrow && (
                <SectionEyebrow>{details.optionsEyebrow}</SectionEyebrow>
              )}
              {details.optionsTitle && (
                <h2 className="heading-section mt-4 font-extrabold uppercase text-[#10243E]">
                  {details.optionsTitle}{" "}
                  {details.optionsHighlightedTitle && (
                    <span className="text-[#F46B35]">
                      {details.optionsHighlightedTitle}
                    </span>
                  )}
                </h2>
              )}
              {details.optionsDescription && (
                <p className="mt-3 text-base text-[#64748B] leading-relaxed">
                  {details.optionsDescription}
                </p>
              )}
            </FadeUpReveal>

            <StaggerContainer
              as="ul"
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {details.options.map((opt) => (
                <StaggerItem key={opt.title} as="li">
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6 sm:p-7">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#10243E]">
                        {opt.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {opt.description}
                      </p>
                    </div>
                    {opt.href && (
                      <Link
                        href={opt.href}
                        className="mt-5 inline-flex items-center gap-1.5 rounded text-sm font-bold text-[#F46B35] hover:text-[#10243E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                      >
                        <span>{opt.ctaLabel ?? "Request Estimate"}</span>
                        <ArrowRightIcon
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </Container>
    </section>
  );
}
