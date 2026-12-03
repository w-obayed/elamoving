import type { Metadata } from "next";
import {
  CUSTOMER_REVIEWS,
  MOVING_SERVICES,
  SERVICE_AREAS,
  buildBreadcrumbJsonLd,
  buildOrganizationEntityRef,
  buildPageMetadata,
  type CustomerReview,
  type FAQItem,
  type InternalLinkCardItem,
  type ProcessStepItem,
  type TrustCredentialItem,
  type WhyChooseFeaturedCard,
} from "./siteData";
import type { BreadcrumbItem } from "@/components/sections/InnerPageHero";
import type { SplitHeroChecklistItem } from "@/components/sections/SplitHeroBanner";
import type { WhyChooseSecondaryCard } from "@/components/sections/WhyChooseUs";
import type { PlaceholderNoticeConfig } from "@/components/common/VerifiedPlaceholderNote";

export interface ServiceOptionCard {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
}

export interface ServiceDetailsConfig {
  eyebrow?: string;
  introTitle: string;
  introHighlightedTitle?: string;
  introParagraphs: string[];
  includedHeading?: string;
  includedItems?: string[];
  placeholderNotice?: PlaceholderNoticeConfig;
  image: {
    src: string;
    alt: string;
    title?: string;
  };
  optionsEyebrow?: string;
  optionsTitle?: string;
  optionsHighlightedTitle?: string;
  optionsDescription?: string;
  options?: ServiceOptionCard[];
}

/**
 * Structured configuration for dedicated service, specialty, storage, and packing pages.
 * Sections are selective: omit optional blocks when not needed for a service's search intent.
 */
export interface ServicePageConfig {
  slug: string;
  canonicalPath: string;
  serviceName: string;
  defaultFormService?: string;
  breadcrumbs?: BreadcrumbItem[];
  seo: {
    title: string;
    description: string;
    ogDescription?: string;
  };
  /** 1. Service-Specific Hero (unique H1, supports "split" photography hero or "inner" header) */
  hero: {
    variant?: "split" | "inner";
    eyebrow?: string;
    title: string;
    highlightedPill?: string;
    description: string;
    highlights?: SplitHeroChecklistItem[];
    imageSrc?: string;
    imageAlt?: string;
    imageTitle?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
  };
  /** 2. Relevant Trust Indicators (optional) */
  trust?: {
    enabled?: boolean;
    credentials?: TrustCredentialItem[];
    showPartners?: boolean;
  };
  /** 3, 4 & 7. Service Introduction, Detailed Service Info & Service Options */
  details: ServiceDetailsConfig;
  /** 5. Benefits and Why Choose ELA Moving (optional) */
  whyChooseUs?: {
    eyebrow?: string;
    title: string;
    highlightedTitle?: string;
    description: string;
    featuredCards?: WhyChooseFeaturedCard[];
    secondaryItems?: WhyChooseSecondaryCard[];
  };
  /** 6. Moving Process / How It Works (optional) */
  process?: {
    eyebrow?: string;
    title: string;
    highlightedTitle?: string;
    description: string;
    steps: ProcessStepItem[];
  };
  /** 8. Genuine Customer Reviews (optional — only verified reviews) */
  reviews?: {
    eyebrow?: string;
    title?: string;
    highlightedTitle?: string;
    items?: CustomerReview[];
  };
  /** 9. Service-Specific FAQs (optional) */
  faqs?: {
    eyebrow?: string;
    title?: string;
    highlightedTitle?: string;
    description?: string;
    items: FAQItem[];
  };
  /** 10. Estimate CTA / Contact Form */
  conversion?: {
    eyebrow?: string;
    title?: string;
    description?: string;
    formHeading?: string;
    formSubheading?: string;
  };
  /** 11. Related Services and Internal Links (optional) */
  relatedLinks?: {
    eyebrow?: string;
    title?: string;
    highlightedTitle?: string;
    description?: string;
    servicesHeading?: string;
    services?: InternalLinkCardItem[];
    areasHeading?: string;
    serviceAreas?: string[];
  };
}

export function getRelatedServicesForSlug(
  currentSlug: string
): InternalLinkCardItem[] {
  return MOVING_SERVICES.filter((svc) => svc.slug !== currentSlug).map(
    (svc) => ({
      label: svc.title,
      href: svc.href,
      description: svc.shortDescription,
    })
  );
}

export function getVerifiedReviewsForService(
  keyword?: string
): CustomerReview[] {
  if (!keyword) return CUSTOMER_REVIEWS;
  const lower = keyword.toLowerCase();
  const matched = CUSTOMER_REVIEWS.filter((r) =>
    r.service.toLowerCase().includes(lower)
  );
  return matched.length > 0 ? matched : CUSTOMER_REVIEWS;
}

export function buildServicePageMetadata(config: ServicePageConfig): Metadata {
  return buildPageMetadata({
    title: config.seo.title,
    description: config.seo.description,
    canonicalPath: config.canonicalPath,
    ogDescription: config.seo.ogDescription ?? config.seo.description,
  });
}

export function buildServicePageJsonLd(
  config: ServicePageConfig
): Record<string, unknown> {
  const breadcrumbTrail = config.breadcrumbs
    ? config.breadcrumbs.map((b, idx, arr) => ({
        name: b.label,
        path: idx === arr.length - 1 ? config.canonicalPath : b.href ?? "/",
      }))
    : [
        { name: "Home", path: "/" },
        { name: config.serviceName, path: config.canonicalPath },
      ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: config.serviceName,
        description: config.seo.description,
        url: `https://elamoving.com${config.canonicalPath}`,
        provider: buildOrganizationEntityRef(),
        areaServed: SERVICE_AREAS.map((city) => ({
          "@type": "City",
          name: city,
        })),
      },
      buildBreadcrumbJsonLd(breadcrumbTrail),
    ],
  };
}
