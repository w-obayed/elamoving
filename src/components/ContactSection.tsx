"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  StarIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import { FadeUpReveal } from "./MotionPrimitives";

const MOVE_SIZE_OPTIONS = [
  "Studio / 1 Bedroom",
  "2 Bedroom Apartment",
  "3+ Bedroom Home",
  "Commercial Office",
  "Packing Services",
  "Storage Services",
  "Piano & Specialty Item",
] as const;

const contactSectionSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  lastName: z.string().trim().min(2, "Last name is required"),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid 10-digit phone number")
    .regex(/^[\d\s\-()+.]{10,20}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  movingFrom: z.string().trim().min(2, "Origin city or ZIP is required"),
  movingTo: z.string().trim().min(2, "Destination city or ZIP is required"),
  movingDate: z.string().min(1, "Please select a preferred moving date"),
  moveSize: z.string().min(1, "Please select a move size or service"),
  details: z
    .string()
    .max(1500, "Additional details must be under 1,500 characters")
    .optional(),
});

type ContactSectionFormValues = z.infer<typeof contactSectionSchema>;

function mapDefaultService(service?: string): string {
  if (!service) return "";
  const lower = service.toLowerCase();
  if (lower.includes("commercial")) return "Commercial Office";
  if (lower.includes("packing")) return "Packing Services";
  if (lower.includes("storage")) return "Storage Services";
  if (lower.includes("piano") || lower.includes("organ"))
    return "Piano & Specialty Item";
  if (lower.includes("residential")) return "3+ Bedroom Home";
  return "";
}

interface ContactSectionProps {
  defaultService?: string;
  defaultFrom?: string;
}

export default function ContactSection({
  defaultService,
  defaultFrom,
}: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [submittedData, setSubmittedData] =
    useState<ContactSectionFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactSectionFormValues>({
    resolver: zodResolver(contactSectionSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      movingFrom: defaultFrom ?? "",
      movingTo: "",
      movingDate: "",
      moveSize: mapDefaultService(defaultService),
      details: "",
    },
  });

  const onSubmit = async (data: ContactSectionFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    setSubmittedData(data);
    reset();
  };

  return (
    <section
      id="contact-section"
      className="bg-[#F8FAFC] py-16 lg:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Deep Navy Info & Trust Card */}
        <FadeUpReveal className="lg:col-span-5 flex">
          <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#0B2239] p-6 sm:p-8 lg:p-10 text-white shadow-xl">
            {/* Subtle decorative orange glow accents */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#F97316]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#F97316]/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2">
                <span
                  className="h-[3px] w-7 rounded-full bg-[#F97316]"
                  aria-hidden="true"
                />
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F97316]">
                  Get In Touch
                </span>
              </div>

              <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                Ready to Plan Your Stress-Free Move?
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                Get a fast, accurate 15-minute moving quote from our local
                Greater Boston coordinators&mdash;no hidden fees, no surprises.
              </p>

              {/* 3 Direct Contact Rows */}
              <div className="mt-8 space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-white shadow-lg shadow-[#F97316]/25">
                    <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Call Dispatch Directly
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="mt-0.5 block text-lg sm:text-xl font-black text-white hover:text-[#F97316] transition-colors"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {COMPANY_INFO.hours}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-white shadow-lg shadow-[#F97316]/25">
                    <EnvelopeIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email Estimate Desk
                    </p>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="mt-0.5 block text-base sm:text-lg font-bold text-white hover:text-[#F97316] transition-colors break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Service Area */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-white shadow-lg shadow-[#F97316]/25">
                    <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Service Area
                    </p>
                    <p className="mt-0.5 text-base font-bold text-white">
                      Greater Boston, MA &amp; Surrounding Suburbs
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Trust Divider */}
            <div className="relative z-10 border-t border-white/15 pt-6 mt-8 space-y-3">
              <div className="flex items-center gap-2.5">
                <div
                  className="flex items-center gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {[...Array(5)].map((_, idx) => (
                    <StarIcon
                      key={idx}
                      className="h-4 w-4 text-[#F97316]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-bold text-white">
                  5.0 Google Rating (100+ Verified Reviews)
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-200">
                <ShieldCheckIcon
                  className="h-5 w-5 shrink-0 text-[#22C55E]"
                  aria-hidden="true"
                />
                <span>
                  Licensed, Bonded &amp; Insured Movers ({COMPANY_INFO.usdot})
                </span>
              </div>
            </div>
          </div>
        </FadeUpReveal>

        {/* Right Column: Elevated White Quote Form Card */}
        <FadeUpReveal delay={0.08} className="lg:col-span-7 flex">
          <div className="w-full bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border-t-4 border-[#F97316] ring-1 ring-slate-200/70">
            {submittedData ? (
              <motion.div
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                role="status"
                aria-live="polite"
                className="flex h-full flex-col items-center justify-center py-8 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
                  <CheckCircleIcon className="h-10 w-10" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-black uppercase tracking-tight text-[#0B2239]">
                  Estimate Request Confirmed!
                </h3>
                <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-slate-600">
                  Thank you,{" "}
                  <span className="font-bold text-[#0B2239]">
                    {submittedData.firstName} {submittedData.lastName}
                  </span>
                  ! We received your{" "}
                  <span className="font-bold text-[#0B2239]">
                    {submittedData.moveSize}
                  </span>{" "}
                  quote request from{" "}
                  <span className="font-semibold text-[#0B2239]">
                    {submittedData.movingFrom}
                  </span>{" "}
                  to{" "}
                  <span className="font-semibold text-[#0B2239]">
                    {submittedData.movingTo}
                  </span>
                  . Our Boston dispatch desk will reach out shortly.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B2239] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#102D4A] transition-colors"
                  >
                    <PhoneIcon className="h-4 w-4 text-[#F97316]" />
                    <span>Call {COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#0B2239] hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Request Another Quote
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                <div className="mb-6">
                  <h3 className="text-2xl sm:text-[26px] font-black tracking-tight text-[#0B2239]">
                    Request Your Free Moving Estimate
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Fast, transparent pricing with zero hidden fees.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* First Name */}
                    <div>
                      <label
                        htmlFor="cs-firstName"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                      >
                        First Name <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="cs-firstName"
                        type="text"
                        placeholder="First Name*"
                        autoComplete="given-name"
                        {...register("firstName")}
                        className={`w-full min-h-[44px] rounded-lg border bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                          errors.firstName ? "border-red-500" : "border-slate-200"
                        }`}
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.firstName.message}
                        </p>
                      )}
                    </div>

                    {/* Last Name */}
                    <div>
                      <label
                        htmlFor="cs-lastName"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                      >
                        Last Name <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="cs-lastName"
                        type="text"
                        placeholder="Last Name*"
                        autoComplete="family-name"
                        {...register("lastName")}
                        className={`w-full min-h-[44px] rounded-lg border bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                          errors.lastName ? "border-red-500" : "border-slate-200"
                        }`}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.lastName.message}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="cs-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                      >
                        Phone Number <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="cs-phone"
                        type="tel"
                        placeholder="(781) 555-0199"
                        autoComplete="tel"
                        {...register("phone")}
                        className={`w-full min-h-[44px] rounded-lg border bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                          errors.phone ? "border-red-500" : "border-slate-200"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="cs-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                      >
                        Email Address <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="cs-email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        {...register("email")}
                        className={`w-full min-h-[44px] rounded-lg border bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                          errors.email ? "border-red-500" : "border-slate-200"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Moving From */}
                    <div>
                      <label
                        htmlFor="cs-movingFrom"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                      >
                        Moving From (City or Zip){" "}
                        <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="cs-movingFrom"
                        type="text"
                        placeholder="e.g., Boston, MA 02116"
                        {...register("movingFrom")}
                        className={`w-full min-h-[44px] rounded-lg border bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                          errors.movingFrom ? "border-red-500" : "border-slate-200"
                        }`}
                      />
                      {errors.movingFrom && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.movingFrom.message}
                        </p>
                      )}
                    </div>

                    {/* Moving To */}
                    <div>
                      <label
                        htmlFor="cs-movingTo"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                      >
                        Moving To (City or Zip){" "}
                        <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="cs-movingTo"
                        type="text"
                        placeholder="e.g., Cambridge, MA 02138"
                        {...register("movingTo")}
                        className={`w-full min-h-[44px] rounded-lg border bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                          errors.movingTo ? "border-red-500" : "border-slate-200"
                        }`}
                      />
                      {errors.movingTo && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.movingTo.message}
                        </p>
                      )}
                    </div>

                    {/* Preferred Moving Date */}
                    <div>
                      <label
                        htmlFor="cs-movingDate"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                      >
                        Preferred Moving Date{" "}
                        <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="cs-movingDate"
                        type="date"
                        {...register("movingDate")}
                        className={`w-full min-h-[44px] rounded-lg border bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                          errors.movingDate ? "border-red-500" : "border-slate-200"
                        }`}
                      />
                      {errors.movingDate && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.movingDate.message}
                        </p>
                      )}
                    </div>

                    {/* Move Size / Service */}
                    <div>
                      <label
                        htmlFor="cs-moveSize"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                      >
                        Move Size / Service{" "}
                        <span className="text-[#F97316]">*</span>
                      </label>
                      <select
                        id="cs-moveSize"
                        {...register("moveSize")}
                        className={`w-full min-h-[44px] rounded-lg border bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                          errors.moveSize ? "border-red-500" : "border-slate-200"
                        }`}
                      >
                        <option value="">Select Move Size or Service...</option>
                        {MOVE_SIZE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.moveSize && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.moveSize.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Full-Width Additional Move Details */}
                  <div>
                    <label
                      htmlFor="cs-details"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
                    >
                      Additional Move Details
                    </label>
                    <textarea
                      id="cs-details"
                      rows={3}
                      placeholder="Additional Move Details (Stairs, elevator, heavy items, or packing needs)"
                      {...register("details")}
                      className="w-full min-h-[88px] rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors"
                    />
                    {errors.details && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.details.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                      transition={{ duration: 0.18 }}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-bold py-4 px-6 shadow-lg disabled:opacity-70 transition-colors cursor-pointer text-sm sm:text-base"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          <span>Sending Your Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Get My Free Estimate</span>
                          <ArrowRightIcon
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </>
            )}
          </div>
        </FadeUpReveal>
      </div>
    </section>
  );
}
