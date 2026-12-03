import Image from "next/image";
import {
  WHY_CHOOSE_FEATURED_CARDS,
  WHY_CHOOSE_SECONDARY_ITEMS,
  type HeadingTag,
  type WhyChooseFeaturedCard,
  type WhyChooseItem,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  FadeUpReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export type WhyChooseSecondaryCard = Pick<
  WhyChooseItem,
  "id" | "number" | "title" | "description"
>;

export interface WhyChooseUsProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  featuredCards?: WhyChooseFeaturedCard[];
  secondaryItems?: WhyChooseSecondaryCard[];
}

export default function WhyChooseUs({
  id,
  headingTag: Heading = "h2",
  eyebrow = "Why Choose ELA Moving",
  title = "Moving Made Simple.",
  highlightedTitle = "Service You Can Trust.",
  description = "Every relocation is backed by punctual local crews, careful furniture protection, and clear communication.",
  featuredCards = WHY_CHOOSE_FEATURED_CARDS,
  secondaryItems = WHY_CHOOSE_SECONDARY_ITEMS,
}: WhyChooseUsProps) {
  const headingId = id ? `${id}-heading` : "why-choose-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-[#F5F7FA] py-14 md:py-20 lg:py-24 border-y border-[#E5E7EB]"
    >
      <Container>
        <FadeUpReveal className="mx-auto max-w-2xl text-center">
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
          <p className="mt-3 text-base text-[#64748B]">{description}</p>
        </FadeUpReveal>

        {/* Staggered Staircase Feature Cards */}
        {featuredCards.length > 0 && (
          <StaggerContainer
            as="ul"
            className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start"
          >
            {featuredCards.map((card) => (
              <StaggerItem
                key={card.id}
                as="li"
                hoverLift
                className={card.offsetClass ?? ""}
              >
                <article className="group overflow-hidden rounded-2xl bg-white border border-[#E5E7EB] shadow-sm hover:shadow-xl transition-all duration-300">
                  <figure className="relative aspect-[16/10] w-full overflow-hidden chamfer-tr bg-[#10243E]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-4 top-4 rounded-full bg-[#F46B35] px-3 py-1 text-xs font-extrabold text-white shadow"
                    >
                      {card.number}
                    </span>
                  </figure>
                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl font-extrabold text-[#10243E]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {card.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        {/* Secondary Verified Feature Bars */}
        {secondaryItems.length > 0 && (
          <StaggerContainer
            as="ul"
            className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {secondaryItems.map((item) => (
              <StaggerItem key={item.id} as="li">
                <article className="flex items-start gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10243E] text-sm font-extrabold text-[#F46B35]"
                  >
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#10243E]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </Container>
    </section>
  );
}
