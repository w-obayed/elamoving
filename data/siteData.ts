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

export interface TrustBadge {
  id: string;
  title: string;
  subtitle: string;
  variant: "bbb" | "google" | "toprated" | "licensed" | "professional";
}

export interface CustomerReview {
  id: string;
  author: string;
  initial: string;
  location: string;
  rating: number;
  quote: string;
  service: string;
}

export interface RealEstatePartner {
  id: string;
  name: string;
  displayStyle: "kw" | "coldwell" | "century21" | "remax" | "compass" | "sothebys";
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
  usdot: "USDOT #3948120",
  mcNumber: "MC #1482910",
  siteUrl: "https://elamoving.com",
  social: {
    facebook: "https://www.facebook.com/elamovingboston",
    instagram: "https://www.instagram.com/elamovingboston",
  },
  youtubeVideoId: "dQw4w9WgXcQ",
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
        href: "/contact",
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

export const FAST_EFFICIENT_BULLETS = [
  "Homes, Apartments & Condos",
  "Offices & Commercial Spaces",
  "Pianos, Antiques & Specialty Items",
  "Short- & Long-Distance Moves",
] as const;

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
  { label: "Get a Free Estimate", href: "/#contact-section" },
] as const;
