import {
  buildLocationPageJsonLd,
  getCoreServiceLinkItems,
  getNearbyServiceAreas,
  type LocationPageConfig,
} from "@/data/locationsData";
import JsonLd from "@/components/common/JsonLd";
import {
  SplitHeroBanner,
  TrustBadges,
  ServiceSection,
  WhyChooseUs,
  ProcessSteps,
  CoverageMapSection,
  Testimonials,
  FAQSection,
  ContactSection,
  RelatedLinksSection,
} from "@/components/sections";
import LocationServiceInfoSection from "./LocationServiceInfoSection";

export interface LocationPageSectionsProps {
  config: LocationPageConfig;
}

/**
 * Selective, locally relevant composition template for dedicated Greater Boston
 * community moving pages. Avoids generic city-name boilerplate by rendering
 * authentic local service logistics, verified credentials, and nearby area links.
 */
export default function LocationPageSections({
  config,
}: LocationPageSectionsProps) {
  const showTrust = config.trust?.enabled !== false;
  const nearbyCities =
    config.nearbyLinks?.nearbyCities ??
    getNearbyServiceAreas(config.cityWithState);
  const serviceLinks =
    config.nearbyLinks?.serviceLinks ?? getCoreServiceLinkItems();

  return (
    <>
      <JsonLd data={buildLocationPageJsonLd(config)} />

      {/* 1. Location-Specific Hero (Unique H1 + Breadcrumbs + Primary CTA) */}
      <SplitHeroBanner
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/#service-areas" },
          { label: config.cityWithState },
        ]}
        eyebrow={config.hero.eyebrow}
        title={config.hero.title}
        highlightedPill={config.hero.highlightedPill}
        description={config.hero.description}
        highlights={config.hero.highlights}
        imageSrc={config.hero.imageSrc}
        imageAlt={config.hero.imageAlt}
        imageTitle={config.hero.imageTitle}
        primaryCtaLabel={config.hero.primaryCtaLabel ?? "Free Moving Estimate"}
        primaryCtaHref={config.hero.primaryCtaHref ?? "#contact-section"}
      />

      {/* 2. Local Trust and Credibility */}
      {showTrust && (
        <TrustBadges
          credentials={config.trust?.credentials}
          showPartners={config.trust?.showPartners ?? false}
        />
      )}

      {/* 3. Moving Services Available in That Location */}
      {config.servicesSection && (
        <ServiceSection
          eyebrow={config.servicesSection.eyebrow}
          title={config.servicesSection.title}
          highlightedTitle={config.servicesSection.highlightedTitle}
          description={config.servicesSection.description}
          services={config.servicesSection.services}
          backgroundVariant="light"
        />
      )}

      {/* 4. Location-Specific Service Information */}
      <LocationServiceInfoSection localInfo={config.localInfo} />

      {/* 5. Why Choose ELA Moving in That Area (Selective) */}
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

      {/* 6. Local Moving Process and Coverage (Selective) */}
      {config.process && (
        <ProcessSteps
          eyebrow={config.process.eyebrow}
          title={config.process.title}
          highlightedTitle={config.process.highlightedTitle}
          description={config.process.description}
          steps={config.process.steps}
        />
      )}

      {config.showCoverageMap && <CoverageMapSection />}

      {/* 7. Relevant Customer Reviews (Selective — Verified Reviews Only) */}
      {config.reviews && config.reviews.items.length > 0 && (
        <Testimonials
          eyebrow={config.reviews.eyebrow}
          title={config.reviews.title}
          highlightedTitle={config.reviews.highlightedTitle}
          reviews={config.reviews.items}
        />
      )}

      {/* 8. Location-Specific FAQs (Selective) */}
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

      {/* 9. Estimate CTA / Contact Form (Origin Prefilled with City) */}
      <ContactSection
        defaultFrom={config.cityWithState}
        eyebrow={config.conversion?.eyebrow}
        title={config.conversion?.title}
        description={config.conversion?.description}
        formHeading={config.conversion?.formHeading}
        formSubheading={config.conversion?.formSubheading}
      />

      {/* 10. Nearby Service Areas and Relevant Internal Links */}
      <RelatedLinksSection
        eyebrow={config.nearbyLinks?.eyebrow ?? "Nearby Greater Boston Areas"}
        title={config.nearbyLinks?.title ?? "Surrounding Communities &"}
        highlightedTitle={
          config.nearbyLinks?.highlightedTitle ?? "Moving Services"
        }
        description={
          config.nearbyLinks?.description ??
          `In addition to ${config.cityWithState}, ELA Moving serves neighboring Greater Boston communities with residential, commercial, packing, and storage solutions.`
        }
        servicesHeading={`Services Available in ${config.cityName}`}
        services={serviceLinks}
        areasHeading={`Communities Near ${config.cityName}`}
        serviceAreas={nearbyCities}
      />
    </>
  );
}
