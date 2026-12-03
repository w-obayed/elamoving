import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import type { HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  SlideInReveal,
  TactileScale,
} from "@/components/common/MotionPrimitives";
import GreaterBostonMap, { type MapLocation } from "./GreaterBostonMap";

export interface CoverageMapSectionProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  locations?: MapLocation[];
}

export default function CoverageMapSection({
  id,
  headingTag: Heading = "h2",
  eyebrow = "Greater Boston Coverage",
  title = "Serving Greater Boston &",
  highlightedTitle = "Surrounding Areas",
  description = "Looking for a reliable moving company near you? ELA Moving proudly serves Boston, MA and nearby communities—from Cambridge, Somerville, and Brookline to Newton, Quincy, Wellesley, and beyond—with punctual, dependable local and long-distance service.",
  ctaLabel = "View Service Areas",
  ctaHref = "#service-areas",
  locations,
}: CoverageMapSectionProps) {
  const headingId = id ? `${id}-heading` : "coverage-map-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-white py-14 md:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <SlideInReveal direction="left" className="lg:col-span-5 space-y-5">
            <div>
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
            </div>

            <p className="text-base sm:text-[17px] leading-relaxed text-[#64748B]">
              {description}
            </p>

            {ctaLabel && ctaHref && (
              <div className="pt-2">
                <TactileScale className="inline-block">
                  <Link
                    href={ctaHref}
                    className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-full bg-[#F46B35] px-7 text-[15px] font-semibold text-white shadow-sm hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10243E] transition-colors"
                  >
                    <span>{ctaLabel}</span>
                    <span
                      className="h-4 w-px bg-white/35"
                      aria-hidden="true"
                    />
                    <ArrowRightIcon
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </TactileScale>
              </div>
            )}
          </SlideInReveal>

          <SlideInReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-7"
          >
            <GreaterBostonMap locations={locations} />
          </SlideInReveal>
        </div>
      </Container>
    </section>
  );
}
