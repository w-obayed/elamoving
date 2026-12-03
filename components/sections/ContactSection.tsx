import {
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  StarIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import { COMPANY_INFO, type HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";
import { FadeUpReveal } from "@/components/common/MotionPrimitives";
import EstimateForm from "./EstimateForm";

export interface ContactSectionProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  description?: string;
  defaultService?: string;
  defaultFrom?: string;
  formHeading?: string;
  formSubheading?: string;
  formSubmitLabel?: string;
}

export default function ContactSection({
  id = "contact-section",
  headingTag: Heading = "h2",
  eyebrow = "Let's Get Moving",
  title = "Your Next Move Starts Here.",
  description = "Share your move details and our Greater Boston coordinators will prepare a clear, transparent estimate tailored to your schedule.",
  defaultService,
  defaultFrom,
  formHeading,
  formSubheading,
  formSubmitLabel,
}: ContactSectionProps) {
  const headingId = id ? `${id}-heading` : "contact-section-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-[#10243E] py-14 md:py-20 lg:py-24 scroll-mt-24 text-white"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Deep Navy Copy & Semantic Direct Business Contact Details */}
        <FadeUpReveal className="lg:col-span-5 space-y-8">
          <div>
            {eyebrow && (
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F46B35]">
                {eyebrow}
              </p>
            )}
            <Heading
              id={headingId}
              className="heading-section mt-3 font-extrabold text-white"
            >
              {title}
            </Heading>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
              {description}
            </p>
          </div>

          <address className="not-italic space-y-5 pt-2">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F46B35]">
                <PhoneIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Phone
                </span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="mt-0.5 inline-block rounded text-xl font-bold text-white hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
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
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </span>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="mt-0.5 inline-block rounded text-base sm:text-lg font-semibold text-white hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors break-all"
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
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Business Hours
                </span>
                <p className="mt-0.5 text-base font-semibold text-white">
                  <time dateTime={COMPANY_INFO.hoursDateTime}>
                    {COMPANY_INFO.hours}
                  </time>
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Serving Greater Boston, MA &amp; Surrounding Communities
                </p>
              </div>
            </div>
          </address>

          <div className="border-t border-white/15 pt-6 space-y-3">
            <p className="flex items-center gap-2.5">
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
              <strong className="text-sm font-semibold text-white">
                5.0 Google Rating (100+ Verified Reviews)
              </strong>
            </p>

            <p className="flex items-center gap-2 text-sm text-slate-300">
              <ShieldCheckIcon
                className="h-5 w-5 shrink-0 text-[#22C55E]"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-white">
                  Licensed &amp; Insured
                </strong>{" "}
                &bull; {COMPANY_INFO.usdot} &bull; {COMPANY_INFO.mcNumber}
              </span>
            </p>
          </div>
        </FadeUpReveal>

        {/* Right Column: Reusable Estimate Form */}
        <FadeUpReveal delay={0.08} className="lg:col-span-7">
          <EstimateForm
            defaultService={defaultService}
            defaultFrom={defaultFrom}
            heading={formHeading}
            subheading={formSubheading}
            submitLabel={formSubmitLabel}
          />
        </FadeUpReveal>
      </Container>
    </section>
  );
}
