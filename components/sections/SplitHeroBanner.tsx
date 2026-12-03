import Image from "next/image";
import Link from "next/link";
import {
  CheckCircleIcon,
  ArrowRightIcon,
  PhoneIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/solid";
import {
  COMPANY_INFO,
  HERO_HIGHLIGHTS,
  type HeadingTag,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  HeroBackdropMotion,
  TactileScale,
} from "@/components/common/MotionPrimitives";
import type { BreadcrumbItem } from "./InnerPageHero";

export interface SplitHeroChecklistItem {
  title: string;
  description: string;
}

export interface SplitHeroBannerProps {
  headingTag?: HeadingTag;
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
  title?: string;
  highlightedPill?: string;
  description?: string;
  highlights?: SplitHeroChecklistItem[];
  imageSrc?: string;
  imageAlt?: string;
  imageTitle?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  phoneLabel?: string;
  phoneHref?: string;
}

const DEFAULT_SPLIT_HERO_HIGHLIGHTS: SplitHeroChecklistItem[] = [
  {
    title: HERO_HIGHLIGHTS[0],
    description:
      "Trained, uniformed Boston movers handling every room with care.",
  },
  {
    title: HERO_HIGHLIGHTS[1],
    description:
      "Commercial-grade packing supplies and climate-controlled storage.",
  },
  {
    title: HERO_HIGHLIGHTS[2],
    description:
      "Dependable scheduling across Greater Boston and interstate routes.",
  },
];

export default function SplitHeroBanner({
  headingTag: Heading = "h1",
  breadcrumbs = [],
  eyebrow = COMPANY_INFO.tagline,
  title = "Professional Moving Services",
  highlightedPill = "You Can Rely On",
  description = "Residential and commercial moving, packing, and storage solutions delivered with the care, experience, and reliability Greater Boston families and businesses expect.",
  highlights = DEFAULT_SPLIT_HERO_HIGHLIGHTS,
  imageSrc = "/images/ELA Moving Truck on Suburban Street.png",
  imageAlt = "ELA Moving Boston branded box truck parked on a sunny suburban street in Greater Boston, MA",
  imageTitle = "ELA Moving Greater Boston Moving Truck",
  primaryCtaLabel = "Free Moving Estimate",
  primaryCtaHref = "/contact",
  phoneLabel = COMPANY_INFO.phoneDisplay,
  phoneHref = COMPANY_INFO.phoneHref,
}: SplitHeroBannerProps) {
  return (
    <section
      aria-labelledby="split-hero-heading"
      className="relative overflow-hidden bg-[#10243E]"
    >
      <HeroBackdropMotion className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          title={imageTitle}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[76%_center] sm:object-[72%_center] lg:object-center"
        />
      </HeroBackdropMotion>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#10243E]/98 via-[#10243E]/82 to-[#10243E]/22 lg:from-[#10243E]/96 lg:via-[#10243E]/68 lg:to-[#10243E]/10"
      />

      <Container className="relative py-10 md:py-14 lg:py-16 xl:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-300">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li
                    key={`${crumb.label}-${idx}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="rounded hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className={
                          isLast ? "text-[#F46B35]" : "text-slate-300"
                        }
                      >
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && (
                      <ChevronRightIcon
                        className="h-3.5 w-3.5 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 text-white">
            {eyebrow && <SectionEyebrow dark>{eyebrow}</SectionEyebrow>}

            <Heading
              id="split-hero-heading"
              className="heading-hero mt-4 font-extrabold uppercase text-white tracking-tight"
            >
              {title}{" "}
              {highlightedPill && (
                <span className="mt-2 inline-block rounded-xl bg-[#F46B35] px-4 py-1 text-white shadow-lg">
                  {highlightedPill}
                </span>
              )}
            </Heading>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200">
              {description}
            </p>

            {highlights.length > 0 && (
              <ul className="mt-5 space-y-3 max-w-lg">
                {highlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircleIcon
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#F46B35]"
                      aria-hidden="true"
                    />
                    <div className="leading-snug">
                      <strong className="block text-[15px] sm:text-base font-semibold text-white">
                        {item.title}
                      </strong>
                      <p className="mt-0.5 text-sm text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3.5 sm:gap-4">
              <TactileScale className="w-full xs:w-auto">
                <Link
                  href={primaryCtaHref}
                  className="group inline-flex h-[52px] w-full xs:w-auto items-center justify-center gap-3 rounded-full bg-[#F46B35] px-7 text-[15px] sm:text-base font-semibold text-white shadow-lg hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                >
                  <span>{primaryCtaLabel}</span>
                  <span className="h-4 w-px bg-white/35" aria-hidden="true" />
                  <ArrowRightIcon
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </TactileScale>

              <a
                href={phoneHref}
                aria-label={`Call ELA Moving at ${phoneLabel}`}
                className="inline-flex h-[52px] w-full xs:w-auto items-center justify-center gap-2.5 rounded-full border border-white/30 bg-[#10243E]/45 backdrop-blur-xs px-6 text-[15px] font-semibold text-white hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
              >
                <PhoneIcon
                  className="h-4 w-4 text-[#F46B35]"
                  aria-hidden="true"
                />
                <span>{phoneLabel}</span>
              </a>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
