import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@heroicons/react/24/solid";
import type { CTAHighlightItem, HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
  TactileScale,
} from "@/components/common/MotionPrimitives";

export interface CTAActionButton {
  label: string;
  href: string;
  variant?: "primary" | "light";
  icon?: "arrow" | "phone";
  ariaLabel?: string;
}

export interface CTASectionProps {
  id?: string;
  ariaLabel?: string;
  headingTag?: HeadingTag;
  align?: "left" | "center";
  eyebrow?: string;
  title: string;
  highlightedTitle?: string;
  description: string;
  backgroundImage: {
    src: string;
    alt: string;
    title?: string;
  };
  overlayStyle?: "solid" | "gradient";
  highlights?: CTAHighlightItem[];
  primaryAction: CTAActionButton;
  secondaryAction?: CTAActionButton;
}

function ActionButtonContent({ action }: { action: CTAActionButton }) {
  const isLight = action.variant === "light";

  if (action.icon === "phone") {
    return (
      <>
        <PhoneIcon className="h-4 w-4" aria-hidden="true" />
        <span>{action.label}</span>
      </>
    );
  }

  return (
    <>
      <span>{action.label}</span>
      <span
        className={`h-4 w-px ${isLight ? "bg-[#10243E]/20" : "bg-white/35"}`}
        aria-hidden="true"
      />
      <ArrowRightIcon
        className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
          isLight ? "text-[#F46B35]" : ""
        }`}
        aria-hidden="true"
      />
    </>
  );
}

function CTAActionLink({
  action,
  fullWidthOnMobile = false,
}: {
  action: CTAActionButton;
  fullWidthOnMobile?: boolean;
}) {
  const isInternal =
    action.href.startsWith("/") || action.href.startsWith("#");
  const isLight = action.variant === "light";

  const widthClass = fullWidthOnMobile ? "w-full sm:w-auto px-8" : "px-7";
  const colorClasses = isLight
    ? "bg-white text-[#10243E] hover:bg-[#F5F7FA] focus-visible:ring-[#F46B35]"
    : "bg-[#F46B35] text-white hover:bg-[#E05A24] focus-visible:ring-white";

  const classes = `group inline-flex h-[54px] ${widthClass} items-center justify-center gap-3 rounded-full text-[15px] sm:text-base font-semibold shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10243E] transition-colors ${colorClasses}`;

  return (
    <TactileScale
      className={fullWidthOnMobile ? "w-full sm:w-auto" : "inline-block"}
    >
      {isInternal ? (
        <Link
          href={action.href}
          aria-label={action.ariaLabel}
          className={classes}
        >
          <ActionButtonContent action={action} />
        </Link>
      ) : (
        <a
          href={action.href}
          aria-label={action.ariaLabel}
          className={classes}
        >
          <ActionButtonContent action={action} />
        </a>
      )}
    </TactileScale>
  );
}

export default function CTASection({
  id,
  ariaLabel,
  headingTag: Heading = "h2",
  align = "center",
  eyebrow,
  title,
  highlightedTitle,
  description,
  backgroundImage,
  overlayStyle = "gradient",
  highlights = [],
  primaryAction,
  secondaryAction,
}: CTASectionProps) {
  const generatedId = useId();
  const headingId = id ? `${id}-heading` : `cta-heading-${generatedId}`;
  const isCentered = align === "center";
  const paddingClasses = isCentered
    ? "py-20 md:py-24 lg:py-28"
    : "py-16 md:py-24 lg:py-28";

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : headingId}
      className={`relative overflow-hidden bg-[#10243E] ${paddingClasses} text-white ${
        id ? "scroll-mt-24" : ""
      }`}
    >
      <div className="absolute inset-0">
        <Image
          src={backgroundImage.src}
          alt={backgroundImage.alt}
          title={backgroundImage.title}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className={
            overlayStyle === "solid"
              ? "absolute inset-0 bg-[#10243E]/86"
              : "absolute inset-0 bg-gradient-to-r from-[#10243E]/92 via-[#10243E]/82 to-[#10243E]/72"
          }
        />
      </div>

      <Container className="relative">
        {isCentered ? (
          <FadeUpReveal className="mx-auto max-w-3xl text-center text-white">
            {eyebrow && <SectionEyebrow dark>{eyebrow}</SectionEyebrow>}
            <Heading
              id={headingId}
              className="heading-section mt-4 font-extrabold uppercase text-white"
            >
              {title}{" "}
              {highlightedTitle && (
                <span className="text-[#F46B35]">{highlightedTitle}</span>
              )}
            </Heading>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
              {description}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <CTAActionLink action={primaryAction} fullWidthOnMobile />
              {secondaryAction && (
                <CTAActionLink action={secondaryAction} fullWidthOnMobile />
              )}
            </div>
          </FadeUpReveal>
        ) : (
          <>
            <FadeUpReveal className="max-w-3xl">
              {eyebrow && <SectionEyebrow dark>{eyebrow}</SectionEyebrow>}
              <Heading
                id={headingId}
                className="heading-section mt-4 font-extrabold uppercase text-white"
              >
                {title}{" "}
                {highlightedTitle && (
                  <span className="text-[#F46B35]">{highlightedTitle}</span>
                )}
              </Heading>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
                {description}
              </p>
            </FadeUpReveal>

            {highlights.length > 0 && (
              <StaggerContainer
                as="ul"
                className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-white/15 pt-8"
              >
                {highlights.map((commitment) => (
                  <StaggerItem
                    key={commitment.title}
                    as="li"
                    className="space-y-1.5"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {commitment.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {commitment.text}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <CTAActionLink action={primaryAction} />
              {secondaryAction && <CTAActionLink action={secondaryAction} />}
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
