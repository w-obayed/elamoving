import Image from "next/image";
import {
  StarIcon,
  CheckBadgeIcon,
  MapPinIcon,
} from "@heroicons/react/24/solid";
import {
  OVERVIEW_STATS,
  type HeadingTag,
  type OverviewStatItem,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  SlideInReveal,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
} from "@/components/common/MotionPrimitives";

export interface OverviewImageConfig {
  src: string;
  alt: string;
  title?: string;
  fit?: "cover" | "contain";
}

export interface OverviewStatsProps {
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  leftImage?: OverviewImageConfig;
  rightImage?: OverviewImageConfig;
  stats?: OverviewStatItem[];
}

function StatIcon({
  icon,
  variant,
}: {
  icon: OverviewStatItem["icon"];
  variant: OverviewStatItem["variant"];
}) {
  const colorClass =
    variant === "orange-center" ? "text-white" : "text-[#F46B35]";
  const cls = `h-10 w-10 shrink-0 ${colorClass}`;

  switch (icon) {
    case "star":
      return <StarIcon className={cls} aria-hidden="true" />;
    case "badge":
      return <CheckBadgeIcon className={cls} aria-hidden="true" />;
    case "pin":
      return <MapPinIcon className={cls} aria-hidden="true" />;
  }
}

function getStatCardClasses(variant: OverviewStatItem["variant"]): string {
  switch (variant) {
    case "navy-left":
      return "chamfer-tl bg-[#10243E]";
    case "orange-center":
      return "chamfer-both-top bg-[#F46B35]";
    case "navy-right":
      return "chamfer-tr bg-[#10243E]";
  }
}

export default function OverviewStats({
  headingTag: Heading = "h2",
  eyebrow = "Boston's Trusted Moving Company",
  title = "Dependable Moving",
  highlightedTitle = "Across Greater Boston",
  description = "Whether you're relocating a home, apartment, corporate office, or specialty piano, our uniformed local crews deliver on-time, damage-free results from start to finish.",
  leftImage = {
    src: "/images/photo_6077715127613462543_w.jpg",
    alt: "ELA Moving Boston commercial box truck serving Greater Boston",
    title: "ELA Moving Greater Boston Fleet",
    fit: "cover",
  },
  rightImage = {
    src: "/images/photo_6077715127613462549_w.jpg",
    alt: "ELA Moving uniformed residential and commercial moving crew jersey",
    title: "ELA Moving Uniformed Crew",
    fit: "contain",
  },
  stats = OVERVIEW_STATS,
}: OverviewStatsProps) {
  return (
    <section
      aria-labelledby="overview-stats-heading"
      className="bg-white py-14 md:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Mirrored Chamfered Photo */}
          <SlideInReveal direction="left" className="lg:col-span-3">
            <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl chamfer-tr bg-[#10243E] shadow-md border border-[#E5E7EB]">
              <Image
                src={leftImage.src}
                alt={leftImage.alt}
                title={leftImage.title}
                fill
                sizes="(max-width: 1024px) 100vw, 340px"
                className={
                  leftImage.fit === "contain"
                    ? "object-contain p-2 bg-white transition-transform duration-500 hover:scale-105"
                    : "object-cover transition-transform duration-500 hover:scale-105"
                }
              />
            </figure>
          </SlideInReveal>

          {/* Center Two-Tone Uppercase Display Statement */}
          <FadeUpReveal className="lg:col-span-6 text-center space-y-4">
            {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
            <Heading
              id="overview-stats-heading"
              className="heading-section font-extrabold uppercase text-[#10243E]"
            >
              {title}{" "}
              {highlightedTitle && (
                <span className="text-[#F46B35]">{highlightedTitle}</span>
              )}
            </Heading>
            <p className="mx-auto max-w-xl text-base text-[#64748B] leading-relaxed">
              {description}
            </p>
          </FadeUpReveal>

          {/* Right Mirrored Chamfered Photo */}
          <SlideInReveal direction="right" className="lg:col-span-3">
            <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl chamfer-tl bg-[#F5F7FA] shadow-md border border-[#E5E7EB]">
              <Image
                src={rightImage.src}
                alt={rightImage.alt}
                title={rightImage.title}
                fill
                sizes="(max-width: 1024px) 100vw, 340px"
                className={
                  rightImage.fit === "contain"
                    ? "object-contain p-2 bg-white transition-transform duration-500 hover:scale-105"
                    : "object-cover transition-transform duration-500 hover:scale-105"
                }
              />
            </figure>
          </SlideInReveal>
        </div>

        {/* Semantic Description List of Key Moving Metrics */}
        {stats.length > 0 && (
          <StaggerContainer
            as="dl"
            className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {stats.map((stat) => (
              <StaggerItem key={stat.id}>
                <div
                  className={`${getStatCardClasses(
                    stat.variant
                  )} rounded-2xl p-7 text-white flex items-center justify-between gap-4 shadow-md`}
                >
                  <div className="flex flex-col-reverse">
                    <dt
                      className={`mt-1 text-xs font-bold uppercase tracking-[0.16em] ${
                        stat.variant === "orange-center"
                          ? "text-white/90"
                          : "text-slate-300"
                      }`}
                    >
                      {stat.label}
                    </dt>
                    <dd className="text-3xl sm:text-4xl font-extrabold text-white">
                      <AnimatedCounter
                        target={stat.target}
                        decimals={stat.decimals ?? 0}
                        suffix={stat.suffix ?? ""}
                      />
                    </dd>
                  </div>
                  <StatIcon icon={stat.icon} variant={stat.variant} />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </Container>
    </section>
  );
}
