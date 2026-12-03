import { ChevronDownIcon } from "@heroicons/react/24/solid";
import type { FAQItem, HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";
import JsonLd from "@/components/common/JsonLd";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import { FadeUpReveal } from "@/components/common/MotionPrimitives";

export interface FAQSectionProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  items: FAQItem[];
  backgroundVariant?: "white" | "light";
  includeJsonLd?: boolean;
}

export default function FAQSection({
  id = "faq",
  headingTag: Heading = "h2",
  eyebrow = "Frequently Asked Questions",
  title = "Common Moving",
  highlightedTitle = "Questions",
  description,
  items,
  backgroundVariant = "white",
  includeJsonLd = false,
}: FAQSectionProps) {
  if (items.length === 0) return null;

  const headingId = id ? `${id}-heading` : "faq-section-heading";
  const bgClass =
    backgroundVariant === "light"
      ? "bg-[#F5F7FA] border-y border-[#E5E7EB]"
      : "bg-white";

  const faqJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${bgClass} py-16 md:py-20 lg:py-24 scroll-mt-24`}
    >
      {includeJsonLd && <JsonLd data={faqJsonLd} />}

      <Container size="narrow">
        <FadeUpReveal className="text-center">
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
          {description && (
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#64748B]">
              {description}
            </p>
          )}
        </FadeUpReveal>

        <div className="mt-10 space-y-4">
          {items.map((item) => (
            <details
              key={item.id}
              className="group rounded-2xl border border-[#E5E7EB] bg-white px-6 py-5 shadow-xs open:border-[#F46B35]/50 transition-colors"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base sm:text-lg font-bold text-[#10243E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] rounded-lg [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDownIcon
                  className="h-5 w-5 shrink-0 text-[#F46B35] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 border-t border-[#E5E7EB] pt-3 text-sm sm:text-base leading-relaxed text-[#64748B]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
