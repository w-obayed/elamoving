"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import {
  PhoneIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";
import { COMPANY_INFO, MOVE_SIZE_OPTIONS } from "@/data/siteData";

const estimateFormSchema = z.object({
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

export type EstimateFormValues = z.infer<typeof estimateFormSchema>;

export function mapDefaultServiceToMoveSize(service?: string): string {
  if (!service) return "";
  const lower = service.toLowerCase();
  if (lower.includes("commercial")) return "Commercial Office";
  if (lower.includes("packing")) return "Packing Services";
  if (lower.includes("storage")) return "Storage Services";
  if (lower.includes("piano") || lower.includes("organ")) {
    return "Piano & Specialty Item";
  }
  if (lower.includes("long-distance") || lower.includes("long distance")) {
    return "Long-Distance Move";
  }
  if (lower.includes("residential")) return "3+ Bedroom Home";
  return "";
}

export interface EstimateFormProps {
  defaultService?: string;
  defaultFrom?: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  moveSizeOptions?: readonly string[];
  className?: string;
}

export default function EstimateForm({
  defaultService,
  defaultFrom,
  heading = "Request Your Free Moving Estimate",
  subheading = "Fill out your move details below for a fast, no-obligation quote.",
  submitLabel = "Get My Free Estimate",
  moveSizeOptions = MOVE_SIZE_OPTIONS,
  className = "",
}: EstimateFormProps) {
  const formId = useId();
  const shouldReduceMotion = useReducedMotion();
  const [submittedData, setSubmittedData] = useState<EstimateFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EstimateFormValues>({
    resolver: zodResolver(estimateFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      movingFrom: defaultFrom ?? "",
      movingTo: "",
      movingDate: "",
      moveSize: mapDefaultServiceToMoveSize(defaultService),
      details: "",
    },
  });

  const onSubmit = async (data: EstimateFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    setSubmittedData(data);
    reset();
  };

  return (
    <div
      className={`w-full rounded-xl bg-white p-6 sm:p-8 lg:p-10 text-[#10243E] shadow-2xl ${className}`.trim()}
    >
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
            <strong className="font-semibold text-[#10243E]">
              {submittedData.firstName} {submittedData.lastName}
            </strong>
            ! We received your{" "}
            <strong className="font-semibold text-[#10243E]">
              {submittedData.moveSize}
            </strong>{" "}
            request from{" "}
            <strong className="font-semibold text-[#10243E]">
              {submittedData.movingFrom}
            </strong>{" "}
            to{" "}
            <strong className="font-semibold text-[#10243E]">
              {submittedData.movingTo}
            </strong>
            . Our team will reach out shortly.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#10243E] px-5 text-sm font-semibold text-white hover:bg-[#173254] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
            >
              <PhoneIcon className="h-4 w-4 text-[#F46B35]" aria-hidden="true" />
              <span>Call {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmittedData(null)}
              className="inline-flex h-12 items-center justify-center rounded-lg border border-[#E5E7EB] px-5 text-sm font-semibold text-[#10243E] hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        </motion.div>
      ) : (
        <>
          <div className="mb-6">
            <h3
              id={`${formId}-form-title`}
              className="heading-sub font-extrabold text-[#10243E]"
            >
              {heading}
            </h3>
            <p className="mt-1.5 text-sm text-[#64748B]">{subheading}</p>
          </div>

          <form
            aria-labelledby={`${formId}-form-title`}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4"
          >
            {/* Contact Information Fieldset */}
            <fieldset className="border-0 p-0 m-0 min-w-0">
              <legend className="sr-only">Customer Contact Information</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* First Name */}
                <div>
                  <label
                    htmlFor={`${formId}-firstName`}
                    className="block text-xs font-semibold text-[#10243E] mb-1.5"
                  >
                    First Name{" "}
                    <span aria-hidden="true" className="text-[#F46B35]">
                      *
                    </span>
                  </label>
                  <input
                    id={`${formId}-firstName`}
                    type="text"
                    placeholder="First Name"
                    autoComplete="given-name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={
                      errors.firstName
                        ? `${formId}-firstName-error`
                        : undefined
                    }
                    {...register("firstName")}
                    className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                      errors.firstName ? "border-red-500" : "border-[#E5E7EB]"
                    }`}
                  />
                  {errors.firstName && (
                    <p
                      id={`${formId}-firstName-error`}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600"
                    >
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label
                    htmlFor={`${formId}-lastName`}
                    className="block text-xs font-semibold text-[#10243E] mb-1.5"
                  >
                    Last Name{" "}
                    <span aria-hidden="true" className="text-[#F46B35]">
                      *
                    </span>
                  </label>
                  <input
                    id={`${formId}-lastName`}
                    type="text"
                    placeholder="Last Name"
                    autoComplete="family-name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={
                      errors.lastName ? `${formId}-lastName-error` : undefined
                    }
                    {...register("lastName")}
                    className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                      errors.lastName ? "border-red-500" : "border-[#E5E7EB]"
                    }`}
                  />
                  {errors.lastName && (
                    <p
                      id={`${formId}-lastName-error`}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600"
                    >
                      {errors.lastName.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor={`${formId}-phone`}
                    className="block text-xs font-semibold text-[#10243E] mb-1.5"
                  >
                    Phone{" "}
                    <span aria-hidden="true" className="text-[#F46B35]">
                      *
                    </span>
                  </label>
                  <input
                    id={`${formId}-phone`}
                    type="tel"
                    inputMode="tel"
                    placeholder="(781) 555-0199"
                    autoComplete="tel"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? `${formId}-phone-error` : undefined
                    }
                    {...register("phone")}
                    className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                      errors.phone ? "border-red-500" : "border-[#E5E7EB]"
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id={`${formId}-phone-error`}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600"
                    >
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor={`${formId}-email`}
                    className="block text-xs font-semibold text-[#10243E] mb-1.5"
                  >
                    Email{" "}
                    <span aria-hidden="true" className="text-[#F46B35]">
                      *
                    </span>
                  </label>
                  <input
                    id={`${formId}-email`}
                    type="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? `${formId}-email-error` : undefined
                    }
                    {...register("email")}
                    className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                      errors.email ? "border-red-500" : "border-[#E5E7EB]"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id={`${formId}-email-error`}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Move Logistics & Service Fieldset */}
            <fieldset className="border-0 p-0 m-0 min-w-0 space-y-4">
              <legend className="sr-only">
                Move Locations, Preferred Date, and Service Type
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Moving From */}
                <div>
                  <label
                    htmlFor={`${formId}-movingFrom`}
                    className="block text-xs font-semibold text-[#10243E] mb-1.5"
                  >
                    Moving From{" "}
                    <span aria-hidden="true" className="text-[#F46B35]">
                      *
                    </span>
                  </label>
                  <input
                    id={`${formId}-movingFrom`}
                    type="text"
                    placeholder="City or ZIP (e.g., Boston, MA)"
                    autoComplete="address-level2"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.movingFrom)}
                    aria-describedby={
                      errors.movingFrom
                        ? `${formId}-movingFrom-error`
                        : undefined
                    }
                    {...register("movingFrom")}
                    className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                      errors.movingFrom ? "border-red-500" : "border-[#E5E7EB]"
                    }`}
                  />
                  {errors.movingFrom && (
                    <p
                      id={`${formId}-movingFrom-error`}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600"
                    >
                      {errors.movingFrom.message}
                    </p>
                  )}
                </div>

                {/* Moving To */}
                <div>
                  <label
                    htmlFor={`${formId}-movingTo`}
                    className="block text-xs font-semibold text-[#10243E] mb-1.5"
                  >
                    Moving To{" "}
                    <span aria-hidden="true" className="text-[#F46B35]">
                      *
                    </span>
                  </label>
                  <input
                    id={`${formId}-movingTo`}
                    type="text"
                    placeholder="City or ZIP (e.g., Cambridge, MA)"
                    autoComplete="off"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.movingTo)}
                    aria-describedby={
                      errors.movingTo ? `${formId}-movingTo-error` : undefined
                    }
                    {...register("movingTo")}
                    className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                      errors.movingTo ? "border-red-500" : "border-[#E5E7EB]"
                    }`}
                  />
                  {errors.movingTo && (
                    <p
                      id={`${formId}-movingTo-error`}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600"
                    >
                      {errors.movingTo.message}
                    </p>
                  )}
                </div>

                {/* Preferred Moving Date */}
                <div>
                  <label
                    htmlFor={`${formId}-movingDate`}
                    className="block text-xs font-semibold text-[#10243E] mb-1.5"
                  >
                    Preferred Moving Date{" "}
                    <span aria-hidden="true" className="text-[#F46B35]">
                      *
                    </span>
                  </label>
                  <input
                    id={`${formId}-movingDate`}
                    type="date"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.movingDate)}
                    aria-describedby={
                      errors.movingDate
                        ? `${formId}-movingDate-error`
                        : undefined
                    }
                    {...register("movingDate")}
                    className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                      errors.movingDate ? "border-red-500" : "border-[#E5E7EB]"
                    }`}
                  />
                  {errors.movingDate && (
                    <p
                      id={`${formId}-movingDate-error`}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600"
                    >
                      {errors.movingDate.message}
                    </p>
                  )}
                </div>

                {/* Move Size / Service */}
                <div>
                  <label
                    htmlFor={`${formId}-moveSize`}
                    className="block text-xs font-semibold text-[#10243E] mb-1.5"
                  >
                    Move Size / Service{" "}
                    <span aria-hidden="true" className="text-[#F46B35]">
                      *
                    </span>
                  </label>
                  <select
                    id={`${formId}-moveSize`}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.moveSize)}
                    aria-describedby={
                      errors.moveSize ? `${formId}-moveSize-error` : undefined
                    }
                    {...register("moveSize")}
                    className={`w-full h-12 rounded-lg border bg-[#F5F7FA] px-4 text-base sm:text-[15px] text-[#10243E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all ${
                      errors.moveSize ? "border-red-500" : "border-[#E5E7EB]"
                    }`}
                  >
                    <option value="">Select Move Size or Service...</option>
                    {moveSizeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.moveSize && (
                    <p
                      id={`${formId}-moveSize-error`}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600"
                    >
                      {errors.moveSize.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Additional Move Details */}
              <div>
                <label
                  htmlFor={`${formId}-details`}
                  className="block text-xs font-semibold text-[#10243E] mb-1.5"
                >
                  Additional Move Details
                </label>
                <textarea
                  id={`${formId}-details`}
                  rows={3}
                  placeholder="Stairs, elevator access, heavy or specialty items, packing needs..."
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={
                    errors.details ? `${formId}-details-error` : undefined
                  }
                  {...register("details")}
                  className="w-full min-h-[92px] rounded-lg border border-[#E5E7EB] bg-[#F5F7FA] px-4 py-3 text-base sm:text-[15px] text-[#10243E] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F46B35] focus:border-transparent transition-all"
                />
                {errors.details && (
                  <p
                    id={`${formId}-details-error`}
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-600"
                  >
                    {errors.details.message}
                  </p>
                )}
              </div>
            </fieldset>

            {/* Submit Button */}
            <div className="pt-2">
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.16 }}
                className="flex w-full h-[52px] items-center justify-center gap-2 rounded-lg bg-[#F46B35] hover:bg-[#E05A24] text-white font-semibold px-6 shadow-md disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10243E] focus-visible:ring-offset-2 transition-colors cursor-pointer text-[15px] sm:text-base"
              >
                {isSubmitting ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                    />
                    <span>Sending Your Request...</span>
                  </>
                ) : (
                  <>
                    <span>{submitLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
