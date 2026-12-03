import type { Metadata } from "next";
import {
  COMPANY_INFO,
  SERVICE_AREAS,
  buildBreadcrumbJsonLd,
  buildOrganizationEntityRef,
  buildPageMetadata,
  type FAQItem,
} from "./siteData";
import type { BreadcrumbItem } from "@/components/sections/InnerPageHero";
import type { PlaceholderNoticeConfig } from "@/components/common/VerifiedPlaceholderNote";

export const CONTACT_BREADCRUMBS: BreadcrumbItem[] = [
  { label: "Home", href: "/" },
  { label: "Contact" },
];

export const CONTACT_HERO_CONTENT = {
  title: "Contact ELA Moving Boston",
  leadPrefix:
    "Ready for a smooth, stress-free move in Greater Boston? Call our local dispatch team at",
  leadSuffix:
    "or complete the form below for a transparent, no-obligation quote.",
} as const;

export const CONTACT_PAGE_METADATA: Metadata = buildPageMetadata({
  title: "Contact ELA Moving Boston | Get a Free Moving Quote | 781-ELA-2203",
  description:
    "Contact ELA Moving Boston for a fast, free moving estimate in Greater Boston, MA. Call 781-ELA-2203 or submit our online moving inquiry form for residential, commercial, packing, and storage services.",
  canonicalPath: "/contact",
  ogDescription:
    "Request a free, no-obligation moving quote from Boston's trusted licensed & insured movers. Call 781-ELA-2203 today.",
  twitterDescription:
    "Request a fast, no-obligation residential or commercial moving estimate in Greater Boston, MA.",
});

export const CONTACT_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${COMPANY_INFO.siteUrl}/contact#webpage`,
      name: "Contact ELA Moving Boston",
      url: `${COMPANY_INFO.siteUrl}/contact`,
      description:
        "Request a free residential or commercial moving estimate in Greater Boston, MA from ELA Moving.",
      mainEntity: {
        ...buildOrganizationEntityRef(),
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
        areaServed: SERVICE_AREAS.map((city) => ({
          "@type": "City",
          name: city,
        })),
      },
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  ],
};

export interface OfficeLocationConfig {
  slug: "boston-office" | "new-hampshire-office";
  canonicalPath: string;
  breadcrumbLabel: string;
  title: string;
  highlightedTitle: string;
  heroDescription: string;
  regionLabel: string;
  addressDisplay: string;
  hoursDisplay: string;
  defaultFormOrigin: string;
  showBostonMapEmbed: boolean;
  placeholderNotice: PlaceholderNoticeConfig;
  seo: {
    title: string;
    description: string;
  };
}

export const OFFICE_LOCATIONS_CONFIG: Record<
  "boston-office" | "new-hampshire-office",
  OfficeLocationConfig
> = {
  "boston-office": {
    slug: "boston-office",
    canonicalPath: "/contact/boston-office",
    breadcrumbLabel: "Boston Office",
    title: "ELA Moving",
    highlightedTitle: "Boston Office",
    heroDescription:
      "Connect directly with our Greater Boston moving coordinators and local dispatch team for residential, apartment, commercial, packing, and storage inquiries.",
    regionLabel: "Greater Boston Dispatch & Operations",
    addressDisplay: COMPANY_INFO.address,
    hoursDisplay: COMPANY_INFO.hours,
    defaultFormOrigin: "Boston, MA",
    showBostonMapEmbed: true,
    placeholderNotice: {
      title: "Boston Street Suite & In-Person Visit Scheduling",
      description:
        "Our operations serve Greater Boston, MA 02116 daily from 7:00 AM to 8:00 PM. Exact street/suite address details and by-appointment office or warehouse visits are confirmed through dispatch.",
      pendingItems: [
        "Exact Boston street number & suite designation",
        "In-person supply pickup / warehouse appointment hours",
      ],
    },
    seo: {
      title: "Boston Office | Contact ELA Moving Boston | 781-ELA-2203",
      description:
        "Contact the ELA Moving Boston office for local, commercial, packing, and interstate moving estimates across Greater Boston, MA. Open Mon–Sun 7 AM – 8 PM.",
    },
  },
  "new-hampshire-office": {
    slug: "new-hampshire-office",
    canonicalPath: "/contact/new-hampshire-office",
    breadcrumbLabel: "New Hampshire Office",
    title: "ELA Moving",
    highlightedTitle: "New Hampshire Office",
    heroDescription:
      "Coordinate your New Hampshire residential move, commercial transition, interstate Boston–NH relocation, or portable storage request with our dispatch team.",
    regionLabel: "New Hampshire Regional Dispatch",
    addressDisplay: "New Hampshire Service Region (Address Pending Publication)",
    hoursDisplay: COMPANY_INFO.hours,
    defaultFormOrigin: "New Hampshire",
    showBostonMapEmbed: false,
    placeholderNotice: {
      title: "New Hampshire Office Street Address & Local Branch Details",
      description:
        "Dedicated New Hampshire branch street address, local facility hours, and regional map coordinates will be published here once finalized. All New Hampshire estimates and dispatches are currently coordinated immediately via 781-ELA-2203 and info@elamoving.com.",
      pendingItems: [
        "New Hampshire office street address & ZIP code",
        "Dedicated local New Hampshire branch telephone line (if applicable)",
        "Embedded New Hampshire branch map location",
      ],
    },
    seo: {
      title: "New Hampshire Office | Contact ELA Moving | Moving & Storage",
      description:
        "Reach ELA Moving for New Hampshire residential moving, interstate relocations, and portable storage coordination. Request a free quote online or call 781-ELA-2203.",
    },
  },
};

export const FREE_ESTIMATE_METADATA: Metadata = buildPageMetadata({
  title: "Get a Free Moving Estimate | ELA Moving Boston | Fast Quote",
  description:
    "Request a free, transparent moving estimate from ELA Moving Boston for residential, apartment, office, long-distance, packing, or storage services.",
  canonicalPath: "/contact/get-a-free-estimate",
});

export const INSURANCE_METADATA: Metadata = buildPageMetadata({
  title: "Moving Insurance, Valuation & Building COI | ELA Moving Boston",
  description:
    "Learn about moving valuation protection, commercial & residential building Certificates of Insurance (COI), and ELA Moving's USDOT #3948120 licensing.",
  canonicalPath: "/contact/insurance",
});

export const INSURANCE_FAQ_ITEMS: FAQItem[] = [
  {
    id: "ins-coi-request",
    question: "How do I request a Certificate of Insurance (COI) for my building?",
    answer:
      "Ask your property manager or HOA for their sample COI requirements (including certificate holder name, property management entity, and building address), then share those details with our coordinator via email at info@elamoving.com or when booking your move.",
  },
  {
    id: "ins-both-buildings",
    question: "Do I need a COI for both my move-out and move-in buildings?",
    answer:
      "Often yes—managed apartment towers, luxury condos, and commercial office buildings frequently require separate COIs for both origin and destination properties before confirming freight elevator reservations.",
  },
  {
    id: "ins-packed-by-owner",
    question: "Does packing boxes myself vs. professional packing affect coverage?",
    answer:
      "Under standard moving industry rules, carrier liability for internal box contents typically requires boxes to be packed by professional movers unless external carton damage occurred in transit. Choosing fragile or full-service packing provides added protection for delicate items.",
  },
];

export function buildOfficeMetadata(config: OfficeLocationConfig): Metadata {
  return buildPageMetadata({
    title: config.seo.title,
    description: config.seo.description,
    canonicalPath: config.canonicalPath,
  });
}

export function buildContactSubpageJsonLd(
  name: string,
  path: string,
  description: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name,
        url: `${COMPANY_INFO.siteUrl}${path}`,
        description,
        mainEntity: buildOrganizationEntityRef(),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
        { name, path },
      ]),
    ],
  };
}
