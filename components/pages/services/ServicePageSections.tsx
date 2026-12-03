import { SERVICE_AREAS } from "@/data/siteData";
import {
  buildServicePageJsonLd,
  getRelatedServicesForSlug,
  getVerifiedReviewsForService,
  type ServicePageConfig,
} from "@/data/servicesData";
import JsonLd from "@/components/common/JsonLd";
import {
  SplitHeroBanner,
  InnerPageHero,
  TrustBadges,
  WhyChooseUs,
  ProcessSteps,
  Testimonials,
  FAQSection,
  ContactSection,
  RelatedLinksSection,
} from "@/components/sections";
import ServiceDetailsSection from "./ServiceDetailsSection";

export interface ServicePageSectionsProps {
  config: ServicePageConfig;
}

export default function ServicePageSections({
  config,
}: ServicePageSectionsProps) {
  const showTrust = config.trust?.enabled !== false;
  const breadcrumbs = config.breadcrumbs ?? [
    { label: "Home", href: "/" },
    { label: "Moving Services", href: "/#services" },
    { label: config.serviceName },
  ];
  const relatedServices =
    config.relatedLinks?.services ?? getRelatedServicesForSlug(config.slug);
  const relatedAreas = config.relatedLinks?.serviceAreas ?? SERVICE_AREAS;

  return (
    <>
      <JsonLd data={buildServicePageJsonLd(config)} />

      {/* 1. Service-Specific Hero (Unique H1 + Breadcrumbs) */}
      {config.hero.variant === "inner" ? (
        <InnerPageHero
          headingTag="h1"
          breadcrumbs={breadcrumbs}
          title={config.hero.title}
          highlightedTitle={config.hero.highlightedPill}
          description={config.hero.description}
        />
      ) : (
        <SplitHeroBanner
          headingTag="h1"
          breadcrumbs={breadcrumbs}
          eyebrow={config.hero.eyebrow}
          title={config.hero.title}
          highlightedPill={config.hero.highlightedPill}
          description={config.hero.description}
          highlights={config.hero.highlights}
          imageSrc={
            config.hero.imageSrc ??
            "/images/ELA Moving Truck on Suburban Street.png"
          }
          imageAlt={
            config.hero.imageAlt ??
            `ELA Moving truck providing ${config.serviceName} in Greater Boston`
          }
          imageTitle={config.hero.imageTitle}
          primaryCtaLabel={
            config.hero.primaryCtaLabel ?? "Free Moving Estimate"
          }
          primaryCtaHref={config.hero.primaryCtaHref ?? "#contact-section"}
        />
      )}

      {/* 2. Relevant Trust Indicators */}
      {showTrust && (
        <TrustBadges
          credentials={config.trust?.credentials}
          showPartners={config.trust?.showPartners ?? false}
        />
      )}

      {/* 3, 4 & 7. Service Introduction, Detailed Info & Service Options */}
      <ServiceDetailsSection details={config.details} />

      {/* 5. Benefits and Why Choose ELA Moving (Selective) */}
      {config.whyChooseUs && (
        <WhyChooseUs
          eyebrow={config.whyChooseUs.eyebrow}
          title={config.whyChooseUs.title}
          highlightedTitle={config.whyChooseUs.highlightedTitle}
          description={config.whyChooseUs.description}
          featuredCards={config.whyChooseUs.featuredCards}
          secondaryItems={config.whyChooseUs.secondaryItems}
        />
      )}

      {/* 6. Moving Process / How It Works (Selective) */}
      {config.process && (
        <ProcessSteps
          eyebrow={config.process.eyebrow}
          title={config.process.title}
          highlightedTitle={config.process.highlightedTitle}
          description={config.process.description}
          steps={config.process.steps}
        />
      )}

      {/* 8. Genuine Customer Reviews (Selective — Verified Reviews Only) */}
      {config.reviews && (
        <Testimonials
          eyebrow={config.reviews.eyebrow}
          title={config.reviews.title}
          highlightedTitle={config.reviews.highlightedTitle}
          reviews={
            config.reviews.items ??
            getVerifiedReviewsForService(config.serviceName)
          }
        />
      )}

      {/* 9. Service-Specific FAQs (Selective) */}
      {config.faqs && config.faqs.items.length > 0 && (
        <FAQSection
          eyebrow={config.faqs.eyebrow}
          title={config.faqs.title}
          highlightedTitle={config.faqs.highlightedTitle}
          description={config.faqs.description}
          items={config.faqs.items}
          backgroundVariant="light"
          includeJsonLd
        />
      )}

      {/* 10. Estimate CTA / Contact Form */}
      <ContactSection
        defaultService={config.defaultFormService ?? config.serviceName}
        eyebrow={config.conversion?.eyebrow}
        title={config.conversion?.title}
        description={config.conversion?.description}
        formHeading={config.conversion?.formHeading}
        formSubheading={config.conversion?.formSubheading}
      />

      {/* 11. Related Services and Internal Links */}
      <RelatedLinksSection
        eyebrow={config.relatedLinks?.eyebrow}
        title={config.relatedLinks?.title ?? "Related Moving"}
        highlightedTitle={
          config.relatedLinks?.highlightedTitle ?? "Services & Areas"
        }
        description={
          config.relatedLinks?.description ??
          "Explore complementary moving, packing, and storage services available across Greater Boston, MA."
        }
        servicesHeading={config.relatedLinks?.servicesHeading}
        services={relatedServices}
        areasHeading={config.relatedLinks?.areasHeading}
        serviceAreas={relatedAreas}
      />
    </>
  );
}
