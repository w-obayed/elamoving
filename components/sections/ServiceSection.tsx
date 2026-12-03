import {
  MOVING_SERVICES,
  type HeadingTag,
  type MovingService,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { FadeUpReveal } from "@/components/common/MotionPrimitives";
import ServicesShowcase from "./ServicesShowcase";

export interface ServiceSectionProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  services?: MovingService[];
  backgroundVariant?: "white" | "light";
}

export default function ServiceSection({
  id = "services",
  headingTag: Heading = "h2",
  eyebrow = "Our Moving Services",
  title = "Complete Moving",
  highlightedTitle = "Solutions",
  description = "Explore our five specialized residential, commercial, packing, storage, and piano moving services across Greater Boston.",
  services = MOVING_SERVICES,
  backgroundVariant = "white",
}: ServiceSectionProps) {
  const bgClass =
    backgroundVariant === "light"
      ? "bg-[#F5F7FA] border-y border-[#E5E7EB]"
      : "bg-white";
  const headingId = id ? `${id}-heading` : "services-section-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${bgClass} py-16 md:py-20 lg:py-24 scroll-mt-24`}
    >
      <Container>
        <FadeUpReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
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
          </div>
          {description && (
            <p className="max-w-md text-sm sm:text-base text-[#64748B] leading-relaxed">
              {description}
            </p>
          )}
        </FadeUpReveal>

        <ServicesShowcase services={services} />
      </Container>
    </section>
  );
}
