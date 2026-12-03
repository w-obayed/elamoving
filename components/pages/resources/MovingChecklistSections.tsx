import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import {
  MOVING_DAY_CHECKLIST_PHASES,
  buildResourcePageJsonLd,
} from "@/data/resourcesData";
import Container from "@/components/common/Container";
import JsonLd from "@/components/common/JsonLd";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import {
  InnerPageHero,
  CTASection,
  RelatedLinksSection,
} from "@/components/sections";

export default function MovingChecklistSections() {
  const jsonLd = buildResourcePageJsonLd(
    "Moving Day Checklist",
    "/resources/moving-day-checklist",
    "Week-by-week Greater Boston moving preparation and moving-day checklist from ELA Moving."
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources/faq" },
          { label: "Moving Day Checklist" },
        ]}
        title="Moving Day"
        highlightedTitle="Checklist & Timeline"
        description="Stay organized from six weeks before your move through final furniture placement with our step-by-step Greater Boston relocation checklist."
      />

      <section
        aria-labelledby="checklist-timeline-heading"
        className="bg-white py-14 md:py-20 lg:py-24"
      >
        <Container>
          <FadeUpReveal className="max-w-2xl">
            <SectionEyebrow>Step-by-Step Preparation</SectionEyebrow>
            <h2
              id="checklist-timeline-heading"
              className="heading-section mt-4 font-extrabold uppercase text-[#10243E]"
            >
              Your Four-Stage{" "}
              <span className="text-[#F46B35]">Relocation Plan</span>
            </h2>
            <p className="mt-3 text-base text-[#64748B] leading-relaxed">
              Checking off permits, elevator bookings, and room labeling early
              keeps moving day calm, efficient, and on budget.
            </p>
          </FadeUpReveal>

          <StaggerContainer
            as="ol"
            className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {MOVING_DAY_CHECKLIST_PHASES.map((phase) => (
              <StaggerItem key={phase.phase} as="li">
                <article className="h-full rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F46B35] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                      {phase.phase}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      {phase.timeframe}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-[#10243E]">
                    {phase.title}
                  </h3>

                  <ul className="mt-5 space-y-3">
                    {phase.tasks.map((task) => (
                      <li key={task} className="flex items-start gap-2.5">
                        <CheckCircleIcon
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#F46B35]"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-relaxed text-[#10243E]">
                          {task}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      <CTASection
        align="center"
        overlayStyle="gradient"
        eyebrow="Want Help With Packing Too?"
        title="Check Packing Off"
        highlightedTitle="Your To-Do List"
        description="Combine our professional packing crew with your moving date so dishes, closets, and fragile items are wrapped and ready."
        backgroundImage={{
          src: "/images/photo_6077715127613462548_w.jpg",
          alt: "ELA Moving packing tape and supplies",
        }}
        primaryAction={{
          label: "Get a Free Estimate",
          href: "/contact/get-a-free-estimate",
          variant: "primary",
          icon: "arrow",
        }}
        secondaryAction={{
          label: `Call ${COMPANY_INFO.phoneDisplay}`,
          href: COMPANY_INFO.phoneHref,
          variant: "light",
          icon: "phone",
        }}
      />

      <RelatedLinksSection
        title="Helpful Moving"
        highlightedTitle="Resources & Services"
        services={[
          {
            label: "Moving FAQ",
            href: "/resources/faq",
            description: "Answers on quotes, COIs, permits, packing, and storage.",
          },
          {
            label: "Packing Services",
            href: "/packing",
            description: "Full-household and fragile-only packing specialists.",
          },
          {
            label: "Moving Insurance & COI",
            href: "/contact/insurance",
            description: "Building Certificate of Insurance and valuation options.",
          },
          {
            label: "Local Movers",
            href: "/moving-services/local-movers",
            description: "Greater Boston residential and apartment moving crews.",
          },
        ]}
      />
    </>
  );
}
