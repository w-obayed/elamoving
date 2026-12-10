"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/solid";
import type { CustomerReview, HeadingTag } from "@/data/siteData";
import SectionEyebrow from "@/components/common/SectionEyebrow";

export interface TestimonialSliderProps {
  reviews: CustomerReview[];
  headingTag?: HeadingTag;
  headingId?: string;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  ratingScore?: string;
  ratingSummary?: string;
}

export default function TestimonialSlider({
  reviews,
  headingTag: Heading = "h2",
  headingId = "reviews-heading",
  eyebrow = "Customer Testimonials",
  title = "What Our",
  highlightedTitle = "Customers Say",
  description = "Hear directly from Greater Boston homeowners, renters, and businesses who trusted ELA Moving with their relocation.",
  ratingScore = "5.0",
  ratingSummary = "100+ Verified Google Reviews",
}: TestimonialSliderProps) {
  const shouldReduceMotion = useReducedMotion();
  const total = reviews.length;
  const [activeIndex, setActiveIndex] = useState(total > 1 ? 1 : 0);
  const [direction, setDirection] = useState(1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (total === 0) return null;

  const current = reviews[activeIndex] ?? reviews[0];

  const selectTab = (nextIdx: number, dir: number) => {
    setDirection(dir);
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    selectTab((activeIndex - 1 + total) % total, -1);
  };

  const handleNext = () => {
    selectTab((activeIndex + 1) % total, 1);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    let nextIdx: number | null = null;
    let dir = 1;

    if (e.key === "ArrowRight") {
      nextIdx = (activeIndex + 1) % total;
      dir = 1;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (activeIndex - 1 + total) % total;
      dir = -1;
    } else if (e.key === "Home") {
      nextIdx = 0;
      dir = -1;
    } else if (e.key === "End") {
      nextIdx = total - 1;
      dir = 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      selectTab(nextIdx, dir);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  // Build triangular slot indices: [left, center(active), right]
  const triangleSlots: {
    reviewIdx: number;
    position: "left" | "center" | "right";
  }[] =
    total === 1
      ? [{ reviewIdx: 0, position: "center" }]
      : total === 2
        ? [
            { reviewIdx: (activeIndex + 1) % total, position: "left" },
            { reviewIdx: activeIndex, position: "center" },
          ]
        : [
            { reviewIdx: (activeIndex - 1 + total) % total, position: "left" },
            { reviewIdx: activeIndex, position: "center" },
            { reviewIdx: (activeIndex + 1) % total, position: "right" },
          ];

  return (
    <div className="mx-auto max-w-5xl text-center">
      {/* Separate Centered Section Header & Description */}
      <header className="mx-auto max-w-2xl space-y-4">
        {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}

        <Heading
          id={headingId}
          className="heading-section font-extrabold uppercase text-[#10243E]"
        >
          {title}{" "}
          {highlightedTitle && (
            <span className="text-[#F46B35]">{highlightedTitle}</span>
          )}
        </Heading>

        {description && (
          <p className="text-base text-[#64748B] leading-relaxed">
            {description}
          </p>
        )}

        <p className="inline-flex items-center gap-3 rounded-full border border-[#E5E7EB] bg-[#F5F7FA] px-5 py-2">
          <strong className="text-base font-extrabold text-[#10243E]">
            {ratingScore}
          </strong>
          <span
            className="flex items-center gap-0.5"
            aria-label="5 out of 5 stars"
          >
            {[...Array(5)].map((_, idx) => (
              <StarIcon
                key={idx}
                className="h-4 w-4 text-[#F46B35]"
                aria-hidden="true"
              />
            ))}
          </span>
          <span className="text-xs font-semibold text-[#64748B]">
            {ratingSummary}
          </span>
        </p>
      </header>

      {/* Testimonial Slider Body */}
      <div className="mt-12 sm:mt-14">
        {/* Triangle Customer Image Composition */}
        <div
          className="flex items-end justify-center gap-4 sm:gap-10 pb-5"
          role="tablist"
          aria-label="Select customer review"
          onKeyDown={handleTabKeyDown}
        >
          {triangleSlots.map(({ reviewIdx, position }) => {
            const review = reviews[reviewIdx];
            const isActive = position === "center";

            const trianglePositionClass = isActive
              ? "z-30 -translate-y-4 sm:-translate-y-5"
              : "z-10 translate-y-2 sm:translate-y-3";

            const avatarFrameClass = isActive
              ? "h-22 w-22 sm:h-28 sm:w-28 border-[3px] border-[#F46B35] bg-[#10243E] text-white text-2xl sm:text-3xl ring-4 ring-[#F46B35]/20 shadow-[0_14px_32px_rgba(16,36,62,0.22)]"
              : "h-15 w-15 sm:h-18 sm:w-18 border-2 border-[#E5E7EB] bg-[#F5F7FA] text-[#10243E] text-lg sm:text-xl opacity-85 hover:opacity-100 hover:border-[#F46B35]/50 shadow-sm";

            return (
              <motion.button
                key={review.id}
                layout={!shouldReduceMotion}
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 28,
                }}
                ref={(el) => {
                  tabRefs.current[reviewIdx] = el;
                }}
                id={`review-tab-${review.id}`}
                type="button"
                role="tab"
                tabIndex={isActive ? 0 : -1}
                aria-selected={isActive}
                aria-controls={`review-panel-${review.id}`}
                aria-label={`View review by ${review.author}`}
                onClick={() => {
                  if (!isActive) {
                    selectTab(reviewIdx, position === "right" ? 1 : -1);
                  }
                }}
                className={`group relative flex flex-col items-center rounded-2xl p-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] ${trianglePositionClass}`}
              >
                <span
                  aria-hidden="true"
                  className={`relative flex items-center justify-center overflow-hidden rounded-2xl font-extrabold transition-colors duration-300 ${avatarFrameClass}`}
                >
                  {review.image ? (
                    <Image
                      src={review.image}
                      alt={review.imageAlt ?? `${review.author} customer photo`}
                      fill
                      sizes="(max-width: 640px) 88px, 112px"
                      className="object-cover"
                    />
                  ) : (
                    <span>{review.initial}</span>
                  )}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Circular Orange Quote Icon Disc */}

        <div className="mt-6 flex justify-center">
          <span
            aria-hidden="true"
            className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#F46B35] text-white shadow-lg ring-4 ring-[#F46B35]/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M7.17 6C4.87 6 3 7.87 3 10.17v3.66C3 16.13 4.87 18 7.17 18h.66C9.03 18 10 17.03 10 15.83v-.66C10 13.97 9.03 13 7.83 13H6.5v-2.83C6.5 9.25 6.92 8.5 7.5 8l1.5-1.5L7.17 6Zm10 0C14.87 6 13 7.87 13 10.17v3.66c0 2.3 1.87 4.17 4.17 4.17h.66c1.2 0 2.17-.97 2.17-2.17v-.66c0-1.2-.97-2.17-2.17-2.17H16.5v-2.83c0-.92.42-1.67 1-2.17L19 6.5 17.17 6Z" />
            </svg>
          </span>
        </div>

        {/* Active Testimonial Article Panel */}
        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] px-6 py-8 sm:px-10 sm:py-10 min-h-[210px] flex flex-col justify-between">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={current.id}
              id={`review-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`review-tab-${current.id}`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 20 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -20 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="text-lg sm:text-2xl font-semibold leading-snug text-[#10243E]">
                <p>&ldquo;{current.quote}&rdquo;</p>
              </blockquote>

              <footer className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
                <cite className="not-italic font-bold text-[#10243E]">
                  {current.author}
                </cite>
                <span className="text-[#94A3B8]" aria-hidden="true">
                  &bull;
                </span>
                <span className="text-[#64748B]">
                  {current.location} &bull; {current.service}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#10243E] border border-[#E5E7EB]">
                  <CheckBadgeIcon
                    className="h-3.5 w-3.5 text-[#22C55E]"
                    aria-hidden="true"
                  />
                  <span>Verified</span>
                </span>
              </footer>
            </motion.article>
          </AnimatePresence>

          {/* Inactive Review Articles Preserved in Server-Rendered HTML with Native hidden */}
          {reviews.map((review) => {
            if (review.id === current.id) return null;
            return (
              <article
                key={review.id}
                id={`review-panel-${review.id}`}
                role="tabpanel"
                aria-labelledby={`review-tab-${review.id}`}
                hidden
              >
                <blockquote>
                  <p>&ldquo;{review.quote}&rdquo;</p>
                </blockquote>
                <footer>
                  <cite className="not-italic">{review.author}</cite>
                  <span>
                    {review.location} &bull; {review.service}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Prev / Next Controls */}
        {total > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#10243E] hover:border-[#F46B35] hover:bg-[#F46B35] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors cursor-pointer"
            >
              <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#10243E] hover:border-[#F46B35] hover:bg-[#F46B35] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors cursor-pointer"
            >
              <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
