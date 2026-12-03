import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircleIcon,
  ShieldCheckIcon,
  StarIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/solid";
import {
  COMPANY_INFO,
  CUSTOMER_REVIEWS,
  HERO_HIGHLIGHTS,
  MOVING_SERVICES,
  REAL_ESTATE_PARTNERS,
  SERVICE_AREAS,
  WHY_CHOOSE_ITEMS,
  type RealEstatePartner,
} from "@/data/siteData";
import VideoFacade, { WatchVideoButton } from "@/components/VideoFacade";
import TestimonialSlider from "@/components/TestimonialSlider";
import GreaterBostonMap from "@/components/GreaterBostonMap";
import ServicesShowcase from "@/components/ServicesShowcase";
import {
  FadeUpReveal,
  SlideInReveal,
  HeroBackdropMotion,
  StaggerContainer,
  StaggerItem,
  TactileScale,
  AnimatedCounter,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title:
    "ELA Moving Boston | Professional Moving Services in Greater Boston, MA",
  description:
    "Boston's trusted moving company for residential moves, commercial office relocations, full-service packing, storage, and piano moving. Serving Boston, Cambridge, Newton, Brookline & 19+ towns. Call 781-ELA-2203.",
  alternates: {
    canonical: "/",
  },
};

function SectionEyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${
        dark
          ? "border-[#F46B35]/60 bg-[#F46B35]/15 text-[#F46B35]"
          : "border-[#F46B35]/40 bg-[#F46B35]/8 text-[#F46B35]"
      }`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#F46B35]"
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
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

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["MovingCompany", "LocalBusiness"],
    name: COMPANY_INFO.name,
    url: COMPANY_INFO.siteUrl,
    telephone: COMPANY_INFO.phoneRaw,
    email: COMPANY_INFO.email,
    priceRange: "$$",
    image: `${COMPANY_INFO.siteUrl}/images/hero-boston-truck.jpg`,
    description:
      "Licensed and insured residential and commercial moving company serving Greater Boston, MA and surrounding communities.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Boston",
      addressRegion: "MA",
      postalCode: "02116",
      addressCountry: "US",
    },
    areaServed: SERVICE_AREAS.map((city) => ({
      "@type": "City",
      name: city,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "20:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "118",
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. LOGINET-STYLE GRADIENT-BLENDED HERO SECTION */}
      <section className="relative overflow-hidden bg-[#10243E]">
        <HeroBackdropMotion className="absolute inset-0">
          <Image
            src="/images/ELA Moving Truck on Suburban Street.png"
            alt="ELA Moving Boston branded box truck parked on a sunny suburban street in Greater Boston, MA"
            title="ELA Moving Greater Boston Moving Truck"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[76%_center] sm:object-[72%_center] lg:object-center"
          />
        </HeroBackdropMotion>

        {/* Smooth horizontal gradient fade from solid navy left into clear vehicle right */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#10243E]/98 via-[#10243E]/82 to-[#10243E]/22 lg:from-[#10243E]/96 lg:via-[#10243E]/68 lg:to-[#10243E]/10" />

        <div className="relative mx-auto max-w-[1440px] px-4 py-10 sm:px-6 md:py-14 lg:px-10 xl:px-12 lg:py-16 xl:py-20">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Hero Left Content — Immediately visible above the fold (no opacity-0 hydration delay) */}
            <div className="lg:col-span-6 text-white">
              <SectionEyebrow dark>{COMPANY_INFO.tagline}</SectionEyebrow>

              {/* Loginet Signature Uppercase Display H1 with Solid Orange Keyword Pill */}
              <h1 className="heading-hero mt-4 font-extrabold uppercase text-white tracking-tight">
                Professional Moving Services{" "}
                <span className="mt-2 inline-block rounded-xl bg-[#F46B35] px-4 py-1 text-white shadow-lg">
                  You Can Rely On
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200">
                Residential and commercial moving, packing, and storage
                solutions delivered with the care, experience, and reliability
                Greater Boston families and businesses expect.
              </p>

              {/* Vertical Editorial Feature List */}
              <ul className="mt-5 space-y-3 max-w-lg">
                {[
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
                ].map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3"
                  >
                    <CheckCircleIcon
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#F46B35]"
                      aria-hidden="true"
                    />
                    <div className="leading-snug">
                      <div className="text-[15px] sm:text-base font-semibold text-white">
                        {item.title}
                      </div>
                      <p className="mt-0.5 text-sm text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Loginet Pill CTAs */}
              <div className="mt-7 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3.5 sm:gap-4">
                <TactileScale className="w-full xs:w-auto">
                  <Link
                    href="#contact-section"
                    className="group inline-flex h-[52px] w-full xs:w-auto items-center justify-center gap-3 rounded-full bg-[#F46B35] px-7 text-[15px] sm:text-base font-semibold text-white shadow-lg hover:bg-[#E05A24] transition-colors"
                  >
                    <span>Free Moving Estimate</span>
                    <span className="h-4 w-px bg-white/35" aria-hidden="true" />
                    <ArrowRightIcon
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </TactileScale>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex h-[52px] w-full xs:w-auto items-center justify-center gap-2.5 rounded-full border border-white/30 bg-[#10243E]/45 backdrop-blur-xs px-6 text-[15px] font-semibold text-white hover:bg-white/15 transition-colors"
                >
                  <PhoneIcon
                    className="h-4 w-4 text-[#F46B35]"
                    aria-hidden="true"
                  />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Column stays open over the real moving truck */}
            <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 2. LOGINET OVERVIEW — MIRRORED CHAMFERED PHOTOS + 3 ALTERNATING COUNTER TILES */}
      <section className="bg-white py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
            {/* Left Mirrored Chamfered Photo */}
            <SlideInReveal direction="left" className="lg:col-span-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl chamfer-tr bg-[#10243E] shadow-md border border-[#E5E7EB]">
                <Image
                  src="/images/photo_6077715127613462543_w.jpg"
                  alt="ELA Moving Boston commercial box truck serving Greater Boston"
                  title="ELA Moving Greater Boston Fleet"
                  fill
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </SlideInReveal>

            {/* Center Two-Tone Uppercase Display Statement */}
            <FadeUpReveal className="lg:col-span-6 text-center space-y-4">
              <SectionEyebrow>Boston&apos;s Trusted Moving Company</SectionEyebrow>
              <h2 className="heading-section font-extrabold uppercase text-[#10243E]">
                Dependable Moving{" "}
                <span className="text-[#F46B35]">Across Greater Boston</span>
              </h2>
              <p className="mx-auto max-w-xl text-base text-[#64748B] leading-relaxed">
                Whether you&apos;re relocating a home, apartment, corporate
                office, or specialty piano, our uniformed local crews deliver
                on-time, damage-free results from start to finish.
              </p>
            </FadeUpReveal>

            {/* Right Mirrored Chamfered Photo */}
            <SlideInReveal direction="right" className="lg:col-span-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl chamfer-tl bg-[#F5F7FA] shadow-md border border-[#E5E7EB]">
                <Image
                  src="/images/photo_6077715127613462549_w.jpg"
                  alt="ELA Moving uniformed residential and commercial moving crew jersey"
                  title="ELA Moving Uniformed Crew"
                  fill
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-contain p-2 bg-white transition-transform duration-500 hover:scale-105"
                />
              </div>
            </SlideInReveal>
          </div>

          {/* 3 Alternating Navy / Orange / Navy Chamfered Animated Counter Blocks */}
          <StaggerContainer className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
            <StaggerItem>
              <div className="chamfer-tl rounded-2xl bg-[#10243E] p-7 text-white flex items-center justify-between gap-4 shadow-md">
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white">
                    <AnimatedCounter target={5.0} decimals={1} suffix="★" />
                  </div>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
                    Google Customer Rating
                  </p>
                </div>
                <StarIcon
                  className="h-10 w-10 shrink-0 text-[#F46B35]"
                  aria-hidden="true"
                />
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="chamfer-both-top rounded-2xl bg-[#F46B35] p-7 text-white flex items-center justify-between gap-4 shadow-md">
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white">
                    <AnimatedCounter target={100} suffix="+" />
                  </div>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-white/90">
                    Verified Customer Reviews
                  </p>
                </div>
                <CheckBadgeIcon
                  className="h-10 w-10 shrink-0 text-white"
                  aria-hidden="true"
                />
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="chamfer-tr rounded-2xl bg-[#10243E] p-7 text-white flex items-center justify-between gap-4 shadow-md">
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white">
                    <AnimatedCounter target={19} suffix="+" />
                  </div>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
                    Greater Boston Cities Served
                  </p>
                </div>
                <MapPinIcon
                  className="h-10 w-10 shrink-0 text-[#F46B35]"
                  aria-hidden="true"
                />
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 3. LOGINET STAGGERED STAIRCASE FEATURES (WHY CHOOSE US) */}
      <section className="bg-[#F5F7FA] py-14 md:py-20 lg:py-24 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUpReveal className="mx-auto max-w-2xl text-center">
            <SectionEyebrow>Why Choose ELA Moving</SectionEyebrow>
            <h2 className="heading-section mt-4 font-extrabold uppercase text-[#10243E]">
              Moving Made Simple.{" "}
              <span className="text-[#F46B35]">Service You Can Trust.</span>
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Every relocation is backed by punctual local crews, careful
              furniture protection, and clear communication.
            </p>
          </FadeUpReveal>

          {/* 3 Staggered Staircase Cards (Loginet Core Features Grid) */}
          <StaggerContainer className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {[
              {
                item: WHY_CHOOSE_ITEMS[0],
                image: "/images/hero-boston-truck.jpg",
                alt: "ELA Moving locally owned Greater Boston moving truck",
                offset: "lg:mt-0",
              },
              {
                item: WHY_CHOOSE_ITEMS[2],
                image: "/images/photo_6077715127613462548_w.jpg",
                alt: "ELA Moving branded heavy-duty packing tape for safe handling",
                offset: "lg:mt-8",
              },
              {
                item: WHY_CHOOSE_ITEMS[3],
                image: "/images/service-commercial.jpg",
                alt: "Organized commercial office moving boxes packed by ELA Moving",
                offset: "lg:mt-16",
              },
            ].map(({ item, image, alt, offset }) => (
              <StaggerItem key={item.id} hoverLift className={offset}>
                <article className="group overflow-hidden rounded-2xl bg-white border border-[#E5E7EB] shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[16/10] w-full overflow-hidden chamfer-tr bg-[#10243E]">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#F46B35] px-3 py-1 text-xs font-extrabold text-white shadow">
                      {item.number}
                    </span>
                  </div>
                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl font-extrabold text-[#10243E]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Remaining 2 Verified Feature Bars (Preserving all 5 Why Choose Us items) */}
          <StaggerContainer className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[WHY_CHOOSE_ITEMS[1], WHY_CHOOSE_ITEMS[4]].map((item) => (
              <StaggerItem key={item.id}>
                <div className="flex items-start gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10243E] text-sm font-extrabold text-[#F46B35]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#10243E]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. LOGINET INTERACTIVE SPLIT SERVICE SHOWCASE (#services) */}
      <section
        id="services"
        className="bg-white py-16 md:py-20 lg:py-24 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUpReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <SectionEyebrow>Our Moving Services</SectionEyebrow>
              <h2 className="heading-section mt-4 font-extrabold uppercase text-[#10243E]">
                Complete Moving{" "}
                <span className="text-[#F46B35]">Solutions</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#64748B] leading-relaxed">
              Explore our five specialized residential, commercial, packing,
              storage, and piano moving services across Greater Boston.
            </p>
          </FadeUpReveal>

          <ServicesShowcase services={MOVING_SERVICES} />
        </div>
      </section>

      {/* 5. LOGINET MULTI-LAYER OVERLAPPING DARK NAVY COLLAGE (#about) */}
      <section id="about" className="bg-white py-6 sm:py-10 lg:py-14 scroll-mt-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="relative overflow-hidden rounded-[28px] bg-[#10243E] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 text-white shadow-2xl">
            {/* Ghosted Low-Opacity Silhouette Background */}
            <div className="pointer-events-none absolute inset-0 opacity-12">
              <Image
                src="/images/hero-boston-truck.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <SlideInReveal
                direction="left"
                className="lg:col-span-6 space-y-5"
              >
                <SectionEyebrow dark>About ELA Moving</SectionEyebrow>
                <h2 className="heading-section font-extrabold uppercase text-white">
                  We Are Your Local{" "}
                  <span className="text-[#F46B35]">Moving Experts</span>
                </h2>
                <p className="text-base leading-relaxed text-slate-200">
                  ELA Moving is a professional moving company serving Boston, MA
                  and the surrounding communities. Whether you&apos;re moving a
                  home, apartment, office, or specialty item, our experienced
                  team delivers a smooth, efficient, and stress-free experience
                  from start to finish.
                </p>
                <ul className="space-y-2.5 pt-1">
                  {[
                    "Careful handling for homes, apartments, condos & offices",
                    "Experienced Greater Boston crews who know local streets",
                    "Transparent scheduling and attentive service start to finish",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircleIcon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#F46B35]"
                        aria-hidden="true"
                      />
                      <span className="text-sm sm:text-[15px] font-medium text-white">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3">
                  <TactileScale className="inline-block">
                    <Link
                      href="/contact"
                      className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-full bg-[#F46B35] px-7 text-[15px] font-semibold text-white shadow-lg hover:bg-[#E05A24] transition-colors"
                    >
                      <span>Learn More About Us</span>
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
              </SlideInReveal>

              {/* Right Foreground Chamfered Photo + Overhanging Orange Credential Card */}
              <SlideInReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-6"
              >
                <div className="relative pb-6 sm:pb-8">
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl chamfer-tr border-2 border-white/15 bg-[#173254] shadow-2xl">
                    <Image
                      src="/images/photo_6077715127613462543_w.jpg"
                      alt="ELA Moving Boston branded moving truck serving Greater Boston communities"
                      title="ELA Moving Fleet"
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>

                  {/* Overhanging Vibrant Orange Verified Credential Card */}
                  <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:left-6 z-20 rounded-xl bg-[#F46B35] px-6 py-4 text-white shadow-xl inline-flex items-center gap-3.5">
                    <ShieldCheckIcon
                      className="h-8 w-8 shrink-0 text-white"
                      aria-hidden="true"
                    />
                    <div className="leading-tight">
                      <div className="text-sm font-extrabold uppercase tracking-wide">
                        Licensed &amp; Insured
                      </div>
                      <div className="text-xs text-white/90 mt-0.5">
                        {COMPANY_INFO.usdot} &bull; {COMPANY_INFO.mcNumber}
                      </div>
                    </div>
                  </div>
                </div>
              </SlideInReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LOGINET 3-STEP OVERLAPPING PROCESS / COMPANY COMMITMENT */}
      <section className="bg-[#F5F7FA] py-16 md:py-20 lg:py-24 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUpReveal className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Our Commitment</SectionEyebrow>
            <h2 className="heading-section mt-4 font-extrabold uppercase text-[#10243E]">
              More Than Moving.{" "}
              <span className="text-[#F46B35]">
                We&apos;re Moving What Matters.
              </span>
            </h2>
            <p className="mt-4 text-base text-[#64748B] leading-relaxed">
              From the first phone call to the final box placed in your new
              space, every move follows our three-part standard.
            </p>
          </FadeUpReveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {[
              {
                step: "STEP 01",
                title: "Care in Every Move",
                body: "We treat your home, office, and personal belongings with the same respect we give our own—protecting floors, doorways, and furniture.",
                image: "/images/photo_6077715127613462547_w.jpg",
                alt: "ELA Moving branded protective tape supplies",
              },
              {
                step: "STEP 02",
                title: "Honest Communication",
                body: "Clear estimates, straightforward scheduling, and responsive local dispatch so you always know what to expect before moving day.",
                image: "/images/service-commercial.jpg",
                alt: "Organized office boxes ready for Greater Boston relocation",
              },
              {
                step: "STEP 03",
                title: "Service You Can Count On",
                body: "Dependable arrival windows, trained crews, and fair pricing built to make your local or long-distance relocation stress-free.",
                image: "/images/photo_6077715127613462541_w.jpg",
                alt: "ELA Moving Boston branded truck ready for delivery",
              },
            ].map((item, idx) => (
              <StaggerItem key={item.step} className="relative flex flex-col">
                {/* Top Chamfered Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl chamfer-tr bg-[#10243E]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover"
                  />
                </div>

                {/* Overlapping White Card + Straddling Orange Step Pill */}
                <div className="relative z-10 -mt-10 mx-3 flex-1 rounded-2xl border border-[#E5E7EB] bg-white p-6 pt-8 shadow-md">
                  <span className="absolute -top-4 left-6 rounded-full bg-[#F46B35] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#10243E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.body}
                  </p>
                </div>

                {/* Desktop Gutter Arrow Connector */}
                {idx < 2 && (
                  <span
                    aria-hidden="true"
                    className="hidden md:flex absolute -right-5 top-1/2 z-20 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#F46B35] text-white shadow-md"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                )}
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. FULL-BLEED ATMOSPHERIC BREATHER (FAST, EFFICIENT & SAFE) */}
      <section className="relative overflow-hidden bg-[#10243E] py-16 md:py-24 lg:py-28 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-boston-truck.jpg"
            alt="ELA Moving Boston commercial moving truck ready for residential and office relocations"
            title="Fast, Efficient & Safe Moving Services in Greater Boston"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#10243E]/86" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUpReveal className="max-w-3xl">
            <SectionEyebrow dark>Reliable Execution</SectionEyebrow>
            <h2 className="heading-section mt-4 font-extrabold uppercase text-white">
              Fast, Efficient &amp;{" "}
              <span className="text-[#F46B35]">Safe</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
              From careful packing to secure transport and on-time delivery, ELA
              Moving makes moving simple. Our team uses professional equipment
              and proven processes to keep your belongings safe and your move on
              schedule.
            </p>
          </FadeUpReveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-white/15 pt-8">
            {[
              {
                title: "Homes, Apartments & Condos",
                text: "Protective wrapping, floor runners, and careful room-by-room placement.",
              },
              {
                title: "Offices & Commercial Spaces",
                text: "Organized business relocations planned to minimize operational downtime.",
              },
              {
                title: "Pianos, Antiques & Specialty Items",
                text: "Dedicated padding, skid boards, and trained handling for delicate pieces.",
              },
            ].map((commitment) => (
              <StaggerItem key={commitment.title} className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {commitment.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {commitment.text}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-10">
            <TactileScale className="inline-block">
              <Link
                href="#contact-section"
                className="group inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[#F46B35] px-7 text-[15px] sm:text-base font-semibold text-white shadow-lg hover:bg-[#E05A24] transition-colors"
              >
                <span>Get My Free Estimate</span>
                <span className="h-4 w-px bg-white/35" aria-hidden="true" />
                <ArrowRightIcon
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </TactileScale>
          </div>
        </div>
      </section>

      {/* 8. TRUST BADGES CREDIBILITY STRIP & REAL ESTATE PARTNERS */}
      <section
        aria-label="Verified Trust Credentials and Real Estate Partners"
        className="bg-[#F5F7FA] border-b border-[#E5E7EB]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-10 md:py-12 sm:px-6 lg:px-10 xl:px-12">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5E7EB] sm:gap-y-6 lg:gap-y-0">
            <StaggerItem className="flex items-center justify-center gap-3.5 py-4 sm:py-2 sm:px-6">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10243E] text-xs font-extrabold tracking-tight text-white">
                BBB
              </span>
              <div className="text-left leading-tight">
                <div className="text-sm font-bold text-[#10243E]">
                  BBB A+ Rated
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  Accredited Business
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="flex items-center justify-center gap-3.5 py-4 sm:py-2 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E5E7EB]">
                <StarIcon
                  className="h-5 w-5 text-[#F46B35]"
                  aria-hidden="true"
                />
              </div>
              <div className="text-left leading-tight">
                <div className="text-sm font-bold text-[#10243E]">
                  5.0 Google Reviews
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  100+ Verified Ratings
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="flex items-center justify-center gap-3.5 py-4 sm:py-2 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E5E7EB]">
                <ShieldCheckIcon
                  className="h-5 w-5 text-[#10243E]"
                  aria-hidden="true"
                />
              </div>
              <div className="text-left leading-tight">
                <div className="text-sm font-bold text-[#10243E]">
                  Licensed &amp; Insured
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  {COMPANY_INFO.usdot}
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="flex items-center justify-center gap-3.5 py-4 sm:py-2 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E5E7EB]">
                <CheckBadgeIcon
                  className="h-5 w-5 text-[#F46B35]"
                  aria-hidden="true"
                />
              </div>
              <div className="text-left leading-tight">
                <div className="text-sm font-bold text-[#10243E]">
                  Professional Movers
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  Uniformed Local Crews
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>

          <div className="mt-10 border-t border-[#E5E7EB] pt-8">
            <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-[#64748B]">
              A Preferred Mover for Many Real Estate Professionals
            </p>
            <StaggerContainer className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center justify-items-center gap-6 lg:gap-8">
              {REAL_ESTATE_PARTNERS.map((partner) => (
                <StaggerItem
                  key={partner.id}
                  className="flex h-12 items-center justify-center grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-200"
                >
                  <PartnerWordmark partner={partner} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 9. GREATER BOSTON COVERAGE MAP SPLIT */}
      <section className="bg-white py-14 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <SlideInReveal direction="left" className="lg:col-span-5 space-y-5">
              <div>
                <SectionEyebrow>Greater Boston Coverage</SectionEyebrow>
                <h2 className="heading-section mt-4 font-extrabold uppercase text-[#10243E]">
                  Serving Greater Boston &amp;{" "}
                  <span className="text-[#F46B35]">Surrounding Areas</span>
                </h2>
              </div>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#64748B]">
                Looking for a reliable moving company near you? ELA Moving
                proudly serves Boston, MA and nearby communities&mdash;from
                Cambridge, Somerville, and Brookline to Newton, Quincy,
                Wellesley, and beyond&mdash;with punctual, dependable local and
                long-distance service.
              </p>

              <div className="pt-2">
                <TactileScale className="inline-block">
                  <Link
                    href="#service-areas"
                    className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-full bg-[#F46B35] px-7 text-[15px] font-semibold text-white shadow-sm hover:bg-[#E05A24] transition-colors"
                  >
                    <span>View Service Areas</span>
                    <span className="h-4 w-px bg-white/35" aria-hidden="true" />
                    <ArrowRightIcon
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </TactileScale>
              </div>
            </SlideInReveal>

            <SlideInReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-7"
            >
              <GreaterBostonMap />
            </SlideInReveal>
          </div>
        </div>
      </section>

      {/* 10. LOGINET 50/50 SPLIT MEDIA + DARK PANEL (MOVING VIDEO) */}
      <section className="bg-[#10243E] text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 md:py-20 lg:px-10 xl:px-12 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <SlideInReveal direction="left" className="lg:col-span-7">
              <VideoFacade
                thumbnailSrc="/images/hero-boston-truck.jpg"
                thumbnailAlt="ELA Moving Greater Boston truck and crew video preview"
                thumbnailTitle="Watch ELA Moving Boston in Action"
              />
            </SlideInReveal>

            <SlideInReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-5 space-y-5"
            >
              <div>
                <SectionEyebrow dark>See Us In Action</SectionEyebrow>
                <h2 className="heading-section mt-4 font-extrabold uppercase text-white">
                  See ELA Moving{" "}
                  <span className="text-[#F46B35]">in Action</span>
                </h2>
              </div>
              <p className="text-base sm:text-[17px] leading-relaxed text-slate-300">
                Watch how our Boston moving crew handles real residential and
                commercial relocations with care, efficiency, and a
                customer-first approach.
              </p>
              <div className="pt-2">
                <TactileScale className="inline-block">
                  <WatchVideoButton />
                </TactileScale>
              </div>
            </SlideInReveal>
          </div>
        </div>
      </section>

      {/* 11. LOGINET ARCHED AVATAR TESTIMONIALS (#reviews) */}
      <section
        id="reviews"
        className="bg-white py-16 md:py-20 lg:py-24 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <TestimonialSlider reviews={CUSTOMER_REVIEWS} />
        </div>
      </section>

      {/* 12. ORGANIZED SERVICE AREA LINKS (#service-areas) */}
      <section
        id="service-areas"
        className="bg-[#F5F7FA] py-12 md:py-16 lg:py-24 border-t border-[#E5E7EB] scroll-mt-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUpReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <SectionEyebrow>Local Communities We Serve</SectionEyebrow>
              <h2 className="heading-section mt-4 font-extrabold uppercase text-[#10243E]">
                Our Service <span className="text-[#F46B35]">Areas</span>
              </h2>
              <p className="mt-3 text-base text-[#64748B]">
                Proudly serving Boston, MA and surrounding Greater Boston
                communities with reliable residential and commercial moving.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex h-[50px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#10243E]/20 bg-white px-6 text-[15px] font-semibold text-[#10243E] hover:border-[#10243E] hover:bg-[#10243E] hover:text-white transition-colors"
            >
              <span>View All Service Areas</span>
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeUpReveal>

          <StaggerContainer
            staggerDelay={0.025}
            className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-4"
          >
            {SERVICE_AREAS.map((city) => (
              <StaggerItem key={city}>
                <Link
                  href={`/contact?from=${encodeURIComponent(city)}`}
                  className="group flex min-h-[44px] items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[#10243E] hover:border-[#F46B35] hover:text-[#F46B35] hover:shadow-xs transition-all"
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
            <StaggerItem>
              <Link
                href="/contact"
                className="group flex min-h-[44px] items-center justify-between rounded-lg border border-[#10243E] bg-[#10243E] px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#F46B35] hover:border-[#F46B35] transition-colors"
              >
                <span className="truncate">Surrounding Areas</span>
                <ArrowRightIcon
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 13. FULL-WIDTH PHOTOGRAPHY CONTACT CTA (CALL NOW & SCHEDULE YOUR MOVE ONLY — NO FORM) */}
      <section
        id="contact-section"
        aria-label="Contact ELA Moving"
        className="relative overflow-hidden bg-[#10243E] py-20 md:py-24 lg:py-28 scroll-mt-24"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/hero-boston-truck.jpg"
            alt="ELA Moving Boston box truck on a Greater Boston residential street ready for your upcoming move"
            title="Schedule Your Move with ELA Moving Boston"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#10243E]/92 via-[#10243E]/82 to-[#10243E]/72" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUpReveal className="mx-auto max-w-3xl text-center text-white">
            <SectionEyebrow dark>Let&apos;s Get Moving</SectionEyebrow>
            <h2 className="heading-section mt-4 font-extrabold uppercase text-white">
              Ready to Plan Your{" "}
              <span className="text-[#F46B35]">Next Move?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
              Speak directly with our Greater Boston moving coordinators or
              schedule your residential, commercial, packing, or storage move
              online today.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <TactileScale className="w-full sm:w-auto">
                <a
                  href={COMPANY_INFO.phoneHref}
                  aria-label={`Call ELA Moving now at ${COMPANY_INFO.phoneDisplay}`}
                  className="group inline-flex h-[54px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#F46B35] px-8 text-[15px] sm:text-base font-semibold text-white shadow-lg hover:bg-[#E05A24] transition-colors"
                >
                  <PhoneIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now &bull; {COMPANY_INFO.phoneDisplay}</span>
                </a>
              </TactileScale>

              <TactileScale className="w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="group inline-flex h-[54px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white px-8 text-[15px] sm:text-base font-semibold text-[#10243E] shadow-lg hover:bg-[#F5F7FA] transition-colors"
                >
                  <span>Schedule Your Move</span>
                  <span className="h-4 w-px bg-[#10243E]/20" aria-hidden="true" />
                  <ArrowRightIcon
                    className="h-4 w-4 text-[#F46B35] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </TactileScale>
            </div>
          </FadeUpReveal>
        </div>
      </section>
    </>
  );
}
