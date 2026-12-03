"use client";

import { useRef, useState, type KeyboardEvent } from "react";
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

  return (
    <div className="mx-auto max-w-5xl text-center">
      {/* Centered Header + Verified Rating */}
      <div className="space-y-4">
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
      </div>

      {/* Arched Rounded-Square Avatar Selector */}
      <div
        className="mt-10 flex items-end justify-center gap-4 sm:gap-7"
        role="tablist"
        aria-label="Select customer review"
        onKeyDown={handleTabKeyDown}
      >
        {reviews.map((review, idx) => {
          const isActive = idx === activeIndex;
          const archOffset = isActive ? "-translate-y-2.5" : "translate-y-0";

          return (
            <button
              key={review.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`review-tab-${review.id}`}
              type="button"
              role="tab"
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              aria-controls={`review-panel-${review.id}`}
              aria-label={`View review by ${review.author}`}
              onClick={() => {
                selectTab(idx, idx > activeIndex ? 1 : -1);
              }}
              className={`group relative flex flex-col items-center rounded-2xl p-1 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] ${archOffset}`}
            >
              <span
                aria-hidden="true"
                className={`flex items-center justify-center rounded-2xl font-extrabold transition-all duration-300 ${
                  isActive
                    ? "h-16 w-16 sm:h-20 sm:w-20 bg-[#10243E] text-white text-xl sm:text-2xl ring-2 ring-[#F46B35] ring-offset-4 shadow-lg"
                    : "h-12 w-12 sm:h-14 sm:w-14 bg-[#F5F7FA] text-[#10243E] text-base sm:text-lg border border-[#E5E7EB] opacity-75 hover:opacity-100"
                }`}
              >
                {review.initial}
              </span>
              <span
                className={`mt-2.5 text-xs font-bold transition-colors ${
                  isActive ? "text-[#10243E]" : "text-[#64748B]"
                }`}
              >
                {review.author}
              </span>
            </button>
          );
        })}
      </div>

      {/* Circular Orange Quote Icon Disc */}
      <div className="mt-6 flex justify-center">
        <span
          aria-hidden="true"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F46B35] font-serif text-3xl leading-none text-white shadow-md"
        >
          &ldquo;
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
  );
}
