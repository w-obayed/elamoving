import type { Metadata } from "next";

export type HeadingTag = "h1" | "h2" | "h3" | "h4";

/**
 * Core sales & SEO purpose categories used to classify and organize
 * sections across the homepage, service pages, and location pages.
 */
export type SalesSectionPurpose =
  | "hero"
  | "trust-and-credibility"
  | "services"
  | "why-choose-us"
  | "customer-reviews"
  | "conversion"
  | "service-areas"
  | "faqs";

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export interface MovingService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  imageTitle: string;
  href: string;
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "home" | "users" | "shield" | "cube" | "clock";
}

export interface WhyChooseFeaturedCard {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  offsetClass?: string;
}

export interface OverviewStatItem {
  id: string;
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
  variant: "navy-left" | "orange-center" | "navy-right";
  icon: "star" | "badge" | "pin";
}

export interface ProcessStepItem {
  step: string;
  title: string;
  body: string;
  image: string;
  alt: string;
}

export interface CTAHighlightItem {
  title: string;
  text: string;
}

export interface TrustBadge {
  id: string;
  title: string;
  subtitle: string;
  variant: "bbb" | "google" | "toprated" | "licensed" | "professional";
}

export interface TrustCredentialItem {
  id: string;
  title: string;
  subtitle: string;
  iconVariant: "bbb" | "star" | "shield" | "verified";
}

export interface CustomerReview {
  id: string;
  author: string;
  initial: string;
  location: string;
  rating: number;
  quote: string;
  service: string;
  image?: string;
  imageAlt?: string;
}

export interface RealEstatePartner {
  id: string;
  name: string;
  displayStyle: "kw" | "coldwell" | "century21" | "remax" | "compass" | "sothebys";
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface InternalLinkCardItem {
  label: string;
  href: string;
  description?: string;
}

export const COMPANY_INFO = {
  name: "ELA Moving",
  legalName: "ELA Moving Boston",
  tagline: "Boston's Trusted Moving Company",
  phoneDisplay: "781-ELA-2203",
  phoneHref: "tel:7813522203",
  phoneRaw: "+1-781-352-2203",
  email: "info@elamoving.com",
  emailHref: "mailto:info@elamoving.com",
  serviceAreaHeadline: "Serving Greater Boston, MA & Surrounding Areas",
  address: "Greater Boston, MA 02116",
  hours: "Mon – Sun: 7:00 AM – 8:00 PM",
  hoursDateTime: "Mo-Su 07:00-20:00",
  usdot: "USDOT #3948120",
  mcNumber: "MC #1482910",
  siteUrl: "https://elamoving.com",
  social: {
    facebook: "https://www.facebook.com/elamovingboston",
    instagram: "https://www.instagram.com/elamovingboston",
  },
  youtubeVideoId: "dQw4w9WgXcQ",
} as const;

export const DEFAULT_OG_IMAGE = {
  url: "/images/hero-boston-truck.jpg",
  width: 1200,
  height: 630,
  alt: "ELA Moving Boston branded box truck parked on a Greater Boston residential street",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Moving",
    href: "/#services",
    children: [
      {
        label: "Residential Moving",
        href: "/#services",
        description: "Homes, apartments, condos & townhomes across Greater Boston",
      },
      {
        label: "Commercial Moving",
        href: "/#services",
        description: "Low-downtime office & business relocations",
      },
      {
        label: "Piano & Organ Moving",
        href: "/#services",
        description: "Specialized heavy & fragile instrument transport",
      },
      {
        label: "Long-Distance Moving",
        href: "/contact?service=Long-Distance+Moving",
        description: "Dedicated interstate moves with guaranteed timelines",
      },
    ],
  },
  { label: "Packing Services", href: "/#services" },
  {
    label: "Storage Services",
    href: "/#services",
    children: [
      {
        label: "Short-Term Storage",
        href: "/contact?service=Storage+Services",
        description: "Flexible between-move storage during closings & renovations",
      },
      {
        label: "Long-Term Climate-Controlled",
        href: "/contact?service=Storage+Services",
        description: "24/7 monitored, temperature-regulated Greater Boston vaults",
      },
      {
        label: "Commercial & Document Storage",
        href: "/contact?service=Storage+Services",
        description: "Secure office furniture, inventory & archive storage",
      },
    ],
  },
  { label: "Service Areas", href: "/#service-areas" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/contact" },
];

export const HERO_HIGHLIGHTS = [
  "Experienced Moving Team",
  "Full Packing & Storage Options",
  "Local & Long-Distance Moves",
] as const;

export const ESTIMATE_SERVICE_OPTIONS = [
  "Residential Moving",
  "Commercial Moving",
  "Packing Services",
  "Storage Services",
  "Piano & Organ Moving",
  "Long-Distance Moving",
] as const;

export const MOVE_SIZE_OPTIONS = [
  "Studio / 1 Bedroom",
  "2 Bedroom Apartment",
  "3+ Bedroom Home",
  "Commercial Office",
  "Packing Services",
  "Storage Services",
  "Piano & Specialty Item",
  "Long-Distance Move",
] as const;

export const OVERVIEW_STATS: OverviewStatItem[] = [
  {
    id: "google-rating",
    target: 5.0,
    decimals: 1,
    suffix: "★",
    label: "Google Customer Rating",
    variant: "navy-left",
    icon: "star",
  },
  {
    id: "verified-reviews",
    target: 100,
    suffix: "+",
    label: "Verified Customer Reviews",
    variant: "orange-center",
    icon: "badge",
  },
  {
    id: "cities-served",
    target: 19,
    suffix: "+",
    label: "Greater Boston Cities Served",
    variant: "navy-right",
    icon: "pin",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "locally-owned",
    number: "01",
    title: "Locally Owned & Operated",
    description:
      "Rooted in Greater Boston with deep knowledge of local neighborhoods, parking permits, brownstones, and suburban streets.",
    icon: "home",
  },
  {
    id: "experienced-team",
    number: "02",
    title: "Experienced & Friendly Team",
    description:
      "Uniformed, trained movers who handle every room with patience, courtesy, and clear communication from arrival to final placement.",
    icon: "users",
  },
  {
    id: "safe-secure",
    number: "03",
    title: "Safe & Secure Handling",
    description:
      "Quilted furniture blankets, shrink wrap, floor protection, and proven loading techniques keep your belongings protected in transit.",
    icon: "shield",
  },
  {
    id: "packing-storage",
    number: "04",
    title: "Full-Service Packing & Storage",
    description:
      "Optional full or partial packing with commercial-grade supplies alongside clean, climate-controlled storage solutions.",
    icon: "cube",
  },
  {
    id: "on-time",
    number: "05",
    title: "On-Time & Reliable",
    description:
      "Punctual crews, transparent pricing, and organized scheduling so your residential or commercial move stays right on track.",
    icon: "clock",
  },
];

export const WHY_CHOOSE_FEATURED_CARDS: WhyChooseFeaturedCard[] = [
  {
    id: WHY_CHOOSE_ITEMS[0].id,
    number: WHY_CHOOSE_ITEMS[0].number,
    title: WHY_CHOOSE_ITEMS[0].title,
    description: WHY_CHOOSE_ITEMS[0].description,
    image: "/images/hero-boston-truck.jpg",
    imageAlt: "ELA Moving locally owned Greater Boston moving truck",
    offsetClass: "lg:mt-0",
  },
  {
    id: WHY_CHOOSE_ITEMS[2].id,
    number: WHY_CHOOSE_ITEMS[2].number,
    title: WHY_CHOOSE_ITEMS[2].title,
    description: WHY_CHOOSE_ITEMS[2].description,
    image: "/images/photo_6077715127613462548_w.jpg",
    imageAlt: "ELA Moving branded heavy-duty packing tape for safe handling",
    offsetClass: "lg:mt-8",
  },
  {
    id: WHY_CHOOSE_ITEMS[3].id,
    number: WHY_CHOOSE_ITEMS[3].number,
    title: WHY_CHOOSE_ITEMS[3].title,
    description: WHY_CHOOSE_ITEMS[3].description,
    image: "/images/service-commercial.jpg",
    imageAlt: "Organized commercial office moving boxes packed by ELA Moving",
    offsetClass: "lg:mt-16",
  },
];

export const WHY_CHOOSE_SECONDARY_ITEMS: WhyChooseItem[] = [
  WHY_CHOOSE_ITEMS[1],
  WHY_CHOOSE_ITEMS[4],
];

export const MOVING_SERVICES: MovingService[] = [
  {
    id: "residential-moving",
    slug: "residential-moving",
    title: "Residential Moving",
    shortDescription:
      "Safe, stress-free home, apartment, and condo moving across Greater Boston.",
    image: "/images/photo_6077715127613462541_w.jpg",
    imageAlt:
      "ELA Moving Boston residential moving box truck serving Greater Boston homes and apartments",
    imageTitle: "Residential Moving Services in Greater Boston, MA - ELA Moving",
    href: "/contact?service=Residential+Moving",
  },
  {
    id: "commercial-moving",
    slug: "commercial-moving",
    title: "Commercial Moving",
    shortDescription:
      "Efficient office and commercial relocations designed to minimize downtime.",
    image: "/images/service-commercial.jpg",
    imageAlt:
      "Modern Boston corporate office packed with labeled moving boxes for commercial relocation",
    imageTitle: "Commercial & Office Moving Services Boston MA - ELA Moving",
    href: "/contact?service=Commercial+Moving",
  },
  {
    id: "packing-services",
    slug: "packing-services",
    title: "Packing Services",
    shortDescription:
      "Full and partial packing with commercial-grade boxes, wrap, and custom tape.",
    image: "/images/photo_6077715127613462548_w.jpg",
    imageAlt:
      "ELA Moving branded heavy-duty packing tape roll used for secure Boston moving and packing services",
    imageTitle: "Professional Packing & Unpacking Services Boston - ELA Moving",
    href: "/contact?service=Packing+Services",
  },
  {
    id: "storage-services",
    slug: "storage-services",
    title: "Storage Services",
    shortDescription:
      "Clean, secure, climate-controlled short- and long-term storage solutions.",
    image: "/images/photo_6077715127613462547_w.jpg",
    imageAlt:
      "ELA Moving commercial-grade sealing supplies protecting Greater Boston climate-controlled storage items",
    imageTitle: "Climate-Controlled Moving Storage in Greater Boston - ELA Moving",
    href: "/contact?service=Storage+Services",
  },
  {
    id: "piano-organ-moving",
    slug: "piano-organ-moving",
    title: "Piano & Organ Moving",
    shortDescription:
      "Specialized padding, skid boards, and trained crews for pianos and antiques.",
    image: "/images/photo_6077715127613462540_w.jpg",
    imageAlt:
      "ELA Moving specialty moving fleet equipped for piano, organ, and antique transport in Boston, MA",
    imageTitle: "Piano and Organ Moving Specialists Boston MA - ELA Moving",
    href: "/contact?service=Piano+%26+Organ+Moving",
  },
];

export const ABOUT_BULLET_POINTS: string[] = [
  "Careful handling for homes, apartments, condos & offices",
  "Experienced Greater Boston crews who know local streets",
  "Transparent scheduling and attentive service start to finish",
];

export interface AboutShowcaseSlide {
  id: string;
  eyebrow?: string;
  title: string;
  highlightedTitle?: string;
  description: string;
  bulletPoints: string[];
  ctaLabel?: string;
  ctaHref?: string;
  backgroundImageSrc: string;
  foregroundImage: {
    src: string;
    alt: string;
    title?: string;
  };
  credentialBadge?: {
    title: string;
    subtitle: string;
  };
}

export const ABOUT_SHOWCASE_SLIDES: AboutShowcaseSlide[] = [
  {
    id: "local-moving-experts",
    eyebrow: "About ELA Moving",
    title: "We Are Your Local",
    highlightedTitle: "Moving Experts",
    description:
      "ELA Moving is a professional moving company serving Boston, MA and the surrounding communities. Whether you're moving a home, apartment, office, or specialty item, our experienced team delivers a smooth, efficient, and stress-free experience from start to finish.",
    bulletPoints: ABOUT_BULLET_POINTS,
    ctaLabel: "Learn More About Us",
    ctaHref: "/contact",
    backgroundImageSrc: "/images/hero-boston-truck.jpg",
    foregroundImage: {
      src: "/images/photo_6077715127613462543_w.jpg",
      alt: "ELA Moving Boston branded moving truck serving Greater Boston communities",
      title: "ELA Moving Fleet",
    },
    credentialBadge: {
      title: "Licensed & Insured",
      subtitle: `${COMPANY_INFO.usdot} • ${COMPANY_INFO.mcNumber}`,
    },
  },
  {
    id: "packing-and-storage-care",
    eyebrow: "Packing, Storage & Care",
    title: "Complete Protection",
    highlightedTitle: "For Every Room",
    description:
      "From commercial-grade packing supplies and quilted furniture blankets to clean, climate-controlled storage solutions, our uniformed team safeguards your floors, doorways, and belongings throughout transit.",
    bulletPoints: [
      "Full and partial packing with commercial-grade boxes and custom tape",
      "Quilted furniture pads, shrink wrap, and protective floor runners",
      "Clean, monitored short- and long-term climate-controlled storage",
    ],
    ctaLabel: "Explore Packing Services",
    ctaHref: "/packing",
    backgroundImageSrc: "/images/ELA Moving Truck on Suburban Street.png",
    foregroundImage: {
      src: "/images/photo_6077715127613462548_w.jpg",
      alt: "ELA Moving branded heavy-duty packing tape roll used for secure Boston moving and packing services",
      title: "ELA Moving Commercial-Grade Packing Supplies",
    },
    credentialBadge: {
      title: "5.0★ Google Rating",
      subtitle: "100+ Verified Customer Reviews",
    },
  },
  {
    id: "greater-boston-and-interstate",
    eyebrow: "Greater Boston & Interstate",
    title: "Dependable Service",
    highlightedTitle: "Across 19+ Cities",
    description:
      "Rooted in Greater Boston with deep knowledge of local streets, walk-ups, and commercial buildings, ELA Moving coordinates residential, office, and interstate relocations seven days a week.",
    bulletPoints: [
      "Serving Boston, Cambridge, Brookline, Newton, Somerville & 19+ towns",
      "Low-downtime office and commercial business relocations",
      "Punctual crews and clear communication seven days a week (7 AM – 8 PM)",
    ],
    ctaLabel: "Get a Free Estimate",
    ctaHref: "/contact/get-a-free-estimate",
    backgroundImageSrc: "/images/service-commercial.jpg",
    foregroundImage: {
      src: "/images/photo_6077715127613462541_w.jpg",
      alt: "ELA Moving Boston residential and commercial box truck ready for delivery",
      title: "ELA Moving Greater Boston & Interstate Fleet",
    },
    credentialBadge: {
      title: "BBB A+ Rated",
      subtitle: "Serving Greater Boston, MA",
    },
  },
];

export const COMMITMENT_STEPS: ProcessStepItem[] = [
  {
    step: "STEP 01",
    title: "Care in Every Move",
    body: "We treat your home, office, and personal belongings with the same respect we give our own—protecting floors, doorways, and furniture.",
    image: "/images/photo_6077715127613462547_w.jpg",
    alt: "ELA Moving branded protective tape supplies",
  },
  {
    step: "STEP 02",
    title: "Honest Communication",
    body: "Clear estimates, straightforward scheduling, and responsive local dispatch so you always know what to expect before moving day.",
    image: "/images/service-commercial.jpg",
    alt: "Organized office boxes ready for Greater Boston relocation",
  },
  {
    step: "STEP 03",
    title: "Service You Can Count On",
    body: "Dependable arrival windows, trained crews, and fair pricing built to make your local or long-distance relocation stress-free.",
    image: "/images/photo_6077715127613462541_w.jpg",
    alt: "ELA Moving Boston branded truck ready for delivery",
  },
];

export const FAST_EFFICIENT_BULLETS = [
  "Homes, Apartments & Condos",
  "Offices & Commercial Spaces",
  "Pianos, Antiques & Specialty Items",
  "Short- & Long-Distance Moves",
] as const;

export const EXECUTION_HIGHLIGHTS: CTAHighlightItem[] = [
  {
    title: "Homes, Apartments & Condos",
    text: "Protective wrapping, floor runners, and careful room-by-room placement.",
  },
  {
    title: "Offices & Commercial Spaces",
    text: "Organized business relocations planned to minimize operational downtime.",
  },
  {
    title: "Pianos, Antiques & Specialty Items",
    text: "Dedicated padding, skid boards, and trained handling for delicate pieces.",
  },
];

export const TRUST_BADGES: TrustBadge[] = [
  {
    id: "bbb",
    title: "ACCREDITED BUSINESS",
    subtitle: "BBB A+ Rating",
    variant: "bbb",
  },
  {
    id: "google",
    title: "Google",
    subtitle: "5.0 ★ Reviews",
    variant: "google",
  },
  {
    id: "top-rated",
    title: "TOP RATED",
    subtitle: "LOCAL MOVER",
    variant: "toprated",
  },
  {
    id: "licensed",
    title: "LICENSED",
    subtitle: "& INSURED",
    variant: "licensed",
  },
  {
    id: "professional",
    title: "PROFESSIONAL",
    subtitle: "MOVERS",
    variant: "professional",
  },
];

export const VERIFIED_CREDENTIALS: TrustCredentialItem[] = [
  {
    id: "bbb",
    title: "BBB A+ Rated",
    subtitle: "Accredited Business",
    iconVariant: "bbb",
  },
  {
    id: "google",
    title: "5.0 Google Reviews",
    subtitle: "100+ Verified Ratings",
    iconVariant: "star",
  },
  {
    id: "licensed",
    title: "Licensed & Insured",
    subtitle: COMPANY_INFO.usdot,
    iconVariant: "shield",
  },
  {
    id: "professional",
    title: "Professional Movers",
    subtitle: "Uniformed Local Crews",
    iconVariant: "verified",
  },
];

export const REAL_ESTATE_PARTNERS: RealEstatePartner[] = [
  { id: "kw", name: "Keller Williams", displayStyle: "kw" },
  { id: "coldwell", name: "Coldwell Banker", displayStyle: "coldwell" },
  { id: "century21", name: "Century 21", displayStyle: "century21" },
  { id: "remax", name: "RE/MAX", displayStyle: "remax" },
  { id: "compass", name: "Compass", displayStyle: "compass" },
  { id: "sothebys", name: "Sotheby's International Realty", displayStyle: "sothebys" },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "review-michael",
    author: "Michael R.",
    initial: "M",
    location: "Back Bay, Boston",
    rating: 5,
    service: "Residential Moving",
    quote:
      "ELA Moving made our home move so easy. The team was professional, careful, and on time. Highly recommend!",
  },
  {
    id: "review-jennifer",
    author: "Jennifer L.",
    initial: "J",
    location: "Cambridge, MA",
    rating: 5,
    service: "Commercial Moving",
    quote:
      "Great service from start to finish. They handled our office move with zero hassle. We'll definitely use them again.",
  },
  {
    id: "review-daniel",
    author: "Daniel S.",
    initial: "D",
    location: "Newton, MA",
    rating: 5,
    service: "Packing & Moving",
    quote:
      "The packing service was a lifesaver. Everything arrived safely and in perfect condition. A truly reliable moving company.",
  },
];

export const SERVICE_AREAS: string[] = [
  "Boston, MA",
  "Cambridge, MA",
  "Somerville, MA",
  "Brookline, MA",
  "Newton, MA",
  "Waltham, MA",
  "Watertown, MA",
  "Arlington, MA",
  "Medford, MA",
  "Malden, MA",
  "Everett, MA",
  "Quincy, MA",
  "Braintree, MA",
  "Weymouth, MA",
  "Milton, MA",
  "Dedham, MA",
  "Needham, MA",
  "Wellesley, MA",
  "Belmont, MA",
];

export const FOOTER_SERVICES = [
  { label: "Residential Moving", href: "/#services" },
  { label: "Commercial Moving", href: "/#services" },
  { label: "Apartment Moving", href: "/#services" },
  { label: "Packing Services", href: "/#services" },
  { label: "Storage Services", href: "/#services" },
  { label: "Piano & Organ Moving", href: "/#services" },
  { label: "Art & Antique Moving", href: "/contact?service=Piano+%26+Organ+Moving" },
  { label: "College Student Moving", href: "/contact?service=Residential+Moving" },
] as const;

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Service Areas", href: "/#service-areas" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact Us", href: "/contact" },
  { label: "Get a Free Estimate", href: "/contact" },
] as const;

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item:
        item.path === "/"
          ? COMPANY_INFO.siteUrl
          : `${COMPANY_INFO.siteUrl}${item.path}`,
    })),
  };
}

export function buildOrganizationEntityRef(): Record<string, unknown> {
  return {
    "@type": ["MovingCompany", "LocalBusiness"],
    "@id": `${COMPANY_INFO.siteUrl}/#organization`,
    name: COMPANY_INFO.name,
    legalName: COMPANY_INFO.legalName,
    url: COMPANY_INFO.siteUrl,
    telephone: COMPANY_INFO.phoneRaw,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Boston",
      addressRegion: "MA",
      postalCode: "02116",
      addressCountry: "US",
    },
  };
}

export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  ogTitle,
  ogDescription,
  twitterDescription,
}: {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterDescription?: string;
}): Metadata {
  const fullUrl =
    canonicalPath === "/"
      ? COMPANY_INFO.siteUrl
      : `${COMPANY_INFO.siteUrl}${canonicalPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: fullUrl,
      siteName: COMPANY_INFO.legalName,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description: twitterDescription ?? ogDescription ?? description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

