import Image from "next/image";
import Link from "next/link";
import {
  CheckCircleIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import {
  ABOUT_BULLET_POINTS,
  COMPANY_INFO,
  type HeadingTag,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  SlideInReveal,
  TactileScale,
} from "@/components/common/MotionPrimitives";

export interface AboutShowcaseProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  bulletPoints?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  backgroundImageSrc?: string;
  foregroundImage?: {
    src: string;
    alt: string;
    title?: string;
  };
  credentialBadge?: {
    title: string;
    subtitle: string;
  };
}

export default function AboutShowcase({
  id = "about",
  headingTag: Heading = "h2",
  eyebrow = "About ELA Moving",
  title = "We Are Your Local",
  highlightedTitle = "Moving Experts",
  description = "ELA Moving is a professional moving company serving Boston, MA and the surrounding communities. Whether you're moving a home, apartment, office, or specialty item, our experienced team delivers a smooth, efficient, and stress-free experience from start to finish.",
  bulletPoints = ABOUT_BULLET_POINTS,
  ctaLabel = "Learn More About Us",
  ctaHref = "/contact",
  backgroundImageSrc = "/images/hero-boston-truck.jpg",
  foregroundImage = {
    src: "/images/photo_6077715127613462543_w.jpg",
    alt: "ELA Moving Boston branded moving truck serving Greater Boston communities",
    title: "ELA Moving Fleet",
  },
  credentialBadge = {
    title: "Licensed & Insured",
    subtitle: `${COMPANY_INFO.usdot} • ${COMPANY_INFO.mcNumber}`,
  },
}: AboutShowcaseProps) {
  const headingId = id ? `${id}-heading` : "about-showcase-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-white py-6 sm:py-10 lg:py-14 scroll-mt-24"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[28px] bg-[#10243E] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 text-white shadow-2xl">
          {/* Decorative Low-Opacity Silhouette Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-12"
          >
            <Image
              src={backgroundImageSrc}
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
              {eyebrow && <SectionEyebrow dark>{eyebrow}</SectionEyebrow>}
              <Heading
                id={headingId}
                className="heading-section font-extrabold uppercase text-white"
              >
                {title}{" "}
                {highlightedTitle && (
                  <span className="text-[#F46B35]">{highlightedTitle}</span>
                )}
              </Heading>
              <p className="text-base leading-relaxed text-slate-200">
                {description}
              </p>

              {bulletPoints.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {bulletPoints.map((point) => (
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
              )}

              {ctaLabel && ctaHref && (
                <div className="pt-3">
                  <TactileScale className="inline-block">
                    <Link
                      href={ctaHref}
                      className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-full bg-[#F46B35] px-7 text-[15px] font-semibold text-white shadow-lg hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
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

            {/* Right Foreground Chamfered Photo + Overhanging Orange Credential Caption */}
            <SlideInReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-6"
            >
              <figure className="relative pb-6 sm:pb-8">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl chamfer-tr border-2 border-white/15 bg-[#173254] shadow-2xl">
                  <Image
                    src={foregroundImage.src}
                    alt={foregroundImage.alt}
                    title={foregroundImage.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover"
                  />
                </div>

                {credentialBadge && (
                  <figcaption className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:left-6 z-20 rounded-xl bg-[#F46B35] px-6 py-4 text-white shadow-xl inline-flex items-center gap-3.5">
                    <ShieldCheckIcon
                      className="h-8 w-8 shrink-0 text-white"
                      aria-hidden="true"
                    />
                    <div className="leading-tight">
                      <strong className="block text-sm font-extrabold uppercase tracking-wide">
                        {credentialBadge.title}
                      </strong>
                      <span className="block text-xs text-white/90 mt-0.5">
                        {credentialBadge.subtitle}
                      </span>
                    </div>
                  </figcaption>
                )}
              </figure>
            </SlideInReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
