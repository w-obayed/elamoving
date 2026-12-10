"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  CheckCircleIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import {
  ABOUT_SHOWCASE_SLIDES,
  type AboutShowcaseSlide,
  type HeadingTag,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  SlideInReveal,
  TactileScale,
} from "@/components/common/MotionPrimitives";

export type { AboutShowcaseSlide };

export interface AboutShowcaseProps {
  id?: string;
  headingTag?: HeadingTag;
  sectionEyebrow?: string;
  sectionTitle?: string;
  sectionHighlightedTitle?: string;
  sectionDescription?: string;
  slides?: AboutShowcaseSlide[];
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

/** Each incoming card covers 70% of the card beneath it, leaving its top 30% visible. */
const OVERLAP_VISIBLE_RATIO = 0.3;

interface CardFlowMetrics {
  flowTops: number[];
  stepOffsets: number[];
  maxStick: number;
}

interface SlideCardBodyProps {
  slide: AboutShowcaseSlide;
  index: number;
  totalSlides: number;
  headingTag: HeadingTag;
  isInteractive: boolean;
  animateEntry?: boolean;
}

function SlideCardBody({
  slide,
  index,
  totalSlides,
  headingTag: SlideHeading,
  isInteractive,
  animateEntry = false,
}: SlideCardBodyProps) {
  const LeftWrapper = animateEntry ? SlideInReveal : "div";
  const RightWrapper = animateEntry ? SlideInReveal : "div";

  return (
    <div className="relative flex w-full items-center overflow-hidden rounded-[28px] bg-[#10243E] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-20 text-white">
      {/* Decorative Low-Opacity Silhouette Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-12"
      >
        <Image
          src={slide.backgroundImageSrc}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 grid w-full grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        {/* Left Copy */}
        <LeftWrapper
          {...(animateEntry ? { direction: "left" as const } : {})}
          className="lg:col-span-6 space-y-4 sm:space-y-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            {slide.eyebrow && (
              <SectionEyebrow dark>{slide.eyebrow}</SectionEyebrow>
            )}
            <span
              aria-label={`Slide ${index + 1} of ${totalSlides}`}
              className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-bold tabular-nums tracking-[0.14em] text-slate-300"
            >
              0{index + 1} / 0{totalSlides}
            </span>
          </div>

          <SlideHeading
            className="heading-section font-extrabold uppercase text-white"
          >
            {slide.title}{" "}
            {slide.highlightedTitle && (
              <span className="text-[#F46B35]">{slide.highlightedTitle}</span>
            )}
          </SlideHeading>

          <p className="text-base leading-relaxed text-slate-200">
            {slide.description}
          </p>

          {slide.bulletPoints.length > 0 && (
            <ul className="space-y-2.5 pt-1">
              {slide.bulletPoints.map((point) => (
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

          {slide.ctaLabel && slide.ctaHref && (
            <div className="pt-2 sm:pt-3">
              <TactileScale className="inline-block">
                <Link
                  href={slide.ctaHref}
                  tabIndex={isInteractive ? 0 : -1}
                  className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-full bg-[#F46B35] px-7 text-[15px] font-semibold text-white shadow-lg hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                >
                  <span>{slide.ctaLabel}</span>
                  <span className="h-4 w-px bg-white/35" aria-hidden="true" />
                  <ArrowRightIcon
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </TactileScale>
            </div>
          )}
        </LeftWrapper>

        {/* Right Foreground Chamfered Photo + Overhanging Orange Credential Caption */}
        <RightWrapper
          {...(animateEntry
            ? { direction: "right" as const, delay: 0.08 }
            : {})}
          className="lg:col-span-6"
        >
          <figure className="relative pb-4 sm:pb-8">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl chamfer-tr border-2 border-white/15 bg-[#173254] shadow-2xl">
              <Image
                src={slide.foregroundImage.src}
                alt={slide.foregroundImage.alt}
                title={slide.foregroundImage.title}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            {slide.credentialBadge && (
              <figcaption className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:left-6 z-20 rounded-xl bg-[#F46B35] px-6 py-4 text-white shadow-xl inline-flex items-center gap-3.5">
                <ShieldCheckIcon
                  className="h-8 w-8 shrink-0 text-white"
                  aria-hidden="true"
                />
                <div className="leading-tight">
                  <strong className="block text-sm font-extrabold uppercase tracking-wide">
                    {slide.credentialBadge.title}
                  </strong>
                  <span className="block text-xs text-white/90 mt-0.5">
                    {slide.credentialBadge.subtitle}
                  </span>
                </div>
              </figcaption>
            )}
          </figure>
        </RightWrapper>
      </div>
    </div>
  );
}

export default function AboutShowcase({
  id = "about",
  headingTag = "h2",
  sectionEyebrow = "Who We Are",
  sectionTitle = "Local Expertise.",
  sectionHighlightedTitle = "Proven Across Every Move.",
  sectionDescription = "From residential walk-ups and commercial offices to full-service packing and climate-controlled storage, see what sets ELA Moving apart.",
  slides: customSlides,
  eyebrow,
  title,
  highlightedTitle,
  description,
  bulletPoints,
  ctaLabel,
  ctaHref,
  backgroundImageSrc,
  foregroundImage,
  credentialBadge,
}: AboutShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const headingId = id ? `${id}-heading` : "about-showcase-heading";
  const SectionHeading = headingTag;
  const slideHeadingTag: HeadingTag = headingTag === "h1" ? "h2" : "h3";

  const slides = useMemo<AboutShowcaseSlide[]>(() => {
    if (customSlides && customSlides.length > 0) {
      return customSlides;
    }

    const [firstDefault, ...restDefaults] = ABOUT_SHOWCASE_SLIDES;
    const mergedFirst: AboutShowcaseSlide = {
      ...firstDefault,
      eyebrow: eyebrow ?? firstDefault.eyebrow,
      title: title ?? firstDefault.title,
      highlightedTitle: highlightedTitle ?? firstDefault.highlightedTitle,
      description: description ?? firstDefault.description,
      bulletPoints: bulletPoints ?? firstDefault.bulletPoints,
      ctaLabel: ctaLabel ?? firstDefault.ctaLabel,
      ctaHref: ctaHref ?? firstDefault.ctaHref,
      backgroundImageSrc: backgroundImageSrc ?? firstDefault.backgroundImageSrc,
      foregroundImage: foregroundImage ?? firstDefault.foregroundImage,
      credentialBadge: credentialBadge ?? firstDefault.credentialBadge,
    };

    return [mergedFirst, ...restDefaults];
  }, [
    customSlides,
    eyebrow,
    title,
    highlightedTitle,
    description,
    bulletPoints,
    ctaLabel,
    ctaHref,
    backgroundImageSrc,
    foregroundImage,
    credentialBadge,
  ]);

  const totalSlides = slides.length;
  const deckFrameRef = useRef<HTMLDivElement | null>(null);
  const slideLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const metricsRef = useRef<CardFlowMetrics>({
    flowTops: [],
    stepOffsets: [],
    maxStick: 0,
  });

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const activeSlideRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  const syncScrollPosition = useCallback(() => {
    const deckEl = deckFrameRef.current;
    if (!deckEl) return;

    const { flowTops, stepOffsets, maxStick } = metricsRef.current;
    if (flowTops.length !== totalSlides || totalSlides <= 1) return;

    const stickyTop = window.innerWidth >= 640 ? 88 : 72;
    const deckRect = deckEl.getBoundingClientRect();
    const scrolledPast = Math.max(0, stickyTop - deckRect.top);
    const stickDistance = Math.min(scrolledPast, maxStick);

    let currentVisibleIdx = 0;

    for (let i = 0; i < totalSlides; i++) {
      const layerEl = slideLayerRefs.current[i];
      if (!layerEl) continue;

      const naturalTop = flowTops[i];
      const targetVisualTop = stickDistance + stepOffsets[i];
      const visualTop = Math.max(targetVisualTop, naturalTop);
      const translateY = visualTop - naturalTop;

      layerEl.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;

      if (i > 0 && visualTop <= targetVisualTop + 2) {
        currentVisibleIdx = i;
      }
    }

    if (activeSlideRef.current !== currentVisibleIdx) {
      activeSlideRef.current = currentVisibleIdx;
      setActiveSlideIndex(currentVisibleIdx);
    }
  }, [totalSlides]);

  useEffect(() => {
    if (shouldReduceMotion || totalSlides <= 1) {
      return undefined;
    }

    const deckEl = deckFrameRef.current;
    if (!deckEl) return undefined;

    const updateMeasurements = () => {
      const flowTops: number[] = [];
      const cardHeights: number[] = [];

      for (let i = 0; i < totalSlides; i++) {
        const layerEl = slideLayerRefs.current[i];
        if (!layerEl) return;
        flowTops.push(layerEl.offsetTop);
        cardHeights.push(layerEl.offsetHeight);
      }

      // Cumulative 30% visible top offsets so each card covers 70% of the card below it
      const stepOffsets: number[] = [0];
      for (let i = 1; i < totalSlides; i++) {
        const prevStep = stepOffsets[i - 1];
        const prevVisibleSlice = Math.round(
          cardHeights[i - 1] * OVERLAP_VISIBLE_RATIO
        );
        stepOffsets.push(prevStep + prevVisibleSlice);
      }

      const lastIdx = totalSlides - 1;
      const maxStick = Math.max(0, flowTops[lastIdx] - stepOffsets[lastIdx]);

      metricsRef.current = {
        flowTops,
        stepOffsets,
        maxStick,
      };

      syncScrollPosition();
    };

    const scheduleSync = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        syncScrollPosition();
      });
    };

    updateMeasurements();

    const resizeObserver = new ResizeObserver(() => {
      updateMeasurements();
    });
    for (let i = 0; i < totalSlides; i++) {
      const layerEl = slideLayerRefs.current[i];
      if (layerEl) resizeObserver.observe(layerEl);
    }

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", updateMeasurements, { passive: true });

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", updateMeasurements);
    };
  }, [shouldReduceMotion, totalSlides, syncScrollPosition]);

  const sectionHeader = (
    <FadeUpReveal className="mx-auto max-w-3xl text-center mb-8 sm:mb-10 lg:mb-12">
      {sectionEyebrow && <SectionEyebrow>{sectionEyebrow}</SectionEyebrow>}
      <SectionHeading
        id={headingId}
        className="heading-section mt-4 font-extrabold uppercase text-[#10243E]"
      >
        {sectionTitle}{" "}
        {sectionHighlightedTitle && (
          <span className="text-[#F46B35]">{sectionHighlightedTitle}</span>
        )}
      </SectionHeading>
      {sectionDescription && (
        <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-[#64748B]">
          {sectionDescription}
        </p>
      )}
    </FadeUpReveal>
  );

  // Accessible reduced-motion fallback: stack all three slides statically
  if (shouldReduceMotion) {
    return (
      <section
        id={id}
        aria-labelledby={headingId}
        className="bg-white py-6 sm:py-10 lg:py-14 scroll-mt-24"
      >
        <Container>
          {sectionHeader}
          <div className="space-y-8">
            {slides.map((slide, idx) => (
              <div key={slide.id} className="rounded-[28px] shadow-2xl">
                <SlideCardBody
                  slide={slide}
                  index={idx}
                  totalSlides={totalSlides}
                  headingTag={slideHeadingTag}
                  isInteractive
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-white py-6 sm:py-10 lg:py-14 scroll-mt-24"
    >
      <Container>
        {sectionHeader}
        {/* Content-driven vertical card flow: each card sizes naturally to its own content
            and stacks via scroll-linked transforms to cover 70% of the previous card. */}
        <div ref={deckFrameRef} className="relative flex flex-col gap-6 sm:gap-8">
          {slides.map((slide, idx) => {
            const isBaseSlide = idx === 0;
            const isCurrentActive = activeSlideIndex === idx;

            return (
              <div
                key={slide.id}
                ref={(el) => {
                  slideLayerRefs.current[idx] = el;
                }}
                style={{ zIndex: (idx + 1) * 10 }}
                className={`relative w-full overflow-hidden rounded-[28px] border border-white/20 bg-[#10243E] will-change-transform ${
                  isBaseSlide
                    ? "shadow-2xl"
                    : "shadow-[0_-18px_44px_rgba(3,15,30,0.65)]"
                } ${
                  isCurrentActive
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                <SlideCardBody
                  slide={slide}
                  index={idx}
                  totalSlides={totalSlides}
                  headingTag={slideHeadingTag}
                  isInteractive={isCurrentActive}
                  animateEntry={isBaseSlide}
                />
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
