"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import {
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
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
      className="bg-[#10243E] py-14 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-24 text-white"
    >
      <div className="mx-auto max-w-[1440px] px-0 lg:px-2 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Deep Navy Copy & Direct Contact Details */}
        <FadeUpReveal className="lg:col-span-5 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F46B35]">
              Let&apos;s Get Moving
            </span>
            <h2 className="heading-section mt-3 font-extrabold text-white">
              Your Next Move Starts Here.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
              Share your move details and our Greater Boston coordinators will
              prepare a clear, transparent estimate tailored to your schedule.
            </p>
          </div>

          <div className="space-y-5 pt-2">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F46B35]">
                <PhoneIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Phone
                </p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="mt-0.5 block text-xl font-bold text-white hover:text-[#F46B35] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F46B35]">
                <EnvelopeIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </p>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="mt-0.5 block text-base sm:text-lg font-semibold text-white hover:text-[#F46B35] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F46B35]">
                <ClockIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Business Hours
                </p>
                <p className="mt-0.5 text-base font-semibold text-white">
                  {COMPANY_INFO.hours}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Serving Greater Boston, MA &amp; Surrounding Communities
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 pt-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div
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
              </div>
              <span className="text-sm font-semibold text-white">
                5.0 Google Rating (100+ Verified Reviews)
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-300">
              <ShieldCheckIcon
                className="h-5 w-5 shrink-0 text-[#22C55E]"
                aria-hidden="true"
              />
              <span>
                Licensed &amp; Insured &bull; {COMPANY_INFO.usdot} &bull;{" "}
                {COMPANY_INFO.mcNumber}
              </span>
            </div>
          </div>
        </FadeUpReveal>

        {/* Right Column: Crisp White Estimate Form Container */}
        <FadeUpReveal delay={0.08} className="lg:col-span-7">
          <div className="w-full rounded-xl bg-white p-6 sm:p-8 lg:p-10 text-[#10243E] shadow-2xl">
            {submittedData ? (
              <motion.div
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
                  <CheckCircleIcon className="h-10 w-10" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-[#10243E]">
                  Estimate Request Confirmed
                </h3>
                <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#64748B]">
                  Thank you,{" "}
                  <span className="font-semibold text-[#10243E]">
                    {submittedData.firstName} {submittedData.lastName}
                  </span>
                  ! We received your{" "}
                  <span className="font-semibold text-[#10243E]">
                    {submittedData.moveSize}
                  </span>{" "}
                  request from{" "}
                  <span className="font-semibold text-[#10243E]">
                    {submittedData.movingFrom}
                  </span>{" "}
                  to{" "}
                  <span className="font-semibold text-[#10243E]">
                    {submittedData.movingTo}
                  </span>
                  . Our team will reach out shortly.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#10243E] px-5 text-sm font-semibold text-white hover:bg-[#173254] transition-colors"
                  >
                    <PhoneIcon className="h-4 w-4 text-[#F46B35]" />
                    <span>Call {COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex h-12 items-center justify-center rounded-lg border border-[#E5E7EB] px-5 text-sm font-semibold text-[#10243E] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                <div className="mb-6">
                  <h3 className="heading-sub font-extrabold text-[#10243E]">
                    Request Your Free Moving Estimate
                  </h3>
                  <p className="mt-1.5 text-sm text-[#64748B]">
                    Fill out your move details below for a fast, no-obligation
                    quote.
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
                        className="block text-xs font-semibold text-[#10243E] mb-1.5"
                      >
                        First Name <span className="text-[#F46B35]">*</span>
                      </label>
                      <input
                        id="cs-firstName"
                        type="text"
                        placeholder="First Name"
                        autoComplete="given-name"
                        {...register("firstName")}
                        className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                          errors.firstName ? "border-red-500" : "border-[#E5E7EB]"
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
                        className="block text-xs font-semibold text-[#10243E] mb-1.5"
                      >
                        Last Name <span className="text-[#F46B35]">*</span>
                      </label>
                      <input
                        id="cs-lastName"
                        type="text"
                        placeholder="Last Name"
                        autoComplete="family-name"
                        {...register("lastName")}
                        className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                          errors.lastName ? "border-red-500" : "border-[#E5E7EB]"
                        }`}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.lastName.message}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="cs-phone"
                        className="block text-xs font-semibold text-[#10243E] mb-1.5"
                      >
                        Phone <span className="text-[#F46B35]">*</span>
                      </label>
                      <input
                        id="cs-phone"
                        type="tel"
                        placeholder="(781) 555-0199"
                        autoComplete="tel"
                        {...register("phone")}
                        className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                          errors.phone ? "border-red-500" : "border-[#E5E7EB]"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="cs-email"
                        className="block text-xs font-semibold text-[#10243E] mb-1.5"
                      >
                        Email <span className="text-[#F46B35]">*</span>
                      </label>
                      <input
                        id="cs-email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        {...register("email")}
                        className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                          errors.email ? "border-red-500" : "border-[#E5E7EB]"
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
                        className="block text-xs font-semibold text-[#10243E] mb-1.5"
                      >
                        Moving From <span className="text-[#F46B35]">*</span>
                      </label>
                      <input
                        id="cs-movingFrom"
                        type="text"
                        placeholder="City or ZIP (e.g., Boston, MA)"
                        {...register("movingFrom")}
                        className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                          errors.movingFrom ? "border-red-500" : "border-[#E5E7EB]"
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
                        className="block text-xs font-semibold text-[#10243E] mb-1.5"
                      >
                        Moving To <span className="text-[#F46B35]">*</span>
                      </label>
                      <input
                        id="cs-movingTo"
                        type="text"
                        placeholder="City or ZIP (e.g., Cambridge, MA)"
                        {...register("movingTo")}
                        className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                          errors.movingTo ? "border-red-500" : "border-[#E5E7EB]"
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
                        className="block text-xs font-semibold text-[#10243E] mb-1.5"
                      >
                        Preferred Moving Date{" "}
                        <span className="text-[#F46B35]">*</span>
                      </label>
                      <input
                        id="cs-movingDate"
                        type="date"
                        {...register("movingDate")}
                        className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                          errors.movingDate ? "border-red-500" : "border-[#E5E7EB]"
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
                        className="block text-xs font-semibold text-[#10243E] mb-1.5"
                      >
                        Move Size / Service{" "}
                        <span className="text-[#F46B35]">*</span>
                      </label>
                      <select
                        id="cs-moveSize"
                        {...register("moveSize")}
                        className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                          errors.moveSize ? "border-red-500" : "border-[#E5E7EB]"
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

                  {/* Additional Move Details */}
                  <div>
                    <label
                      htmlFor="cs-details"
                      className="block text-xs font-semibold text-[#10243E] mb-1.5"
                    >
                      Additional Move Details
                    </label>
                    <textarea
                      id="cs-details"
                      rows={3}
                      placeholder="Stairs, elevator access, heavy or specialty items, packing needs..."
                      {...register("details")}
                      className="w-full min-h-[92px] rounded-lg border border-[#E5E7EB] bg-[#F5F7FA] px-4 py-3 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all"
                    />
                    {errors.details && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.details.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={
                        shouldReduceMotion ? undefined : { scale: 1.01 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.99 }
                      }
                      transition={{ duration: 0.16 }}
                      className="flex w-full h-[52px] items-center justify-center gap-2 rounded-lg bg-[#F46B35] hover:bg-[#E05A24] text-white font-semibold px-6 shadow-md disabled:opacity-70 transition-colors cursor-pointer text-[15px] sm:text-base"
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
