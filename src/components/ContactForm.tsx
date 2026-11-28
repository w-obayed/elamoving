"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircleIcon,
  ArrowRightIcon,
  CalendarDaysIcon,
  MapPinIcon,
} from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import { TactileScale } from "./MotionPrimitives";

const MOVE_SIZES = [
  "Studio / 1 Bedroom",
  "2 Bedroom Apartment / Home",
  "3 Bedroom Home",
  "4+ Bedroom Home",
  "Commercial Office",
  "Specialty Item (Piano / Antique)",
] as const;

const ADDON_SERVICES = [
  { id: "packing", label: "Full or Partial Packing" },
  { id: "storage", label: "Climate-Controlled Storage" },
  { id: "piano-heavy", label: "Piano / Heavy Specialty Items" },
] as const;

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid phone number")
    .regex(/^[\d\s\-()+.]{10,20}$/, "Enter a valid phone number"),
  movingDate: z.string().optional(),
  movingFrom: z.string().trim().min(2, "Origin city or ZIP code is required"),
  movingTo: z.string().trim().min(2, "Destination city or ZIP code is required"),
  moveSize: z.string().min(1, "Please select your move size"),
  serviceTypes: z.array(z.string()).optional(),
  notes: z.string().max(1500, "Notes must be under 1,500 characters").optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactForm({
  defaultService,
}: {
  defaultService?: string;
}) {
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      movingDate: "",
      movingFrom: "",
      movingTo: "",
      moveSize:
        defaultService === "Commercial Moving"
          ? "Commercial Office"
          : defaultService === "Piano & Organ Moving"
          ? "Specialty Item (Piano / Antique)"
          : "",
      serviceTypes:
        defaultService === "Packing Services"
          ? ["Full or Partial Packing"]
          : defaultService === "Storage Services"
          ? ["Climate-Controlled Storage"]
          : [],
      notes: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitted(data);
    reset();
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-200 text-center"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
          <CheckCircleIcon className="h-10 w-10" aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-2xl font-extrabold uppercase text-[#0B2239]">
          Thank You, {submitted.fullName}!
        </h2>
        <p className="mt-3 text-slate-600 max-w-md mx-auto leading-relaxed">
          We&apos;ve received your moving inquiry from{" "}
          <span className="font-semibold text-[#0B2239]">{submitted.movingFrom}</span>{" "}
          to{" "}
          <span className="font-semibold text-[#0B2239]">{submitted.movingTo}</span>.
          An ELA Moving estimator will contact you within 1 business hour with a
          transparent, no-obligation quote.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B2239] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#102D4A] transition-colors"
          >
            Call {COMPANY_INFO.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#0B2239] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-xl ring-1 ring-slate-200">
      <div className="mb-6">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#F97316]">
          Free Moving Quote
        </span>
        <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-[#0B2239]">
          Tell Us About Your Move
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Fill out the details below and receive a transparent, customized moving
          estimate for Greater Boston &amp; beyond.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
          >
            Full Name <span className="text-[#F97316]">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            placeholder="e.g., Sarah Jenkins"
            autoComplete="name"
            {...register("fullName")}
            className={`w-full rounded-lg border bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
              errors.fullName ? "border-red-500" : "border-slate-200"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
            >
              Email Address <span className="text-[#F97316]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register("email")}
              className={`w-full rounded-lg border bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
                errors.email ? "border-red-500" : "border-slate-200"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
            >
              Phone Number <span className="text-[#F97316]">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="(781) 555-0199"
              autoComplete="tel"
              {...register("phone")}
              className={`w-full rounded-lg border bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
                errors.phone ? "border-red-500" : "border-slate-200"
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Moving From & To */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-movingFrom"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
            >
              Moving From (City / ZIP) <span className="text-[#F97316]">*</span>
            </label>
            <div className="relative">
              <MapPinIcon
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="contact-movingFrom"
                type="text"
                placeholder="e.g., Boston, MA 02116"
                {...register("movingFrom")}
                className={`w-full rounded-lg border bg-[#F8FAFC] py-3 pl-10 pr-4 text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
                  errors.movingFrom ? "border-red-500" : "border-slate-200"
                }`}
              />
            </div>
            {errors.movingFrom && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.movingFrom.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-movingTo"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
            >
              Moving To (City / ZIP) <span className="text-[#F97316]">*</span>
            </label>
            <div className="relative">
              <MapPinIcon
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F97316]"
                aria-hidden="true"
              />
              <input
                id="contact-movingTo"
                type="text"
                placeholder="e.g., Newton, MA 02458"
                {...register("movingTo")}
                className={`w-full rounded-lg border bg-[#F8FAFC] py-3 pl-10 pr-4 text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
                  errors.movingTo ? "border-red-500" : "border-slate-200"
                }`}
              />
            </div>
            {errors.movingTo && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.movingTo.message}
              </p>
            )}
          </div>
        </div>

        {/* Preferred Date & Move Size */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-movingDate"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
            >
              Preferred Moving Date
            </label>
            <div className="relative">
              <CalendarDaysIcon
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="contact-movingDate"
                type="date"
                {...register("movingDate")}
                className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-3 pl-10 pr-4 text-sm text-[#0B2239] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-moveSize"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
            >
              Move Size <span className="text-[#F97316]">*</span>
            </label>
            <select
              id="contact-moveSize"
              {...register("moveSize")}
              className={`w-full rounded-lg border bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B2239] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
                errors.moveSize ? "border-red-500" : "border-slate-200"
              }`}
            >
              <option value="">Select Move Size...</option>
              {MOVE_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}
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

        {/* Service Type Checkboxes */}
        <fieldset>
          <legend className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-2">
            Additional Services Needed
          </legend>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {ADDON_SERVICES.map((addon) => (
              <label
                key={addon.id}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B2239] hover:border-[#F97316]/60 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  value={addon.label}
                  {...register("serviceTypes")}
                  className="h-4 w-4 rounded border-slate-300 text-[#F97316] focus:ring-[#F97316] accent-[#F97316]"
                />
                <span className="text-xs sm:text-[13px]">{addon.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Additional Notes */}
        <div>
          <label
            htmlFor="contact-notes"
            className="block text-xs font-bold uppercase tracking-wider text-[#0B2239] mb-1.5"
          >
            Additional Notes (Stairs, Elevators, Specialty Items)
          </label>
          <textarea
            id="contact-notes"
            rows={4}
            placeholder="Tell us about stairs, elevator reservations, parking access, or fragile/oversized items..."
            {...register("notes")}
            className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]"
          />
          {errors.notes && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.notes.message}
            </p>
          )}
        </div>

        <TactileScale>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-6 py-3.5 text-sm sm:text-base font-extrabold uppercase tracking-wide text-white shadow-lg hover:bg-[#EA580C] disabled:opacity-70 transition-colors cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Submitting Inquiry...</span>
              </>
            ) : (
              <>
                <span>Request My Free Moving Quote</span>
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </TactileScale>
      </form>
    </div>
  );
}
