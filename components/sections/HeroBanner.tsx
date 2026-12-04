import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Phone,
  Truck,
  Package,
  Warehouse,
  CalendarCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { COMPANY_INFO, type HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";

export interface HeroFeatureItem {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  href?: string;
}

export interface HeroAction {
  label: string;
  href: string;
  ariaLabel?: string;
}

export interface HeroBannerProps {
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  primaryCta?: HeroAction;
  secondaryCta?: HeroAction;
  features?: HeroFeatureItem[];
  showFeaturesBar?: boolean;
}

export const DEFAULT_HERO_FEATURES: HeroFeatureItem[] = [
  {
    icon: Truck,
    title: "Residential &",
    subtitle: "Commercial Moving",
    href: "#services",
  },
  {
    icon: Package,
    title: "Professional",
    subtitle: "Packing Services",
    href: "/contact?service=Packing+Services",
  },
  {
    icon: Warehouse,
    title: "Secure",
    subtitle: "Storage Options",
    href: "/contact?service=Storage+Services",
  },
  {
    icon: CalendarCheck,
    title: "Reliable",
    subtitle: "& On-Time",
    href: "#about",
  },
  {
    icon: UsersRound,
    title: "Experienced",
    subtitle: "Moving Team",
    href: "#reviews",
  },
];

export default function HeroBanner({
  headingTag: Heading = "h1",
  eyebrow = "Your Trusted Moving Partner",
  title = "Moving Made Simple.",
  highlightedTitle = "Every Mile, Every Move.",
  description = "Professional residential and commercial moving services designed to make your relocation smooth, efficient, and stress-free. Move forward with ELA Moving.",
  imageSrc = "/images/ELA Moving Truck on Suburban Street.png",
  imageAlt = "ELA Moving Boston branded moving truck parked on a Greater Boston residential street",
  primaryCta = { label: "Get a Free Estimate", href: "/contact" },
  secondaryCta = {
    label: COMPANY_INFO.phoneDisplay,
    href: COMPANY_INFO.phoneHref,
    ariaLabel: `Call ELA Moving at ${COMPANY_INFO.phoneDisplay}`,
  },
  features = DEFAULT_HERO_FEATURES,
  showFeaturesBar = true,
}: HeroBannerProps) {
  const isInternalPrimary =
    primaryCta.href.startsWith("/") || primaryCta.href.startsWith("#");

  return (
    <section
      aria-labelledby="hero-banner-heading"
      className="relative w-full overflow-hidden"
    >
      {/* HERO BANNER */}
      <div className="relative isolate flex min-h-[650px] items-end md:min-h-[480px] md:items-center lg:min-h-[500px] xl:min-h-[33.3vw]">
        {/* BACKGROUND IMAGE */}
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[75%_center] md:object-center"
        />

        {/* DESKTOP GRADIENT OVERLAY */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(3,20,48,0.85) 0%, rgba(3,20,48,0.60) 24%, rgba(3,20,48,0.15) 45%, transparent 60%)",
          }}
        />

        {/* MOBILE GRADIENT OVERLAY */}
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(0deg, rgba(3,20,48,0.98) 0%, rgba(3,20,48,0.75) 35%, transparent 85%)",
          }}
        />

        {/* CONTENT CONTAINER */}
        <Container className="relative z-10 py-12">
          <div className="w-full md:w-[55%]">
            {/* SUBHEADING */}
            {eyebrow && (
              <p className="mb-5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[3px] w-8 shrink-0 bg-[#FF8200]"
                />
                <span className="text-xs font-bold uppercase tracking-wide text-white sm:text-sm lg:text-lg">
                  {eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-[3px] w-14 bg-[#FF8200] xl:block"
                />
              </p>
            )}

            {/* MAIN HEADING */}
            <Heading
              id="hero-banner-heading"
              className="text-[36px] font-extrabold italic leading-[1.05] tracking-[-1.5px] text-white sm:text-[44px] md:text-[40px] lg:text-[48px] xl:text-[clamp(48px,3.9vw,80px)]"
            >
              <span className="block">{title}</span>
              {highlightedTitle && (
                <span className="mt-1 block text-[#FF8200]">
                  {highlightedTitle}
                </span>
              )}
            </Heading>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-[620px] text-base font-medium leading-[1.6] text-white/95 lg:text-lg xl:text-xl">
              {description}
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              {isInternalPrimary ? (
                <Link
                  href={primaryCta.href}
                  aria-label={primaryCta.ariaLabel}
                  className="group inline-flex min-h-[56px] items-center justify-center gap-4 rounded-[12px] bg-[#FF7900] px-7 py-4 text-base font-bold text-white shadow-lg transition-all duration-300 hover:bg-[#E96900] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#031430]"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight
                    size={22}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <a
                  href={primaryCta.href}
                  aria-label={primaryCta.ariaLabel}
                  className="group inline-flex min-h-[56px] items-center justify-center gap-4 rounded-[12px] bg-[#FF7900] px-7 py-4 text-base font-bold text-white shadow-lg transition-all duration-300 hover:bg-[#E96900] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#031430]"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight
                    size={22}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              )}

              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  aria-label={secondaryCta.ariaLabel}
                  className="inline-flex min-h-[56px] items-center justify-center gap-3 rounded-[12px] border-2 border-white bg-[#031430]/40 px-6 py-4 text-base font-bold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-[#031430] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8200] focus-visible:ring-offset-2 focus-visible:ring-offset-[#031430]"
                >
                  <Phone size={22} fill="currentColor" aria-hidden="true" />
                  <span>{secondaryCta.label}</span>
                </a>
              )}
            </div>
          </div>
        </Container>
      </div>

      {/* BOTTOM FEATURE BAR */}
      {showFeaturesBar && features.length > 0 && (
        <div
          className="relative"
          style={{
            background:
              "linear-gradient(90deg, #03142E 0%, #08264B 50%, #03142E 100%)",
          }}
        >
          <Container className="py-3 lg:py-6">
            <ul
              aria-label="Key Moving Capabilities"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const borderClasses =
                  index !== features.length - 1
                    ? "border-b border-white/15 lg:border-b-0 lg:border-r lg:border-white/40"
                    : "";

                const content = (
                  <>
                    <Icon
                      size={48}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#FF8200]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold leading-[1.4] text-white xl:text-base">
                      <span className="block">{feature.title}</span>
                      <span className="block">{feature.subtitle}</span>
                    </span>
                  </>
                );

                return (
                  <li
                    key={`${feature.title}-${feature.subtitle}`}
                    className={borderClasses}
                  >
                    {feature.href ? (
                      <Link
                        href={feature.href}
                        className="flex items-center gap-4 px-4 py-4 lg:justify-center lg:py-0 rounded transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8200]"
                      >
                        {content}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-4 px-4 py-4 lg:justify-center lg:py-0">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Container>
        </div>
      )}
    </section>
  );
}
