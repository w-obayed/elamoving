import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import {
  UPCOMING_BLOG_TOPICS,
  buildResourcePageJsonLd,
} from "@/data/resourcesData";
import Container from "@/components/common/Container";
import JsonLd from "@/components/common/JsonLd";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import VerifiedPlaceholderNote from "@/components/common/VerifiedPlaceholderNote";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { InnerPageHero, CTASection } from "@/components/sections";

const PUBLISHED_RESOURCE_GUIDES = [
  {
    label: "Moving Day Checklist",
    href: "/resources/moving-day-checklist",
    description:
      "Our complete four-stage relocation timeline from 6 weeks out to final room placement.",
  },
  {
    label: "Frequently Asked Questions",
    href: "/resources/faq",
    description:
      "Quick answers on free estimates, Boston permits, building COIs, packing, and storage.",
  },
  {
    label: "Boston Moving Guide",
    href: "/locations/boston",
    description:
      "Brownstones, high-rise elevator windows, street permits, and Metro Boston neighborhoods.",
  },
  {
    label: "Professional Packing Guide",
    href: "/packing",
    description:
      "How full-household and fragile-only packing protect dishes, artwork, and wardrobes.",
  },
] as const;

export default function BlogPageSections() {
  const jsonLd = buildResourcePageJsonLd(
    "ELA Moving Boston Blog & Relocation Guides",
    "/blog",
    "Greater Boston moving advice, permit tips, and relocation planning guides from ELA Moving.",
    "Blog"
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources/moving-day-checklist" },
          { label: "Blog" },
        ]}
        title="ELA Moving"
        highlightedTitle="Blog & Relocation Hub"
        description="Practical moving tips, Greater Boston neighborhood logistics, packing advice, and commercial relocation planning."
      />

      {/* Active Relocation Guides Available Right Now */}
      <section
        aria-labelledby="active-guides-heading"
        className="bg-white py-14 md:py-20 lg:py-24"
      >
        <Container className="space-y-14">
          <div>
            <FadeUpReveal className="max-w-2xl">
              <SectionEyebrow>Available Planning Guides</SectionEyebrow>
              <h2
                id="active-guides-heading"
                className="heading-section mt-4 font-extrabold uppercase text-[#10243E]"
              >
                Essential Moving{" "}
                <span className="text-[#F46B35]">Resources</span>
              </h2>
              <p className="mt-3 text-base text-[#64748B]">
                Start planning your upcoming Greater Boston or interstate move
                with our core preparation guides below.
              </p>
            </FadeUpReveal>

            <StaggerContainer
              as="ul"
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {PUBLISHED_RESOURCE_GUIDES.map((guide) => (
                <StaggerItem key={guide.href} as="li">
                  <Link
                    href={guide.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6 hover:border-[#F46B35] hover:bg-white hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-all"
                  >
                    <div>
                      <h3 className="text-lg font-extrabold text-[#10243E] group-hover:text-[#F46B35] transition-colors">
                        {guide.label}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {guide.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F46B35]">
                      <span>Read Guide</span>
                      <ArrowRightIcon
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Upcoming Editorial Articles Placeholder */}
          <div className="border-t border-[#E5E7EB] pt-14 space-y-8">
            <VerifiedPlaceholderNote
              title="Upcoming Editorial Blog Articles"
              description="Full-length neighborhood moving articles and seasonal relocation guides are currently in editorial preparation. The topic cards below indicate planned editorial coverage."
              pendingItems={UPCOMING_BLOG_TOPICS.map((t) => t.title)}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {UPCOMING_BLOG_TOPICS.map((topic) => (
                <article
                  key={topic.title}
                  className="rounded-2xl border border-dashed border-[#E5E7EB] bg-[#F5F7FA]/70 p-6"
                >
                  <span className="inline-block rounded-full bg-[#10243E]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#10243E]">
                    Planned Topic &bull; {topic.category}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-[#10243E]">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {topic.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        align="center"
        overlayStyle="gradient"
        eyebrow="Need Personalized Advice?"
        title="Talk With a Boston"
        highlightedTitle="Moving Coordinator"
        description="Have a specific question about street permits, stairs, or packing? Call our local team or request a custom estimate."
        backgroundImage={{
          src: "/images/hero-boston-truck.jpg",
          alt: "ELA Moving truck in Greater Boston",
        }}
        primaryAction={{
          label: `Call ${COMPANY_INFO.phoneDisplay}`,
          href: COMPANY_INFO.phoneHref,
          variant: "primary",
          icon: "phone",
        }}
        secondaryAction={{
          label: "Get a Free Estimate",
          href: "/contact/get-a-free-estimate",
          variant: "light",
          icon: "arrow",
        }}
      />
    </>
  );
}
