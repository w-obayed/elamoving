import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import {
  COMMITMENT_STEPS,
  type HeadingTag,
  type ProcessStepItem,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export interface ProcessStepsProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  steps?: ProcessStepItem[];
}

export default function ProcessSteps({
  id,
  headingTag: Heading = "h2",
  eyebrow = "Our Commitment",
  title = "More Than Moving.",
  highlightedTitle = "We're Moving What Matters.",
  description = "From the first phone call to the final box placed in your new space, every move follows our three-part standard.",
  steps = COMMITMENT_STEPS,
}: ProcessStepsProps) {
  const headingId = id ? `${id}-heading` : "process-steps-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-[#F5F7FA] py-16 md:py-20 lg:py-24 border-y border-[#E5E7EB]"
    >
      <Container>
        <FadeUpReveal className="mx-auto max-w-3xl text-center">
          {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
          <Heading
            id={headingId}
            className="heading-section mt-4 font-extrabold uppercase text-[#10243E]"
          >
            {title}{" "}
            {highlightedTitle && (
              <span className="text-[#F46B35]">{highlightedTitle}</span>
            )}
          </Heading>
          <p className="mt-4 text-base text-[#64748B] leading-relaxed">
            {description}
          </p>
        </FadeUpReveal>

        <StaggerContainer
          as="ol"
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 relative"
        >
          {steps.map((item, idx) => (
            <StaggerItem
              key={item.step}
              as="li"
              className="relative flex flex-col"
            >
              <article className="flex flex-1 flex-col">
                {/* Top Chamfered Photo */}
                <figure className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl chamfer-tr bg-[#10243E]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover"
                  />
                </figure>

                {/* Overlapping White Card + Straddling Orange Step Pill */}
                <div className="relative z-10 -mt-10 mx-3 flex-1 rounded-2xl border border-[#E5E7EB] bg-white p-6 pt-8 shadow-md">
                  <span className="absolute -top-4 left-6 rounded-full bg-[#F46B35] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#10243E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.body}
                  </p>
                </div>
              </article>

              {/* Desktop Gutter Arrow Connector */}
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden md:flex absolute -right-5 top-1/2 z-20 h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#F46B35] text-white shadow-md"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
