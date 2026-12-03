import type { Metadata } from "next";
import {
  MOVING_SERVICES,
  SERVICE_AREAS,
  buildBreadcrumbJsonLd,
  buildOrganizationEntityRef,
  buildPageMetadata,
  type CustomerReview,
  type FAQItem,
  type InternalLinkCardItem,
  type MovingService,
  type ProcessStepItem,
  type TrustCredentialItem,
  type WhyChooseFeaturedCard,
} from "./siteData";
import type { SplitHeroChecklistItem } from "@/components/sections/SplitHeroBanner";
import type { WhyChooseSecondaryCard } from "@/components/sections/WhyChooseUs";
import type { PlaceholderNoticeConfig } from "@/components/common/VerifiedPlaceholderNote";

export interface LocalMovingConsideration {
  title: string;
  description: string;
}

export interface LocationServiceInfoConfig {
  eyebrow?: string;
  title: string;
  highlightedTitle?: string;
  paragraphs: string[];
  considerationsHeading?: string;
  considerations?: LocalMovingConsideration[];
  placeholderNotice?: PlaceholderNoticeConfig;
  image: {
    src: string;
    alt: string;
    title?: string;
  };
}

/**
 * Structured configuration for dedicated location-specific moving pages.
 * Designed around authentic local logistics and search intent rather than generic city-name swaps.
 */
export interface LocationPageConfig {
  slug: string;
  canonicalPath: string;
  cityName: string;
  cityWithState: string;
  seo: {
    title: string;
    description: string;
    ogDescription?: string;
  };
  /** 1. Location-Specific Hero (unique H1) */
  hero: {
    eyebrow?: string;
    title: string;
    highlightedPill?: string;
    description: string;
    highlights?: SplitHeroChecklistItem[];
    imageSrc: string;
    imageAlt: string;
    imageTitle?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
  };
  /** 2. Local Trust and Credibility (optional) */
  trust?: {
    enabled?: boolean;
    credentials?: TrustCredentialItem[];
    showPartners?: boolean;
  };
  /** 3. Moving Services Available in That Location (optional) */
  servicesSection?: {
    eyebrow?: string;
    title?: string;
    highlightedTitle?: string;
    description?: string;
    services?: MovingService[];
  };
  /** 4. Location-Specific Service Information */
  localInfo: LocationServiceInfoConfig;
  /** 5. Why Choose ELA Moving in That Area (optional) */
  whyChooseUs?: {
    eyebrow?: string;
    title: string;
    highlightedTitle?: string;
    description: string;
    featuredCards?: WhyChooseFeaturedCard[];
    secondaryItems?: WhyChooseSecondaryCard[];
  };
  /** 6. Local Moving Process and Coverage (optional) */
  process?: {
    eyebrow?: string;
    title: string;
    highlightedTitle?: string;
    description: string;
    steps: ProcessStepItem[];
  };
  showCoverageMap?: boolean;
  /** 7. Relevant Customer Reviews (optional — only genuine verified reviews) */
  reviews?: {
    eyebrow?: string;
    title?: string;
    highlightedTitle?: string;
    items: CustomerReview[];
  };
  /** 8. Location-Specific FAQs (optional) */
  faqs?: {
    eyebrow?: string;
    title?: string;
    highlightedTitle?: string;
    description?: string;
    items: FAQItem[];
  };
  /** 9. Estimate CTA / Contact Form */
  conversion?: {
    eyebrow?: string;
    title?: string;
    description?: string;
    formHeading?: string;
    formSubheading?: string;
  };
  /** 10. Nearby Service Areas and Relevant Internal Links (optional) */
  nearbyLinks?: {
    eyebrow?: string;
    title?: string;
    highlightedTitle?: string;
    description?: string;
    nearbyCities?: string[];
    serviceLinks?: InternalLinkCardItem[];
  };
}

export function getNearbyServiceAreas(
  currentCityWithState: string,
  limit = 10
): string[] {
  return SERVICE_AREAS.filter(
    (area) => area.toLowerCase() !== currentCityWithState.toLowerCase()
  ).slice(0, limit);
}

export function getCoreServiceLinkItems(): InternalLinkCardItem[] {
  return MOVING_SERVICES.map((svc) => ({
    label: svc.title,
    href: svc.href,
    description: svc.shortDescription,
  }));
}

export function buildLocationPageMetadata(
  config: LocationPageConfig
): Metadata {
  return buildPageMetadata({
    title: config.seo.title,
    description: config.seo.description,
    canonicalPath: config.canonicalPath,
    ogDescription: config.seo.ogDescription ?? config.seo.description,
  });
}

export function buildLocationPageJsonLd(
  config: LocationPageConfig
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Moving Services in ${config.cityWithState}`,
        description: config.seo.description,
        url: `https://elamoving.com${config.canonicalPath}`,
        provider: buildOrganizationEntityRef(),
        areaServed: {
          "@type": "AdministrativeArea",
          name: config.cityWithState,
        },
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Service Locations", path: "/#service-areas" },
        { name: config.cityName, path: config.canonicalPath },
      ]),
    ],
  };
}

export const LOCATION_PAGES_CATALOG: Record<"boston" | "new-hampshire", LocationPageConfig> = {
  boston: {
    slug: "boston",
    canonicalPath: "/locations/boston",
    cityName: "Boston",
    cityWithState: "Boston, MA",
    seo: {
      title: "Boston Movers | Local, Residential & Office Moving in Boston, MA",
      description:
        "Trusted Boston, MA movers serving Back Bay, South End, Beacon Hill, Seaport, Fenway, Dorchester & surrounding Greater Boston neighborhoods. Call 781-ELA-2203.",
    },
    hero: {
      eyebrow: "Greater Boston Headquarters",
      title: "Trusted Movers in",
      highlightedPill: "Boston, MA",
      description:
        "From historic Back Bay and Beacon Hill brownstones to modern Seaport towers and surrounding Metro Boston suburbs, ELA Moving delivers punctual, damage-free residential and commercial relocations.",
      highlights: [
        {
          title: "Boston Neighborhood & Permit Know-How",
          description: "Experienced with narrow one-way streets, walk-ups, and freight elevator windows.",
        },
        {
          title: "5.0★ Rated Local Moving Crew",
          description: "100+ verified customer reviews across Boston, Cambridge & Newton.",
        },
        {
          title: "Licensed & Insured (USDOT #3948120)",
          description: "Full COI support for Boston condo associations and commercial buildings.",
        },
      ],
      imageSrc: "/images/hero-boston-truck.jpg",
      imageAlt: "ELA Moving Boston box truck parked on a residential street in Boston, MA",
    },
    trust: {
      enabled: true,
      showPartners: true,
    },
    servicesSection: {
      eyebrow: "Boston Moving Capabilities",
      title: "Moving Services in",
      highlightedTitle: "Boston, MA",
      description:
        "Full-service residential, apartment, commercial office, packing, storage, and specialty piano moving throughout Boston.",
    },
    localInfo: {
      eyebrow: "Moving Around Boston",
      title: "Built for Real",
      highlightedTitle: "Boston Logistics",
      paragraphs: [
        "Moving in Boston requires practical neighborhood planning. Street widths, resident parking rules, walk-up stair turns, and commercial dock schedules differ dramatically between Beacon Hill, Back Bay, South Boston, Jamaica Plain, and Downtown.",
        "Our local coordinators review your exact origin and destination addresses ahead of moving day—advising on City of Boston moving truck permits, HOA elevator padding requirements, and optimal arrival windows to avoid peak commuter bottlenecks on I-93, Storrow Drive (cars only!), and the Mass Pike.",
      ],
      considerationsHeading: "Key Boston Relocation Considerations",
      considerations: [
        {
          title: "Brownstones & Multi-Floor Walk-Ups",
          description:
            "Careful banister wrapping, runner protection, and tight-turn furniture maneuvering for Back Bay, South End, Beacon Hill, and Charlestown homes.",
        },
        {
          title: "High-Rise & Condo COI Compliance",
          description:
            "Prompt Certificate of Insurance paperwork and strict adherence to 2–4 hour freight elevator bookings in Seaport, Midtown, and Fenway buildings.",
        },
        {
          title: "Street Occupancy Permits & Peak Cycles",
          description:
            "Guidance on reserving legal curb space for moving trucks and early planning around Boston's busy September 1st lease turnover.",
        },
      ],
      image: {
        src: "/images/photo_6077715127613462543_w.jpg",
        alt: "ELA Moving commercial moving truck serving Boston neighborhoods",
      },
    },
    showCoverageMap: true,
    faqs: {
      title: "Boston Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "bos-permit",
          question: "How far in advance should I apply for a City of Boston moving truck street permit?",
          answer:
            "The City of Boston generally recommends applying at least two weeks in advance so signs can be posted 48+ hours prior to your move date. Ask our coordinator whether your specific block has private driveway/dock access or needs street signage.",
        },
        {
          id: "bos-suburbs",
          question: "Do you serve surrounding suburbs outside Boston proper?",
          answer:
            "Yes—we serve Cambridge, Somerville, Brookline, Newton, Quincy, Waltham, Medford, Arlington, Wellesley, Needham, and 19+ Greater Boston communities daily.",
        },
      ],
    },
    nearbyLinks: {
      eyebrow: "Metro Boston Coverage",
      title: "Boston Services &",
      highlightedTitle: "Nearby Communities",
      serviceLinks: [
        {
          label: "Local Movers",
          href: "/moving-services/local-movers",
          description: "Neighborhood-to-neighborhood moving across Metro Boston.",
        },
        {
          label: "Apartment Movers",
          href: "/moving-services/apartment-movers",
          description: "Walk-ups, brownstones, and luxury elevator buildings.",
        },
        {
          label: "Office Movers Boston",
          href: "/moving-services/office-movers-boston",
          description: "Corporate suites, workstations, and COI-compliant moves.",
        },
        {
          label: "Boston Office Contact",
          href: "/contact/boston-office",
          description: "Reach our Greater Boston dispatch team directly.",
        },
      ],
    },
  },

  "new-hampshire": {
    slug: "new-hampshire",
    canonicalPath: "/locations/new-hampshire",
    cityName: "New Hampshire",
    cityWithState: "New Hampshire",
    seo: {
      title: "New Hampshire Movers | Interstate & Regional Moving (MA ↔ NH)",
      description:
        "Licensed residential, commercial, packing, and portable storage moving services for New Hampshire and the Greater Boston–New Hampshire corridor. Call 781-ELA-2203.",
    },
    hero: {
      eyebrow: "Licensed MA ↔ NH Relocation",
      title: "Dependable Moving Services in",
      highlightedPill: "New Hampshire",
      description:
        "Relocating between Greater Boston and New Hampshire or planning a residential, commercial, or storage transition in NH? Move with a federally licensed and insured New England crew (`USDOT #3948120 • MC #1482910`).",
      highlights: [
        {
          title: "Licensed Interstate Authority",
          description: "Authorized for Massachusetts ↔ New Hampshire and New England relocations.",
        },
        {
          title: "Residential, Commercial & Packing",
          description: "Full household moves, office transitions, and commercial-grade packing.",
        },
        {
          title: "Storage & Container Options",
          description: "Portable container support and climate-controlled transition storage.",
        },
      ],
      imageSrc: "/images/ELA Moving Truck on Suburban Street.png",
      imageAlt: "ELA Moving box truck on a suburban New England street serving New Hampshire",
    },
    trust: {
      enabled: true,
      showPartners: false,
    },
    localInfo: {
      eyebrow: "New England Regional Moving",
      title: "Seamless Moves Across",
      highlightedTitle: "New Hampshire & Boston Corridors",
      paragraphs: [
        "Thousands of families and businesses relocate each year along the I-93, Route 3, and I-95 corridors connecting Greater Boston with Southern New Hampshire, the Seacoast, and central New Hampshire communities.",
        "Because moves crossing the Massachusetts–New Hampshire state line are interstate relocations under federal regulations, working with a properly licensed carrier (`USDOT #3948120 • MC #1482910`) ensures compliant transport, clear scheduling, and accountable care.",
      ],
      considerationsHeading: "New Hampshire Relocation Planning",
      considerations: [
        {
          title: "MA ↔ NH Commuter & Closing Moves",
          description:
            "Coordinated single-day or staged interstate relocations between Greater Boston neighborhoods and New Hampshire towns.",
        },
        {
          title: "Driveway, Rural Road & Seasonal Access",
          description:
            "Advance planning for long wooded driveways, sloped grades, mud season, and winter snow/ice protection on entry floors.",
        },
        {
          title: "Packing & Storage Flexibility",
          description:
            "Combine full-home packing, climate-controlled vault storage, or portable container loading support.",
        },
      ],
      placeholderNotice: {
        title: "New Hampshire Regional Coverage & Office Details",
        description:
          "Specific New Hampshire town/county coverage boundaries and dedicated New Hampshire branch address details are confirmed directly through dispatch.",
        pendingItems: [
          "Published list of primary New Hampshire cities & counties served",
          "New Hampshire office / dispatch location details (see New Hampshire Office page)",
        ],
      },
      image: {
        src: "/images/photo_6077715127613462541_w.jpg",
        alt: "ELA Moving truck ready for New Hampshire residential and interstate relocation",
      },
    },
    faqs: {
      title: "New Hampshire Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "nh-same-day",
          question: "Can a move from Greater Boston to Southern New Hampshire be completed in one day?",
          answer:
            "Most studio, apartment, and standard single-family moves between Greater Boston and Southern New Hampshire can be loaded and delivered the same day, while larger estates or full-packing moves may use a two-day pack-and-deliver schedule.",
        },
        {
          id: "nh-storage",
          question: "Do you offer storage options for New Hampshire moves?",
          answer:
            "Yes. Explore our Portable Storage Containers in New Hampshire page or ask about our climate-controlled storage vaults if your closing dates have a gap.",
        },
      ],
    },
    nearbyLinks: {
      eyebrow: "Related Regional Routes",
      title: "New Hampshire &",
      highlightedTitle: "Interstate Services",
      serviceLinks: [
        {
          label: "Interstate Movers",
          href: "/moving-services/interstate-movers",
          description: "Licensed state-to-state moving across New England.",
        },
        {
          label: "Portable Storage in NH",
          href: "/storage/portable-storage-containers-new-hampshire",
          description: "Container storage and loading options in New Hampshire.",
        },
        {
          label: "New Hampshire Office",
          href: "/contact/new-hampshire-office",
          description: "Contact information and dispatch coordination for New Hampshire.",
        },
        {
          label: "Boston Moving Services",
          href: "/locations/boston",
          description: "Explore our Greater Boston moving hub.",
        },
      ],
    },
  },
};
