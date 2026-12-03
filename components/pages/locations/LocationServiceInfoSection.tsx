import Image from "next/image";
import type { HeadingTag } from "@/data/siteData";
import type { LocationServiceInfoConfig } from "@/data/locationsData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import VerifiedPlaceholderNote from "@/components/common/VerifiedPlaceholderNote";
import {
  SlideInReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export interface LocationServiceInfoSectionProps {
  id?: string;
  headingTag?: HeadingTag;
  localInfo: LocationServiceInfoConfig;
}

export default function LocationServiceInfoSection({
  id = "local-moving-info",
  headingTag: Heading = "h2",
  localInfo,
}: LocationServiceInfoSectionProps) {
  const headingId = `${id}-heading`;
  const hasConsiderations = Boolean(
    localInfo.considerations && localInfo.considerations.length > 0
  );

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-white py-14 md:py-20 lg:py-24 scroll-mt-24"
    >
      <Container className="space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <SlideInReveal direction="left" className="lg:col-span-6 space-y-5">
            {localInfo.eyebrow && (
              <SectionEyebrow>{localInfo.eyebrow}</SectionEyebrow>
            )}
            <Heading
              id={headingId}
              className="heading-section font-extrabold uppercase text-[#10243E]"
            >
              {localInfo.title}{" "}
              {localInfo.highlightedTitle && (
                <span className="text-[#F46B35]">
                  {localInfo.highlightedTitle}
                </span>
              )}
            </Heading>

            <div className="space-y-4">
              {localInfo.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] leading-relaxed text-[#64748B]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </SlideInReveal>

          <SlideInReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-6"
          >
            <figure className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl chamfer-tr border border-[#E5E7EB] bg-[#10243E] shadow-xl">
              <Image
                src={localInfo.image.src}
                alt={localInfo.image.alt}
                title={localInfo.image.title}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </figure>
          </SlideInReveal>
        </div>

        {localInfo.placeholderNotice && (
          <VerifiedPlaceholderNote {...localInfo.placeholderNotice} />
        )}

        {hasConsiderations && localInfo.considerations && (
          <div className="border-t border-[#E5E7EB] pt-12">
            {localInfo.considerationsHeading && (
              <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#10243E] mb-6">
                {localInfo.considerationsHeading}
              </h3>
            )}
            <StaggerContainer
              as="ul"
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {localInfo.considerations.map((item) => {
                const CardHeading = localInfo.considerationsHeading
                  ? "h4"
                  : "h3";
                return (
                  <StaggerItem key={item.title} as="li">
                    <article className="h-full rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6">
                      <CardHeading className="text-base sm:text-lg font-extrabold text-[#10243E]">
                        {item.title}
                      </CardHeading>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        )}
      </Container>
    </section>
  );
}
