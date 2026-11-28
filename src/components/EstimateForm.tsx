"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
  TruckIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";
import { ESTIMATE_SERVICE_OPTIONS, COMPANY_INFO } from "@/data/siteData";
import { TactileScale } from "./MotionPrimitives";

const estimateSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  lastName: z.string().trim().min(2, "Last name is required"),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid 10-digit phone number")
    .regex(/^[\d\s\-()+.]{10,20}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  service: z.string().min(1, "Please select a moving service"),
});

type EstimateFormValues = z.infer<typeof estimateSchema>;

export default function EstimateForm() {
  const [submittedData, setSubmittedData] = useState<EstimateFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EstimateFormValues>({
    resolver: zodResolver(estimateSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      service: "",
    },
  });

  const onSubmit = async (data: EstimateFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    setSubmittedData(data);
    reset();
  };

  if (submittedData) {
    return (
      <div
        id="estimate-form"
        className="w-full rounded-xl bg-white p-6 sm:p-7 shadow-2xl ring-1 ring-slate-200/80"
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-col items-center text-center py-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
            <CheckCircleIcon className="h-9 w-9" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-extrabold uppercase tracking-tight text-[#0B2239]">
            Estimate Request Received!
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Thank you, <span className="font-semibold text-[#0B2239]">{submittedData.firstName}</span>! Our
            Greater Boston moving coordinator will reach out shortly about your{" "}
            <span className="font-semibold text-[#0B2239]">{submittedData.service}</span> quote.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Need immediate help? Call us directly at{" "}
            <a
              href={COMPANY_INFO.phoneHref}
              className="font-bold text-[#F97316] hover:underline"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="mt-5 inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#0B2239] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="estimate-form"
      className="w-full rounded-xl bg-white p-5 sm:p-6 shadow-2xl ring-1 ring-slate-200/80 scroll-mt-28"
    >
      <div className="text-center mb-4">
        <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0B2239]">
          Request a Free Estimate
        </h2>
        <div className="mx-auto mt-1.5 h-1 w-12 rounded-full bg-[#F97316]" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* First Name */}
          <div>
            <label htmlFor="est-first-name" className="sr-only">
              First Name
            </label>
            <div className="relative">
              <UserIcon
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="est-first-name"
                type="text"
                placeholder="First Name*"
                autoComplete="given-name"
                {...register("firstName")}
                className={`w-full min-h-[44px] rounded-md border bg-[#F8FAFC] py-2.5 pl-9 pr-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                  errors.firstName ? "border-red-500" : "border-slate-200"
                }`}
              />
            </div>
            {errors.firstName && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="est-last-name" className="sr-only">
              Last Name
            </label>
            <div className="relative">
              <UserIcon
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="est-last-name"
                type="text"
                placeholder="Last Name*"
                autoComplete="family-name"
                {...register("lastName")}
                className={`w-full min-h-[44px] rounded-md border bg-[#F8FAFC] py-2.5 pl-9 pr-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                  errors.lastName ? "border-red-500" : "border-slate-200"
                }`}
              />
            </div>
            {errors.lastName && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Phone */}
          <div>
            <label htmlFor="est-phone" className="sr-only">
              Phone Number
            </label>
            <div className="relative">
              <PhoneIcon
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="est-phone"
                type="tel"
                placeholder="Phone*"
                autoComplete="tel"
                {...register("phone")}
                className={`w-full min-h-[44px] rounded-md border bg-[#F8FAFC] py-2.5 pl-9 pr-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                  errors.phone ? "border-red-500" : "border-slate-200"
                }`}
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="est-email" className="sr-only">
              Email Address
            </label>
            <div className="relative">
              <EnvelopeIcon
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="est-email"
                type="email"
                placeholder="Email*"
                autoComplete="email"
                {...register("email")}
                className={`w-full min-h-[44px] rounded-md border bg-[#F8FAFC] py-2.5 pl-9 pr-3 text-base sm:text-sm text-[#0B2239] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                  errors.email ? "border-red-500" : "border-slate-200"
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        {/* Moving Service Select */}
        <div>
          <label htmlFor="est-service" className="sr-only">
            Moving Service
          </label>
          <div className="relative">
            <TruckIcon
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <select
              id="est-service"
              {...register("service")}
              className={`w-full min-h-[44px] appearance-none rounded-md border bg-[#F8FAFC] py-2.5 pl-9 pr-9 text-base sm:text-sm text-[#0B2239] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors ${
                errors.service ? "border-red-500" : "border-slate-200"
              }`}
            >
              <option value="">Moving Service*</option>
              {ESTIMATE_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          {errors.service && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.service.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <TactileScale className="pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#F97316] px-5 py-3 text-sm font-extrabold tracking-wide text-white shadow-md hover:bg-[#EA580C] disabled:opacity-70 transition-colors cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Sending Request...</span>
              </>
            ) : (
              <>
                <span>Get My Free Estimate</span>
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </TactileScale>

        <p className="text-center text-[11px] text-slate-500">
          No obligation &bull; Fast Greater Boston response &bull; Licensed &amp; Insured
        </p>
      </form>
    </div>
  );
}
