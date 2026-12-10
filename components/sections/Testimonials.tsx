import {
  CUSTOMER_REVIEWS,
  type CustomerReview,
  type HeadingTag,
} from "@/data/siteData";
import Container from "@/components/common/Container";
import TestimonialSlider from "./TestimonialSlider";

export interface TestimonialsProps {
  id?: string;
  headingTag?: HeadingTag;
  reviews?: CustomerReview[];
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  ratingScore?: string;
  ratingSummary?: string;
  backgroundVariant?: "white" | "light";
}

export default function Testimonials({
  id = "reviews",
  headingTag = "h2",
  reviews = CUSTOMER_REVIEWS,
  eyebrow,
  title,
  highlightedTitle,
  description,
  ratingScore,
  ratingSummary,
  backgroundVariant = "white",
}: TestimonialsProps) {
  const bgClass =
    backgroundVariant === "light"
      ? "bg-[#F5F7FA] border-y border-[#E5E7EB]"
      : "bg-white";
  const headingId = id ? `${id}-heading` : "testimonials-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${bgClass} py-16 md:py-20 lg:py-24 scroll-mt-24`}
    >
      <Container>
        <TestimonialSlider
          reviews={reviews}
          headingTag={headingTag}
          headingId={headingId}
          eyebrow={eyebrow}
          title={title}
          highlightedTitle={highlightedTitle}
          description={description}
          ratingScore={ratingScore}
          ratingSummary={ratingSummary}
        />
      </Container>
    </section>
  );
}
