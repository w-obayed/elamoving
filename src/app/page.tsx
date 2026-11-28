import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircleIcon,
  HomeModernIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  CubeIcon,
  ClockIcon,
  StarIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/solid";
import {
  COMPANY_INFO,
  CUSTOMER_REVIEWS,
  FAST_EFFICIENT_BULLETS,
  HERO_HIGHLIGHTS,
  MOVING_SERVICES,
  REAL_ESTATE_PARTNERS,
  SERVICE_AREAS,
  TRUST_BADGES,
  WHY_CHOOSE_ITEMS,
  type WhyChooseItem,
  type TrustBadge,
  type RealEstatePartner,
} from "@/data/siteData";
import EstimateForm from "@/components/EstimateForm";
import ContactSection from "@/components/ContactSection";
import VideoFacade, { WatchVideoButton } from "@/components/VideoFacade";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
  TactileScale,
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

function WhyChooseIcon({ icon }: { icon: WhyChooseItem["icon"] }) {
  const iconClass = "h-7 w-7 text-white";
  switch (icon) {
    case "home":
      return <HomeModernIcon className={iconClass} aria-hidden="true" />;
    case "users":
      return <UserGroupIcon className={iconClass} aria-hidden="true" />;
    case "shield":
      return <ShieldCheckIcon className={iconClass} aria-hidden="true" />;
    case "cube":
      return <CubeIcon className={iconClass} aria-hidden="true" />;
    case "clock":
      return <ClockIcon className={iconClass} aria-hidden="true" />;
  }
}

function TrustBadgeCard({ badge }: { badge: TrustBadge }) {
  if (badge.variant === "bbb") {
    return (
      <div className="flex items-center gap-2.5 rounded-lg border border-sky-200 bg-[#005A8B] px-4 py-2.5 text-white shadow-sm">
        <div className="flex flex-col items-center leading-none border-r border-white/25 pr-2.5">
          <span className="text-lg font-black tracking-tight">BBB</span>
          <span className="text-[9px] font-bold uppercase tracking-widest opacity-90">
            A+ Rated
          </span>
        </div>
        <div className="text-left leading-tight">
          <div className="text-[11px] font-extrabold uppercase tracking-wider">
            Accredited
          </div>
          <div className="text-[11px] font-extrabold uppercase tracking-wider">
            Business
          </div>
        </div>
      </div>
    );
  }

  if (badge.variant === "google") {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2 shadow-sm">
        <div className="text-xl font-black tracking-tight leading-none">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </div>
        <div className="mt-1 flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
          ))}
        </div>
        <span className="mt-0.5 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
          5-Star Reviews
        </span>
      </div>
    );
  }

  if (badge.variant === "toprated") {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-amber-300 bg-gradient-to-b from-amber-50 to-amber-100/70 px-4 py-2.5 shadow-sm">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B2239] text-amber-400 ring-2 ring-amber-400">
          <StarIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="text-left leading-tight">
          <div className="text-xs font-black uppercase text-[#0B2239]">
            Top Rated
          </div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
            Local Mover
          </div>
        </div>
      </div>
    );
  }

  if (badge.variant === "licensed") {
    return (
      <div className="flex items-center gap-2 rounded-lg border-2 border-[#0B2239] bg-white px-4 py-2.5 shadow-sm">
        <ShieldCheckIcon className="h-8 w-8 text-[#F97316]" aria-hidden="true" />
        <div className="text-left leading-tight">
          <div className="text-xs font-black uppercase text-[#0B2239]">
            Licensed
          </div>
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
            &amp; Insured
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 rounded-lg border border-[#0B2239]/20 bg-[#0B2239] px-4 py-2.5 text-white shadow-sm">
      <CheckBadgeIcon className="h-8 w-8 text-[#F97316]" aria-hidden="true" />
      <div className="text-left leading-tight">
        <div className="text-xs font-black uppercase tracking-wide">
          Professional
        </div>
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
          Movers
        </div>
      </div>
    </div>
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
        <span className="text-lg font-extrabold tracking-tight text-[#0B2239]">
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
    image: `${COMPANY_INFO.siteUrl}/imgaes/hero-boston-truck.jpg`,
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

      {/* 1. HERO SECTION & ABOVE-THE-FOLD ESTIMATE FORM */}
      <section className="relative overflow-hidden bg-[#0B2239]">
        <div className="absolute inset-0">
          <Image
            src="/imgaes/hero-boston-truck.jpg"
            alt="ELA Moving Boston branded box truck parked on a residential street in Greater Boston, MA"
            title="ELA Moving Greater Boston Moving Truck"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2239]/95 via-[#0B2239]/80 to-[#0B2239]/45" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl lg:max-w-none grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 text-white">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#F97316]" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-slate-200">
                  {COMPANY_INFO.tagline}
                </span>
              </div>

              <h1 className="mt-3 text-2xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.1] tracking-tight text-white drop-shadow-sm">
                Professional Moving Services{" "}
                <span className="text-[#F97316]">You Can Rely On</span>
              </h1>

              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200">
                Residential and commercial moving, packing, and storage solutions
                with the care, experience, and reliability you deserve across
                Greater Boston, MA.
              </p>

              <ul className="mt-6 space-y-2.5">
                {HERO_HIGHLIGHTS.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2.5">
                    <CheckCircleIcon
                      className="h-5 w-5 shrink-0 text-[#22C55E]"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base font-bold text-white">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hero Right Estimate Form Card */}
            <div className="lg:col-span-5">
              <EstimateForm />
            </div>
          </div>
        </div>
      </section>

      {/* 2. LOCAL MOVING EXPERTS & WHY CHOOSE ELA MOVING */}
      <section id="about" className="bg-white py-14 sm:py-20 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUpReveal className="flex items-center justify-center gap-3 sm:gap-4 text-center">
            <span className="hidden sm:block h-[3px] w-12 rounded-full bg-[#F97316]" aria-hidden="true" />
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight text-[#0B2239]">
              ELA Moving &ndash; Boston&apos;s Trusted Moving Services
            </h2>
            <span className="hidden sm:block h-[3px] w-12 rounded-full bg-[#F97316]" aria-hidden="true" />
          </FadeUpReveal>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left Copy */}
            <FadeUpReveal className="space-y-4">
              <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0B2239]">
                We Are Your Local Moving Experts
              </h3>
              <p className="text-slate-600 leading-relaxed text-[15px] sm:text-base">
                ELA Moving is a professional moving company serving Boston, MA
                and the surrounding communities. Whether you&apos;re moving a
                home, apartment, office, or specialty item, our experienced team
                delivers a smooth, efficient, and stress-free experience from
                start to finish.
              </p>
              <p className="text-slate-600 leading-relaxed text-[15px] sm:text-base">
                We handle every move with care, professionalism, and attention to
                detail&mdash;treating your belongings like our own, navigating
                tight Boston brownstones, Beacon Hill staircases, and suburban
                estates with equal precision.
              </p>
              <div className="pt-2">
                <TactileScale className="inline-block">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#EA580C] transition-colors"
                  >
                    <span>Learn More About ELA Moving</span>
                    <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </TactileScale>
              </div>
            </FadeUpReveal>

            {/* Right Movers Uniform / Crew Photo */}
            <FadeUpReveal delay={0.1}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-200">
                <Image
                  src="/imgaes/photo_6077715127613462549_w.jpg"
                  alt="Official ELA Moving Boston uniformed crew jersey featuring navy and orange branding and 781-ELA-2203 phone number"
                  title="ELA Moving Uniformed Boston Moving Crew"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-contain p-2 bg-[#F8FAFC]"
                />
              </div>
            </FadeUpReveal>
          </div>

          {/* Why Choose ELA Moving? 5-Column Icon Grid */}
          <div className="mt-16 pt-12 border-t border-slate-100">
            <FadeUpReveal className="text-center">
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#0B2239]">
                Why Choose ELA Moving?
              </h3>
            </FadeUpReveal>

            <StaggerContainer className="mt-8 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-6">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <StaggerItem
                  key={item.id}
                  className={`flex flex-col items-center text-center group ${
                    idx === 3
                      ? "sm:col-span-2 sm:col-start-2 lg:col-span-1 lg:col-start-auto"
                      : idx === 4
                      ? "xs:col-span-2 sm:col-span-2 lg:col-span-1"
                      : "sm:col-span-2 lg:col-span-1"
                  }`}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F97316] shadow-lg shadow-[#F97316]/25 ring-4 ring-[#F97316]/15 transition-transform duration-300 group-hover:scale-105">
                    <WhyChooseIcon icon={item.icon} />
                  </div>
                  <h4 className="mt-4 text-xs sm:text-[13px] font-extrabold uppercase tracking-wide text-[#0B2239] max-w-[160px] leading-snug">
                    {item.title}
                  </h4>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 3. OUR MOVING SERVICES DARK NAVY SECTION */}
      <section
        id="services"
        className="bg-[#0B2239] py-16 sm:py-20 text-white scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUpReveal className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="h-[2.5px] w-10 rounded-full bg-[#F97316]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#F97316]">
                Our Moving Services
              </span>
              <span className="h-[2.5px] w-10 rounded-full bg-[#F97316]" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Complete Moving Solutions for Homes, Businesses and More
            </h2>
          </FadeUpReveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {MOVING_SERVICES.map((service) => (
              <StaggerItem
                key={service.id}
                hoverLift
                className="flex flex-col h-full overflow-hidden rounded-xl bg-white text-[#0B2239] shadow-xl ring-1 ring-white/10"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    title={service.imageTitle}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 240px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 text-center">
                  <div>
                    <h3 className="text-base font-extrabold text-[#0B2239]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4">
                    <Link
                      href={service.href}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#F97316] px-3 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#EA580C] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. FAST, EFFICIENT & SAFE SPLIT FEATURE SECTION */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left Branded Moving Truck Photo */}
            <FadeUpReveal>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B2239] shadow-xl ring-1 ring-slate-200">
                <Image
                  src="/imgaes/photo_6077715127613462543_w.jpg"
                  alt="ELA Moving 781-ELA-2203 branded white and navy commercial box moving truck"
                  title="ELA Moving Fleet Truck Serving Greater Boston MA"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
            </FadeUpReveal>

            {/* Right Feature Copy */}
            <FadeUpReveal delay={0.1} className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B2239]">
                Fast, Efficient &amp; Safe
              </h2>
              <p className="text-slate-600 leading-relaxed text-[15px] sm:text-base">
                From careful packing to secure transport and on-time delivery,
                ELA Moving makes moving simple. Our team uses professional
                equipment, quilted moving blankets, and proven processes to keep
                your belongings safe and your move on schedule.
              </p>
              <ul className="space-y-3 pt-1">
                {FAST_EFFICIENT_BULLETS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircleIcon
                      className="h-5 w-5 shrink-0 text-[#F97316]"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base font-bold text-[#0B2239]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* 5. TRUST BADGES & GREATER BOSTON SERVICE AREA INTRO */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUpReveal className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B2239]">
              Say Goodbye to Moving Stress
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-slate-500">
              A Moving Company You Can Trust
            </p>
          </FadeUpReveal>

          <StaggerContainer className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 items-stretch">
            {TRUST_BADGES.map((badge, idx) => (
              <StaggerItem
                key={badge.id}
                className={`flex justify-center ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <TrustBadgeCard badge={badge} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Serving Greater Boston Split */}
          <div className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12 pt-12 border-t border-slate-100">
            <FadeUpReveal className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B2239] leading-tight">
                Serving Greater Boston &amp; Surrounding Areas
              </h2>
              <p className="text-slate-600 leading-relaxed text-[15px] sm:text-base">
                Looking for a reliable moving company near you? ELA Moving
                proudly serves Boston, MA and many nearby towns, providing
                professional, on-time, and affordable moving services throughout
                the region&mdash;from Cambridge and Somerville to Newton,
                Brookline, Quincy, and Wellesley.
              </p>
              <div className="pt-2">
                <TactileScale className="inline-block">
                  <Link
                    href="#service-areas"
                    className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#EA580C] transition-colors"
                  >
                    <span>View Our Service Areas</span>
                    <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </TactileScale>
              </div>
            </FadeUpReveal>

            <FadeUpReveal delay={0.1}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B2239] shadow-xl ring-1 ring-slate-200">
                <Image
                  src="/imgaes/photo_6077715127613462546_w.jpg"
                  alt="ELA Moving Greater Boston local and long-distance moving fleet truck serving Boston, MA and surrounding communities"
                  title="Greater Boston MA Moving Service Area Fleet - ELA Moving"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-contain p-4 bg-[#0B2239]"
                />
              </div>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* 6. DUAL VALUE BANNER (#0B2239) */}
      <section className="bg-[#0B2239] py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:divide-x md:divide-white/15">
            <FadeUpReveal className="flex items-start gap-4 md:pr-8">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#102D4A] ring-1 ring-[#F97316]/30">
                <UserGroupIcon className="h-8 w-8 text-[#F97316]" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white">
                  More Than Just Movers
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  At ELA Moving, we&apos;re more than just a moving company&mdash;we&apos;re
                  your partner in a smooth transition. We take pride in our
                  reliability, professionalism, and commitment to customer
                  satisfaction on every single relocation.
                </p>
              </div>
            </FadeUpReveal>

            <FadeUpReveal delay={0.1} className="flex items-start gap-4 md:pl-8">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#102D4A] ring-1 ring-[#F97316]/30">
                <ShieldCheckIcon className="h-8 w-8 text-[#F97316]" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white">
                  Our Commitment to You
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Our mission is to provide high-quality, stress-free moving
                  services at a fair, transparent price. From the first call to
                  the final box delivered, we&apos;re dedicated to making your
                  move a positive experience.
                </p>
              </div>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* 7A. REAL ESTATE PARTNERS STRIP */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUpReveal className="text-center">
            <h2 className="text-sm sm:text-base font-black uppercase tracking-[0.14em] text-[#0B2239]">
              A Preferred Mover for Many Real Estate Professionals
            </h2>
          </FadeUpReveal>

          <StaggerContainer className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center justify-items-center gap-4 sm:gap-6">
            {REAL_ESTATE_PARTNERS.map((partner) => (
              <StaggerItem
                key={partner.id}
                className="flex items-center justify-center p-2 opacity-85 hover:opacity-100 transition-opacity"
              >
                <PartnerWordmark partner={partner} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7B. BRIGHT ORANGE VIDEO BANNER */}
      <section className="bg-[#F97316] py-14 sm:py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <FadeUpReveal>
              <VideoFacade
                thumbnailSrc="/imgaes/hero-boston-truck.jpg"
                thumbnailAlt="ELA Moving Greater Boston truck and crew video preview"
                thumbnailTitle="Watch ELA Moving Boston in Action"
              />
            </FadeUpReveal>

            <FadeUpReveal delay={0.1} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white">
                See ELA Moving in Action
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-white/95 max-w-lg">
                Watch how our Boston moving crew handles real residential and
                commercial relocations with care, efficiency, and a
                customer-first approach.
              </p>
              <div className="pt-2">
                <TactileScale className="inline-block">
                  <WatchVideoButton />
                </TactileScale>
              </div>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* 7C. CUSTOMER REVIEWS SECTION */}
      <section id="reviews" className="bg-[#F8FAFC] py-16 sm:py-20 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUpReveal className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B2239]">
              What Our Customers Say
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Real reviews from homeowners and businesses we&apos;ve helped move
              across Greater Boston.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 shadow-sm ring-1 ring-slate-200">
              <span className="text-lg font-black text-[#0B2239]">5.0</span>
              <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className="h-4 w-4 text-[#F97316]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-500">
                (100+ Verified Reviews)
              </span>
            </div>
          </FadeUpReveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CUSTOMER_REVIEWS.map((review) => (
              <StaggerItem key={review.id} hoverLift>
                <article className="flex h-full flex-col justify-between rounded-xl bg-white p-6 shadow-md ring-1 ring-slate-200/80">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-base font-black text-white shadow-sm">
                        {review.initial}
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-[#0B2239]">
                          {review.author}
                        </h3>
                        <div className="mt-0.5 flex items-center gap-0.5">
                          {[...Array(review.rating)].map((_, i) => (
                            <StarIcon
                              key={i}
                              className="h-3.5 w-3.5 text-[#F97316]"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 italic">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span>{review.location}</span>
                    <span className="text-[#0B2239]/70">{review.service}</span>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7D. OUR SERVICE AREAS DARK NAVY GRID */}
      <section
        id="service-areas"
        className="bg-[#0B2239] py-14 sm:py-16 text-white scroll-mt-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeUpReveal>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              Our Service Areas
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#F97316]">
              Proudly Serving Boston, MA &amp; Surrounding Communities
            </p>
          </FadeUpReveal>

          <StaggerContainer
            staggerDelay={0.03}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {SERVICE_AREAS.map((city) => (
              <StaggerItem key={city}>
                <Link
                  href={`/contact?from=${encodeURIComponent(city)}`}
                  className="inline-block rounded-md bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#0B2239] shadow-sm hover:bg-[#F97316] hover:text-white transition-colors"
                >
                  {city}
                </Link>
              </StaggerItem>
            ))}
            <StaggerItem>
              <Link
                href="/contact"
                className="inline-block rounded-md border border-white/30 bg-[#102D4A] px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#F97316] hover:border-[#F97316] transition-colors"
              >
                and Surrounding Areas
              </Link>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 8. FULL CONTACT & FREE ESTIMATE SECTION (DIRECTLY ABOVE FOOTER) */}
      <ContactSection />
    </>
  );
}
