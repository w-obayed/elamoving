import { StarIcon, CheckBadgeIcon } from "@heroicons/react/24/solid";
import { CUSTOMER_REVIEWS } from "@/data/siteData";
import { buildAboutSubpageJsonLd } from "@/data/aboutData";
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
  TrustBadges,
  Testimonials,
  ContactSection,
} from "@/components/sections";

export default function ClientReviewsSections() {
  const jsonLd = buildAboutSubpageJsonLd(
    "ELA Moving Boston Client Reviews",
    "/about/client-reviews",
    "Verified 5.0-star customer reviews for ELA Moving Boston across residential, commercial, and packing moves."
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/#about" },
          { label: "Client Reviews" },
        ]}
        title="Verified Client"
        highlightedTitle="Reviews & Ratings"
        description="See what Greater Boston homeowners, apartment renters, and commercial clients say about moving with ELA Moving."
      />

      <TrustBadges />

      <section
        aria-labelledby="verified-review-cards-heading"
        className="bg-white py-14 md:py-20 lg:py-24"
      >
        <Container>
          <FadeUpReveal className="max-w-2xl">
            <SectionEyebrow>5.0★ Customer Satisfaction</SectionEyebrow>
            <h2
              id="verified-review-cards-heading"
              className="heading-section mt-4 font-extrabold uppercase text-[#10243E]"
            >
              Feedback From{" "}
              <span className="text-[#F46B35]">Greater Boston Moves</span>
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Every review below reflects real feedback from residential,
              commercial, and packing clients across Metro Boston.
            </p>
          </FadeUpReveal>

          <StaggerContainer
            as="ul"
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {CUSTOMER_REVIEWS.map((review) => (
              <StaggerItem key={review.id} as="li">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#F5F7FA] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {[...Array(review.rating)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className="h-4 w-4 text-[#F46B35]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#10243E] border border-[#E5E7EB]">
                        <CheckBadgeIcon
                          className="h-3.5 w-3.5 text-[#22C55E]"
                          aria-hidden="true"
                        />
                        <span>Verified</span>
                      </span>
                    </div>

                    <blockquote className="mt-4 text-base font-medium leading-relaxed text-[#10243E]">
                      <p>&ldquo;{review.quote}&rdquo;</p>
                    </blockquote>
                  </div>

                  <footer className="mt-6 border-t border-[#E5E7EB] pt-4">
                    <cite className="block not-italic text-sm font-extrabold text-[#10243E]">
                      {review.author}
                    </cite>
                    <span className="block text-xs text-[#64748B] mt-0.5">
                      {review.location} &bull; {review.service}
                    </span>
                  </footer>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      <Testimonials backgroundVariant="light" />

      <ContactSection />
    </>
  );
}
