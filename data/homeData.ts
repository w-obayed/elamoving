import type { Metadata } from "next";
import {
  COMPANY_INFO,
  EXECUTION_HIGHLIGHTS,
  MOVING_SERVICES,
  SERVICE_AREAS,
  buildPageMetadata,
  type SalesSectionPurpose,
} from "./siteData";
import type { CTASectionProps } from "@/components/sections/CTASection";

export interface HomeSectionDescriptor {
  order: number;
  key: string;
  componentName: string;
  purpose: SalesSectionPurpose;
  anchorId?: string;
  summary: string;
}

/**
 * Complete inventory of all 13 homepage sections preserved in exact display order
 * and classified by their primary SEO and sales decision-making role.
 */
export const HOME_SECTION_MANIFEST: readonly HomeSectionDescriptor[] = [
  {
    order: 1,
    key: "primary-hero",
    componentName: "HeroBanner",
    purpose: "hero",
    summary:
      "Communicates Greater Boston residential & commercial moving value proposition, primary estimate CTA, click-to-call button, and 5 core capability links.",
  },
  {
    order: 2,
    key: "overview-stats",
    componentName: "OverviewStats",
    purpose: "trust-and-credibility",
    summary:
      "Establishes immediate credibility with real fleet/crew photography and verified 5.0★ Google rating, 100+ reviews, and 19+ Greater Boston cities served.",
  },
  {
    order: 3,
    key: "why-choose-us",
    componentName: "WhyChooseUs",
    purpose: "why-choose-us",
    summary:
      "Explains ELA Moving's 5 genuine competitive advantages: local Boston knowledge, friendly uniformed crews, protective handling, packing/storage, and punctuality.",
  },
  {
    order: 4,
    key: "moving-services",
    componentName: "ServiceSection",
    purpose: "services",
    anchorId: "services",
    summary:
      "Introduces all 5 core moving services (Residential, Commercial, Packing, Storage, Piano & Organ) with interactive previews and direct quote links.",
  },
  {
    order: 5,
    key: "about-credentials",
    componentName: "AboutShowcase",
    purpose: "trust-and-credibility",
    anchorId: "about",
    summary:
      "Reinforces local authority and displays verified USDOT #3948120 and MC #1482910 licensing and insurance credentials.",
  },
  {
    order: 6,
    key: "moving-commitment-process",
    componentName: "ProcessSteps",
    purpose: "why-choose-us",
    summary:
      "Removes uncertainty by outlining the 3-step standard: Care in Every Move, Honest Communication, and Service You Can Count On.",
  },
  {
    order: 7,
    key: "execution-conversion-cta",
    componentName: "CTASection",
    purpose: "conversion",
    summary:
      "Mid-funnel conversion prompt highlighting execution for homes, offices, and specialty items with a direct Free Estimate CTA.",
  },
  {
    order: 8,
    key: "verified-trust-badges",
    componentName: "TrustBadges",
    purpose: "trust-and-credibility",
    summary:
      "Displays BBB A+ rating, 5.0 Google Reviews, USDOT licensing, uniformed crews, and preferred real estate brokerage wordmarks.",
  },
  {
    order: 9,
    key: "coverage-map",
    componentName: "CoverageMapSection",
    purpose: "service-areas",
    summary:
      "Visualizes Metro Boston geographic coverage with 12 interactive city pins linking directly to location-prefilled quote requests.",
  },
  {
    order: 10,
    key: "crew-video-showcase",
    componentName: "VideoShowcaseSection",
    purpose: "trust-and-credibility",
    summary:
      "Builds authentic visual trust by showcasing the Boston moving crew handling real residential and commercial relocations.",
  },
  {
    order: 11,
    key: "customer-reviews",
    componentName: "Testimonials",
    purpose: "customer-reviews",
    anchorId: "reviews",
    summary:
      "Presents verified 5-star customer reviews from Back Bay Boston, Cambridge, and Newton across residential, commercial, and packing moves.",
  },
  {
    order: 12,
    key: "service-areas-directory",
    componentName: "ServiceAreasGrid",
    purpose: "service-areas",
    anchorId: "service-areas",
    summary:
      "Lists all 19 Greater Boston communities served with direct internal links to request quotes for each location.",
  },
  {
    order: 13,
    key: "final-conversion-cta",
    componentName: "CTASection",
    purpose: "conversion",
    anchorId: "contact-section",
    summary:
      "Bottom-of-funnel conversion section pairing immediate click-to-call dispatch with online move scheduling.",
  },
] as const;

export const HOME_EXECUTION_CTA_PROPS: CTASectionProps = {
  align: "left",
  overlayStyle: "solid",
  eyebrow: "Reliable Execution",
  title: "Fast, Efficient &",
  highlightedTitle: "Safe",
  description:
    "From careful packing to secure transport and on-time delivery, ELA Moving makes moving simple. Our team uses professional equipment and proven processes to keep your belongings safe and your move on schedule.",
  backgroundImage: {
    src: "/images/hero-boston-truck.jpg",
    alt: "ELA Moving Boston commercial moving truck ready for residential and office relocations",
    title: "Fast, Efficient & Safe Moving Services in Greater Boston",
  },
  highlights: EXECUTION_HIGHLIGHTS,
  primaryAction: {
    label: "Get My Free Estimate",
    href: "#contact-section",
    variant: "primary",
    icon: "arrow",
  },
};

export const HOME_FINAL_CTA_PROPS: CTASectionProps = {
  id: "contact-section",
  ariaLabel: "Contact ELA Moving",
  align: "center",
  overlayStyle: "gradient",
  eyebrow: "Let's Get Moving",
  title: "Ready to Plan Your",
  highlightedTitle: "Next Move?",
  description:
    "Speak directly with our Greater Boston moving coordinators or schedule your residential, commercial, packing, or storage move online today.",
  backgroundImage: {
    src: "/images/hero-boston-truck.jpg",
    alt: "ELA Moving Boston box truck on a Greater Boston residential street ready for your upcoming move",
    title: "Schedule Your Move with ELA Moving Boston",
  },
  primaryAction: {
    label: `Call Now • ${COMPANY_INFO.phoneDisplay}`,
    href: COMPANY_INFO.phoneHref,
    ariaLabel: `Call ELA Moving now at ${COMPANY_INFO.phoneDisplay}`,
    variant: "primary",
    icon: "phone",
  },
  secondaryAction: {
    label: "Schedule Your Move",
    href: "/contact",
    variant: "light",
    icon: "arrow",
  },
};

export const HOME_PAGE_METADATA: Metadata = buildPageMetadata({
  title:
    "ELA Moving Boston | Professional Moving Services in Greater Boston, MA",
  description:
    "Boston's trusted moving company for residential moves, commercial office relocations, full-service packing, storage, and piano moving. Serving Boston, Cambridge, Newton, Brookline & 19+ towns. Call 781-ELA-2203.",
  canonicalPath: "/",
  ogDescription:
    "Licensed & insured Greater Boston movers offering residential, commercial, packing, storage, and piano moving services. 5.0-star rated local crew. Call 781-ELA-2203.",
  twitterDescription:
    "Stress-free residential & commercial moving, packing, and storage in Greater Boston. Request a free quote today!",
});

export const HOME_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": ["MovingCompany", "LocalBusiness"],
  "@id": `${COMPANY_INFO.siteUrl}/#organization`,
  name: COMPANY_INFO.name,
  legalName: COMPANY_INFO.legalName,
  url: COMPANY_INFO.siteUrl,
  telephone: COMPANY_INFO.phoneRaw,
  email: COMPANY_INFO.email,
  priceRange: "$$",
  image: `${COMPANY_INFO.siteUrl}/images/hero-boston-truck.jpg`,
  description:
    "Licensed and insured residential and commercial moving company serving Greater Boston, MA and surrounding communities.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Boston",
    addressRegion: "MA",
    postalCode: "02116",
    addressCountry: "US",
  },
  areaServed: SERVICE_AREAS.map((city) => ({
    "@type": "City",
    name: city,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "100",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Greater Boston Moving, Packing, and Storage Services",
    itemListElement: MOVING_SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        url: `${COMPANY_INFO.siteUrl}${service.href}`,
        provider: {
          "@id": `${COMPANY_INFO.siteUrl}/#organization`,
        },
        areaServed: {
          "@type": "AdministrativeArea",
          name: "Greater Boston, MA",
        },
      },
    })),
  },
};
