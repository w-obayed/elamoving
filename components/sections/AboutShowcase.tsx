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
  SlideInReveal,
  TactileScale,
} from "@/components/common/MotionPrimitives";

export type { AboutShowcaseSlide };

export interface AboutShowcaseProps {
  id?: string;
  headingTag?: HeadingTag;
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

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function smoothStep(value: number): number {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

/** Visible bottom edge of each underlying slide once a newer slide covers it. */
const STACK_PEEK_PX = 10;

/** Extra off-screen distance so a shortened incoming layer starts fully hidden. */
const STACK_ENTRY_CLEARANCE_PX = 40;

interface SlideCardBodyProps {
  slide: AboutShowcaseSlide;
  index: number;
  totalSlides: number;
  headingTag: HeadingTag;
  headingId?: string;
  isInteractive: boolean;
  animateEntry?: boolean;
}

function SlideCardBody({
  slide,
  index,
  totalSlides,
  headingTag,
  headingId,
  isInteractive,
  animateEntry = false,
}: SlideCardBodyProps) {
  const SlideHeading: HeadingTag = index === 0 ? headingTag : "h3";
  const LeftWrapper = animateEntry ? SlideInReveal : "div";
  const RightWrapper = animateEntry ? SlideInReveal : "div";

  return (
    <div className="relative flex h-full w-full items-center overflow-hidden rounded-[28px] bg-[#10243E] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-20 text-white">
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
            id={index === 0 ? headingId : undefined}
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinBandRef = useRef<HTMLDivElement | null>(null);
  const deckFrameRef = useRef<HTMLDivElement | null>(null);
  const slideLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const metricsRef = useRef<{ bandHeight: number; runwayPx: number }>({
    bandHeight: 0,
    runwayPx: 0,
  });

  const [sectionHeightPx, setSectionHeightPx] = useState<number | undefined>(
    undefined,
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const activeSlideRef = useRef(0);

  const syncScrollPosition = useCallback(() => {
    const sectionEl = sectionRef.current;
    const pinEl = pinBandRef.current;
    if (!sectionEl || !pinEl) return;

    const { bandHeight, runwayPx } = metricsRef.current;
    if (bandHeight <= 0 || runwayPx <= 0 || totalSlides <= 1) return;

    const viewportHeight = window.innerHeight;
    const minHeaderClearance = window.innerWidth >= 640 ? 76 : 64;

    // Center the card comfortably below the navbar on tall screens;
    // on compact screens where the card exceeds the viewport, allow Slide 1
    // to scroll until its bottom edge is visible before pinning.
    let pinOffset: number;
    if (bandHeight + minHeaderClearance <= viewportHeight) {
      const centeredTop = Math.round((viewportHeight - bandHeight) / 2) + 24;
      pinOffset = Math.max(
        minHeaderClearance,
        Math.min(centeredTop, viewportHeight - bandHeight),
      );
    } else {
      pinOffset = viewportHeight - bandHeight - 8;
    }

    const rect = sectionEl.getBoundingClientRect();
    let progress = 0;

    if (rect.top > pinOffset) {
      // Phase 1: Before pinning — normal static top position
      pinEl.style.position = "absolute";
      pinEl.style.top = "0px";
      pinEl.style.bottom = "auto";
      pinEl.style.left = "0px";
      pinEl.style.right = "0px";
      progress = 0;
    } else if (rect.bottom >= pinOffset + bandHeight) {
      // Phase 2: Pinned — vertical scroll drives incoming slides upward
      pinEl.style.position = "fixed";
      pinEl.style.top = `${pinOffset}px`;
      pinEl.style.bottom = "auto";
      pinEl.style.left = "0px";
      pinEl.style.right = "0px";
      progress = clamp01((pinOffset - rect.top) / runwayPx);
    } else {
      // Phase 3: Released — anchored cleanly at the bottom of the runway
      pinEl.style.position = "absolute";
      pinEl.style.top = "auto";
      pinEl.style.bottom = "0px";
      pinEl.style.left = "0px";
      pinEl.style.right = "0px";
      progress = 1;
    }

    // Prevent browser focus from ever scrolling the overflow-hidden deck frame
    if (deckFrameRef.current && deckFrameRef.current.scrollTop !== 0) {
      deckFrameRef.current.scrollTop = 0;
    }

    // Partition [0, 1] across (totalSlides - 1) vertical transitions
    // with brief hold buffers so each slide settles cleanly.
    const transitionsCount = totalSlides - 1;
    let currentVisibleIdx = 0;

    for (let i = 1; i < totalSlides; i++) {
      const layerEl = slideLayerRefs.current[i];
      if (!layerEl) continue;

      const segStart = (i - 1) / transitionsCount;
      const segEnd = i / transitionsCount;
      const segSpan = segEnd - segStart;

      // 8% entry hold + 84% smooth upward travel + 8% settle hold
      const travelStart = segStart + segSpan * 0.08;
      const travelEnd = segEnd - segSpan * 0.08;
      const rawLocal = (progress - travelStart) / (travelEnd - travelStart);
      const easedLocal = smoothStep(rawLocal);
      const remaining = 1 - easedLocal;
      const translatePct = remaining * 100;
      const clearancePx = remaining * STACK_ENTRY_CLEARANCE_PX;

      layerEl.style.transform = `translate3d(0, calc(${translatePct.toFixed(3)}% + ${clearancePx.toFixed(2)}px), 0)`;

      if (easedLocal >= 0.5) {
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
      setSectionHeightPx(undefined);
      return undefined;
    }

    const pinEl = pinBandRef.current;
    if (!pinEl) return undefined;

    const updateMeasurements = () => {
      const measuredBandHeight = pinEl.offsetHeight;
      const perTransitionPx = window.innerWidth >= 1024 ? 660 : 520;
      const runwayPx = perTransitionPx * (totalSlides - 1);

      metricsRef.current = {
        bandHeight: measuredBandHeight,
        runwayPx,
      };
      setSectionHeightPx(measuredBandHeight + runwayPx);
      syncScrollPosition();
    };

    updateMeasurements();

    const resizeObserver = new ResizeObserver(() => {
      updateMeasurements();
    });
    resizeObserver.observe(pinEl);

    window.addEventListener("scroll", syncScrollPosition, { passive: true });
    window.addEventListener("resize", updateMeasurements, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", syncScrollPosition);
      window.removeEventListener("resize", updateMeasurements);
    };
  }, [shouldReduceMotion, totalSlides, syncScrollPosition]);

  // Accessible reduced-motion fallback: stack all three slides statically without scroll-pinning
  if (shouldReduceMotion) {
    return (
      <section
        id={id}
        aria-labelledby={headingId}
        className="bg-white py-6 sm:py-10 lg:py-14 scroll-mt-24"
      >
        <Container className="space-y-8">
          {slides.map((slide, idx) => (
            <div key={slide.id} className="rounded-[28px] shadow-2xl">
              <SlideCardBody
                slide={slide}
                index={idx}
                totalSlides={totalSlides}
                headingTag={headingTag}
                headingId={idx === 0 ? headingId : undefined}
                isInteractive
              />
            </div>
          ))}
        </Container>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={headingId}
      style={sectionHeightPx ? { height: `${sectionHeightPx}px` } : undefined}
      className="relative bg-white scroll-mt-24"
    >
      <div
        ref={pinBandRef}
        className="w-full py-6 sm:py-10 lg:py-14"
        style={
          sectionHeightPx
            ? { position: "absolute", top: 0, left: 0, right: 0, zIndex: 20 }
            : undefined
        }
      >
        <Container>
          {/* Layered Card Deck — slides share one grid cell; each newer slide is shorter
              by STACK_PEEK_PX so the bottom edge of every underlying slide stays visible. */}
          <div
            ref={deckFrameRef}
            className="relative grid grid-cols-1 overflow-hidden rounded-[28px] shadow-2xl"
          >
            {slides.map((slide, idx) => {
              const isBaseSlide = idx === 0;
              const isCurrentActive = activeSlideIndex === idx;
              const bottomInsetPx = idx * STACK_PEEK_PX;

              return (
                <div
                  key={slide.id}
                  ref={(el) => {
                    slideLayerRefs.current[idx] = el;
                  }}
                  style={{
                    zIndex: (idx + 1) * 10,
                    marginBottom: `${bottomInsetPx}px`,
                    transform: isBaseSlide
                      ? "translate3d(0, 0%, 0)"
                      : `translate3d(0, calc(100% + ${STACK_ENTRY_CLEARANCE_PX}px), 0)`,
                  }}
                  className={`col-start-1 row-start-1 w-full overflow-hidden rounded-[28px] border border-white/20 bg-[#10243E] will-change-transform ${
                    isBaseSlide
                      ? ""
                      : "shadow-[0_-14px_36px_rgba(3,15,30,0.55)]"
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
                    headingTag={headingTag}
                    headingId={isBaseSlide ? headingId : undefined}
                    isInteractive={isCurrentActive}
                    animateEntry={isBaseSlide}
                  />
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}
