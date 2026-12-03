"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/solid";
import type { CustomerReview } from "@/data/siteData";

interface TestimonialSliderProps {
  reviews: CustomerReview[];
}

export default function TestimonialSlider({ reviews }: TestimonialSliderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(1 % reviews.length);
  const [direction, setDirection] = useState(1);

  const total = reviews.length;
  const current = reviews[activeIndex];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <div className="mx-auto max-w-5xl text-center">
      {/* Centered Header + Verified Rating */}
      <div className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F46B35]/35 bg-[#F46B35]/8 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F46B35]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#F46B35]"
            aria-hidden="true"
          />
          <span>Customer Testimonials</span>
        </span>

        <h2 className="heading-section font-extrabold uppercase text-[#10243E]">
          What Our <span className="text-[#F46B35]">Customers Say</span>
        </h2>

        <div className="inline-flex items-center gap-3 rounded-full border border-[#E5E7EB] bg-[#F5F7FA] px-5 py-2">
          <span className="text-base font-extrabold text-[#10243E]">5.0</span>
          <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
            {[...Array(5)].map((_, idx) => (
              <StarIcon
                key={idx}
                className="h-4 w-4 text-[#F46B35]"
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-[#64748B]">
            100+ Verified Google Reviews
          </span>
        </div>
      </div>

      {/* Loginet-Style Arched Rounded-Square Avatar Selector */}
      <div
        className="mt-10 flex items-end justify-center gap-4 sm:gap-7"
        role="tablist"
        aria-label="Select customer review"
      >
        {reviews.map((review, idx) => {
          const isActive = idx === activeIndex;
          // Gentle upward arch: center/active rises slightly
          const archOffset = isActive ? "-translate-y-2.5" : "translate-y-0";

          return (
            <button
              key={review.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View review by ${review.author}`}
              onClick={() => {
                setDirection(idx > activeIndex ? 1 : -1);
                setActiveIndex(idx);
              }}
              className={`group relative flex flex-col items-center transition-all duration-300 cursor-pointer focus:outline-none ${archOffset}`}
            >
              <div
                className={`flex items-center justify-center rounded-2xl font-extrabold transition-all duration-300 ${
                  isActive
                    ? "h-16 w-16 sm:h-20 sm:w-20 bg-[#10243E] text-white text-xl sm:text-2xl ring-2 ring-[#F46B35] ring-offset-4 shadow-lg"
                    : "h-12 w-12 sm:h-14 sm:w-14 bg-[#F5F7FA] text-[#10243E] text-base sm:text-lg border border-[#E5E7EB] opacity-75 hover:opacity-100"
                }`}
              >
                {review.initial}
              </div>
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

      {/* Featured Testimonial Content */}
      <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] px-6 py-8 sm:px-10 sm:py-10 min-h-[210px] flex flex-col justify-between">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={current.id}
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
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="font-bold text-[#10243E]">{current.author}</span>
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
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Prev / Next Controls */}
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
    </div>
  );
}
