import type { Metadata } from "next";
import {
  COMPANY_INFO,
  buildBreadcrumbJsonLd,
  buildOrganizationEntityRef,
  buildPageMetadata,
  type FAQItem,
} from "./siteData";

export interface ChecklistPhase {
  phase: string;
  timeframe: string;
  title: string;
  tasks: string[];
}

export const MOVING_DAY_CHECKLIST_PHASES: ChecklistPhase[] = [
  {
    phase: "STAGE 01",
    timeframe: "4–6 Weeks Before Moving",
    title: "Plan Scope, Declutter & Reserve Your Date",
    tasks: [
      "Request your written moving estimate and lock in your preferred Greater Boston moving date.",
      "Check condo association or commercial building rules for freight elevator reservations and COI requirements.",
      "Sort closets, basements, and storage areas—donate, sell, or recycle items you won't bring to your new space.",
      "Decide whether you want full-service packing, kitchen/fragile-only packing, or self-packing.",
    ],
  },
  {
    phase: "STAGE 02",
    timeframe: "2–3 Weeks Before Moving",
    title: "Permits, Utilities & Room-by-Room Labeling",
    tasks: [
      "Apply for City of Boston, Cambridge, Somerville, or Brookline moving truck street occupancy permits if curb parking is needed.",
      "Schedule transfer or activation dates for electricity, gas, internet, and USPS mail forwarding.",
      "Begin packing off-season clothing, books, and decor—label both the top and side of each carton by destination room.",
      "Confirm parking access, stair flights, and specialty items (pianos, safes, stone tables) with your moving coordinator.",
    ],
  },
  {
    phase: "STAGE 03",
    timeframe: "3–5 Days Before Moving",
    title: "Essentials Box & Final Building Confirmation",
    tasks: [
      "Pack a clearly marked 'First-Night Essentials' bag with medications, chargers, documents, keys, toiletries, and basic tools.",
      "Re-confirm elevator reservation times and verify that street parking permit signs are posted on time.",
      "Defrost and dry refrigerators/freezers 24 hours prior if appliances are traveling on the truck.",
      "Set aside jewelry, passports, laptops, and irreplaceable heirlooms to transport personally.",
    ],
  },
  {
    phase: "STAGE 04",
    timeframe: "Moving Day",
    title: "Walkthrough, Loading & Final Inspection",
    tasks: [
      "Greet your uniformed crew lead for a quick room-by-room walkthrough to highlight fragile cartons and priority items.",
      "Keep hallways, stairs, and entryways clear while movers lay floor runners and wrap furniture.",
      "Perform a final sweep of every closet, cabinet, drawer, basement, and garage before the truck departs.",
      "Direct room placement at your new address and verify bed/table reassembly before signing completion paperwork.",
    ],
  },
];

export const COMPREHENSIVE_FAQ_GROUPS: {
  id: string;
  eyebrow: string;
  title: string;
  highlightedTitle: string;
  items: FAQItem[];
}[] = [
  {
    id: "estimates-scheduling",
    eyebrow: "Estimates & Booking",
    title: "Quotes, Scheduling &",
    highlightedTitle: "Availability",
    items: [
      {
        id: "faq-how-quote",
        question: "How do I get a free moving estimate from ELA Moving?",
        answer:
          "Complete our online moving estimate form or call 781-ELA-2203 between 7:00 AM and 8:00 PM (Monday–Sunday). Share your origin and destination cities, target move date, home or office size, and any stairs or specialty items for a clear, no-obligation quote.",
      },
      {
        id: "faq-when-book",
        question: "How far in advance should I reserve my moving date in Boston?",
        answer:
          "We recommend booking 2 to 4 weeks in advance for standard local moves, and 4 to 8 weeks ahead for month-end dates, summer moves, interstate relocations, or Boston's late-August / September 1st lease cycle.",
      },
      {
        id: "faq-reschedule",
        question: "What if my real estate closing date changes?",
        answer:
          "Contact your moving coordinator as soon as you learn of a closing adjustment. We work with Greater Boston buyers, sellers, and agents daily to adjust dates or arrange short-term bridge storage when closings shift.",
      },
    ],
  },
  {
    id: "protection-licensing",
    eyebrow: "Protection, Permits & COIs",
    title: "Licensing, Building Rules &",
    highlightedTitle: "Furniture Care",
    items: [
      {
        id: "faq-licensed",
        question: "Is ELA Moving licensed and insured?",
        answer:
          "Yes. ELA Moving is a licensed and insured moving company operating under USDOT #3948120 and MC #1482910 for local Massachusetts and interstate relocations.",
      },
      {
        id: "faq-coi",
        question: "Can you provide a Certificate of Insurance (COI) for my condo or office building?",
        answer:
          "Yes. Many managed apartment towers, condo associations, and commercial properties in Boston and Cambridge require a COI prior to move day. Share your building's sample COI requirements with our team early so documentation is ready.",
      },
      {
        id: "faq-furniture-wrap",
        question: "How do your crews protect furniture and hardwood floors?",
        answer:
          "Crews place protective floor runners at entryways, wrap upholstered pieces in clean stretch wrap, and pad wood, glass, and casegoods in heavy-duty quilted moving blankets before carrying them out.",
      },
    ],
  },
  {
    id: "packing-storage-faq",
    eyebrow: "Packing & Storage",
    title: "Packing Supplies &",
    highlightedTitle: "Storage Options",
    items: [
      {
        id: "faq-partial-packing",
        question: "Can I hire ELA Moving to pack just my kitchen and fragile items?",
        answer:
          "Yes. You can choose full-household packing or partial fragile-only packing focused on dishes, stemware, mirrors, artwork, and electronics.",
      },
      {
        id: "faq-storage-types",
        question: "What storage options do you offer if my new home isn't ready yet?",
        answer:
          "We provide clean, monitored, climate-controlled short- and long-term vault storage as well as portable storage container loading and coordination in Boston and New Hampshire.",
      },
    ],
  },
];

export const UPCOMING_BLOG_TOPICS = [
  {
    category: "Boston Permits & Logistics",
    title: "How to Apply for a City of Boston Moving Truck Street Permit",
    summary:
      "Neighborhood timelines, sign-posting rules, and tips for Back Bay, Beacon Hill, South End, and North End moves.",
  },
  {
    category: "Apartment Moving",
    title: "Surviving Boston's September 1st Lease Turnover Without the Stress",
    summary:
      "When to reserve elevators, how to handle overnight lease gaps, and packing strategies for walk-up apartments.",
  },
  {
    category: "Packing & Protection",
    title: "Room-by-Room Kitchen & Fragile Dish Packing Guide",
    summary:
      "How professional packers cushion stemware, plates, artwork, and mirrors using double-walled dish packs.",
  },
] as const;

export const CHECKLIST_METADATA: Metadata = buildPageMetadata({
  title: "Moving Day Checklist | Week-by-Week Boston Relocation Guide",
  description:
    "Follow ELA Moving Boston's step-by-step moving day checklist—from 6 weeks out to moving day—covering permits, packing, utilities, and walkthrough tips.",
  canonicalPath: "/resources/moving-day-checklist",
});

export const FAQ_PAGE_METADATA: Metadata = buildPageMetadata({
  title: "Moving FAQ | Frequently Asked Questions | ELA Moving Boston",
  description:
    "Get clear answers to common Greater Boston moving questions about free estimates, licensing (USDOT #3948120), building COIs, packing, storage, and permits.",
  canonicalPath: "/resources/faq",
});

export const BLOG_PAGE_METADATA: Metadata = buildPageMetadata({
  title: "Moving Tips & Greater Boston Relocation Blog | ELA Moving",
  description:
    "Practical Greater Boston moving guides, neighborhood permit advice, packing resources, and commercial relocation insights from ELA Moving.",
  canonicalPath: "/blog",
});

export function buildResourcePageJsonLd(
  name: string,
  path: string,
  description: string,
  parentLabel = "Resources"
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name,
        url: `${COMPANY_INFO.siteUrl}${path}`,
        description,
        publisher: buildOrganizationEntityRef(),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: parentLabel, path },
      ]),
    ],
  };
}
