import {
  COMMITMENT_STEPS,
  CUSTOMER_REVIEWS,
  WHY_CHOOSE_FEATURED_CARDS,
  WHY_CHOOSE_SECONDARY_ITEMS,
  type InternalLinkCardItem,
} from "./siteData";
import type { ServicePageConfig } from "./servicesData";

const CORE_MOVING_INTERNAL_LINKS: InternalLinkCardItem[] = [
  {
    label: "Residential Movers",
    href: "/moving-services/residential-movers",
    description: "Single-family homes, condos, and townhomes across Greater Boston.",
  },
  {
    label: "Apartment Movers",
    href: "/moving-services/apartment-movers",
    description: "Walk-up brownstones, elevator reservations, and tight city streets.",
  },
  {
    label: "Commercial Movers",
    href: "/moving-services/commercial-movers",
    description: "Organized office, retail, and business facility relocations.",
  },
  {
    label: "Professional Packing",
    href: "/packing",
    description: "Full-home and fragile-only packing with commercial-grade supplies.",
  },
];

const LONG_HAUL_INTERNAL_LINKS: InternalLinkCardItem[] = [
  {
    label: "Interstate Movers",
    href: "/moving-services/interstate-movers",
    description: "Licensed state-to-state moving throughout New England and the East Coast.",
  },
  {
    label: "Long Distance Movers",
    href: "/moving-services/long-distance-movers",
    description: "Dedicated multi-state relocations with itemized inventory protection.",
  },
  {
    label: "Cross Country Movers",
    href: "/moving-services/cross-country-movers",
    description: "Coast-to-coast household and executive relocations from Boston.",
  },
  {
    label: "Portable Storage in Boston",
    href: "/storage/portable-storage-containers-boston",
    description: "Flexible container and climate-controlled storage during transitions.",
  },
];

export const MOVING_SERVICES_CATALOG: Record<string, ServicePageConfig> = {
  "local-movers": {
    slug: "local-movers",
    canonicalPath: "/moving-services/local-movers",
    serviceName: "Local Movers in Greater Boston",
    defaultFormService: "Residential Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Local Movers" },
    ],
    seo: {
      title: "Local Movers in Boston, MA | Greater Boston Local Moving Crew",
      description:
        "Dependable local movers serving Boston, Cambridge, Brookline, Somerville, Newton, and 19+ Greater Boston communities. Licensed & insured crews. Call 781-ELA-2203.",
    },
    hero: {
      variant: "split",
      eyebrow: "Greater Boston Local Moving",
      title: "Local Movers Who Know",
      highlightedPill: "Every Boston Street",
      description:
        "From Back Bay brownstones and Cambridge triple-deckers to suburban homes along Route 128, our uniformed local crews navigate parking permits, tight stairwells, and busy streets with ease.",
      highlights: [
        {
          title: "19+ Metro Boston Communities",
          description: "Daily local routes across Boston, Cambridge, Somerville, Brookline & Newton.",
        },
        {
          title: "Floor, Doorway & Banister Protection",
          description: "Neoprene floor runners, padded door jambs, and quilted furniture blankets.",
        },
        {
          title: "Licensed & Insured Local Fleet",
          description: "Backed by USDOT #3948120 & MC #1482910 credentials.",
        },
      ],
      imageSrc: "/images/ELA Moving Truck on Suburban Street.png",
      imageAlt: "ELA Moving local moving truck parked on a Greater Boston neighborhood street",
    },
    details: {
      eyebrow: "Neighborhood Moving Expertise",
      introTitle: "Smooth Short-Distance",
      introHighlightedTitle: "Moves Across Metro Boston",
      introParagraphs: [
        "Local moves within Greater Boston come with unique neighborhood challenges—narrow one-way streets, resident-only parking zones, historic walk-up staircases, and strict condo association move windows.",
        "ELA Moving plans every local relocation around your exact origin and destination logistics so moving day runs calmly, safely, and on schedule.",
      ],
      includedHeading: "Included With Every Local Move",
      includedItems: [
        "Quilted furniture pad wrapping & stretch wrap",
        "Standard bed & dining table disassembly/reassembly",
        "Floor runners & entryway protection",
        "Wardrobe box use for hanging closet garments",
        "Room-by-room placement at your new address",
        "Clear dispatch arrival window communication",
      ],
      image: {
        src: "/images/photo_6077715127613462541_w.jpg",
        alt: "ELA Moving Boston local box truck ready for neighborhood loading",
      },
      optionsEyebrow: "Local Relocation Scenarios",
      optionsTitle: "Tailored Local",
      optionsHighlightedTitle: "Moving Support",
      options: [
        {
          title: "Neighborhood Home & Townhome Moves",
          description: "Full-crew loading, transport, and room setup between Boston-area neighborhoods and suburbs.",
          href: "/moving-services/residential-movers",
          ctaLabel: "Explore Residential Moving",
        },
        {
          title: "Urban Condo & Walk-Up Relocations",
          description: "Coordinated around freight elevator reservations, loading docks, and Boston street occupancy permits.",
          href: "/moving-services/apartment-movers",
          ctaLabel: "Explore Apartment Moving",
        },
        {
          title: "Local Packing + Moving Bundles",
          description: "Add full-home or kitchen-only packing the day before your local move to save hours of prep.",
          href: "/packing",
          ctaLabel: "View Packing Services",
        },
      ],
    },
    whyChooseUs: {
      eyebrow: "Why Neighbors Choose ELA",
      title: "Local Knowledge.",
      highlightedTitle: "Careful Execution.",
      description: "Our crews live and work in Greater Boston, bringing neighborhood familiarity and courteous service to every block.",
      featuredCards: WHY_CHOOSE_FEATURED_CARDS,
      secondaryItems: WHY_CHOOSE_SECONDARY_ITEMS,
    },
    reviews: {
      eyebrow: "Local Customer Feedback",
      title: "Reviews From",
      highlightedTitle: "Boston Neighbors",
      items: CUSTOMER_REVIEWS,
    },
    faqs: {
      title: "Local Moving",
      highlightedTitle: "Questions",
      items: [
        {
          id: "local-permits",
          question: "Do I need a Boston moving truck parking permit for a local move?",
          answer:
            "In dense neighborhoods such as Back Bay, Beacon Hill, South End, North End, and parts of Cambridge or Somerville, street occupancy permits reserve curb space directly in front of your building and shorten carry times. Our coordinators can advise whether your block requires one.",
        },
        {
          id: "local-radius",
          question: "What counts as a local move in Massachusetts?",
          answer:
            "Local moves generally cover relocations within Greater Boston and Eastern Massachusetts completed within the same day without overnight interstate transit.",
        },
        {
          id: "local-furniture",
          question: "Do your local movers disassemble and reassemble beds?",
          answer:
            "Yes. Standard bed frames, dining tables, and modular sectionals are disassembled at pickup, wrapped in quilted pads, and reassembled in the rooms you choose.",
        },
      ],
    },
    relatedLinks: {
      services: CORE_MOVING_INTERNAL_LINKS,
    },
  },

  "residential-movers": {
    slug: "residential-movers",
    canonicalPath: "/moving-services/residential-movers",
    serviceName: "Residential Movers",
    defaultFormService: "Residential Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Residential Movers" },
    ],
    seo: {
      title: "Residential Movers in Boston, MA | Home & Household Moving",
      description:
        "Trusted residential movers in Greater Boston for single-family homes, condos, and townhomes. Careful furniture protection, packing, and storage. Call 781-ELA-2203.",
    },
    hero: {
      variant: "split",
      eyebrow: "Household Relocation Specialists",
      title: "Residential Movers Treating",
      highlightedPill: "Your Home Like Ours",
      description:
        "Relocating a family home takes organization, patience, and respect for everything inside it. Our trained residential crews protect hardwood floors, heirloom furniture, and fragile keepsakes from start to finish.",
      imageSrc: "/images/hero-boston-truck.jpg",
      imageAlt: "ELA Moving residential box truck outside a Greater Boston family home",
    },
    details: {
      eyebrow: "Complete Household Care",
      introTitle: "Stress-Free Home,",
      introHighlightedTitle: "Condo & Townhome Moves",
      introParagraphs: [
        "Whether you are upsizing to a Newton single-family home, downsizing to a Brookline condo, or coordinating back-to-back real estate closings, ELA Moving builds a clear residential moving plan around your household.",
        "Every piece of upholstered furniture is shrink-wrapped and blanketed before leaving the room, keeping fabrics clean and wood finishes scratch-free in any New England weather.",
      ],
      includedHeading: "Residential Protection Standard",
      includedItems: [
        "Hardwood floor, carpet & stair-rail protection",
        "Full blanket-wrapping for dressers, armoires & tables",
        "Mattress bagging & upholstered sofa shrink-wrapping",
        "Garage, basement & patio item loading",
        "Specialty care for pianos, mirrors & artwork",
        "Flexible between-closing storage options",
      ],
      image: {
        src: "/images/photo_6077715127613462543_w.jpg",
        alt: "ELA Moving truck prepared for Greater Boston residential household relocation",
      },
    },
    process: {
      eyebrow: "How Household Moves Work",
      title: "Three Steps to",
      highlightedTitle: "Move-In Comfort",
      description: "A predictable residential workflow from initial walkthrough to final furniture placement.",
      steps: COMMITMENT_STEPS,
    },
    reviews: {
      items: [CUSTOMER_REVIEWS[0], CUSTOMER_REVIEWS[2], CUSTOMER_REVIEWS[1]],
    },
    faqs: {
      title: "Residential Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "res-closing-gap",
          question: "What if my home sale closes a few days before my new home is ready?",
          answer:
            "We offer short-term climate-controlled storage and portable storage coordination so we can load your household on closing day and deliver once your new keys are in hand.",
        },
        {
          id: "res-drawers",
          question: "Can clothes stay inside dresser drawers during a residential move?",
          answer:
            "Lightweight folded clothing can usually stay in sturdy dressers, while heavy items, liquids, jewelry, and breakables should be packed separately so furniture frames stay secure on stairs.",
        },
      ],
    },
    relatedLinks: {
      services: CORE_MOVING_INTERNAL_LINKS,
    },
  },

  "office-movers-boston": {
    slug: "office-movers-boston",
    canonicalPath: "/moving-services/office-movers-boston",
    serviceName: "Office Movers Boston",
    defaultFormService: "Commercial Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Office Movers Boston" },
    ],
    seo: {
      title: "Office Movers Boston, MA | Low-Downtime Corporate Relocation",
      description:
        "Organized Boston office movers for workstations, IT equipment, conference rooms, and corporate suites. COI coordination & weekend scheduling. Call 781-ELA-2203.",
    },
    hero: {
      variant: "split",
      eyebrow: "Boston Corporate Relocation",
      title: "Office Movers Boston",
      highlightedPill: "Built for Zero Hassle",
      description:
        "Keep your team productive while we relocate desks, monitors, conference tables, and file systems across Downtown Boston, Back Bay, Seaport, Cambridge, and Route 128 office parks.",
      highlights: [
        {
          title: "Building COI & Loading Dock Coordination",
          description: "Seamless scheduling with Boston commercial property management teams.",
        },
        {
          title: "Color-Coded Department Labeling",
          description: "Every workstation, monitor, and crate lands at the right desk.",
        },
        {
          title: "After-Hours & Weekend Windows",
          description: "Flexible move times planned around your business operations.",
        },
      ],
      imageSrc: "/images/service-commercial.jpg",
      imageAlt: "Packed and labeled corporate office workstations ready for Boston office movers",
    },
    trust: {
      enabled: true,
      showPartners: false,
    },
    details: {
      eyebrow: "Structured Office Transitions",
      introTitle: "Organized Boston",
      introHighlightedTitle: "Workplace Relocations",
      introParagraphs: [
        "Moving an office in Boston requires strict adherence to commercial building rules—freight elevator bookings, masonite corridor protection, Certificate of Insurance (COI) filings, and tight dock windows.",
        "ELA Moving coordinates directly with your office manager and building staff so workstations, reception areas, server racks, and supply rooms are moved methodically and set up ready for Monday morning.",
      ],
      includedHeading: "Office Relocation Capabilities",
      includedItems: [
        "Certificate of Insurance (COI) documentation for buildings",
        "Masonite floor protection for commercial lobbies & hallways",
        " modular desk, conference table & shelving disassembly",
        "Anti-static & padded protection for monitors & peripherals",
        "Labeled file cabinet & archive box organization",
        "Short- or long-term commercial furniture warehousing",
      ],
      image: {
        src: "/images/service-commercial.jpg",
        alt: "Boston office relocation boxes organized by department",
      },
    },
    process: {
      eyebrow: "Office Move Workflow",
      title: "Planned to Minimize",
      highlightedTitle: "Business Downtime",
      description: "Every corporate relocation follows a structured floor-plan sequence.",
      steps: [
        {
          step: "PHASE 01",
          title: "Pre-Move Walkthrough & COI",
          body: "We review workstation counts, freight elevator dimensions, dock access, and building COI requirements in advance.",
          image: "/images/service-commercial.jpg",
          alt: "Pre-move Boston office floor plan preparation",
        },
        {
          step: "PHASE 02",
          title: "Labeled Packing & Equipment Wrap",
          body: "Monitors, chairs, files, and common-area furnishings are tagged by zone and wrapped for safe commercial transit.",
          image: "/images/photo_6077715127613462548_w.jpg",
          alt: "Commercial packing tape and labeling supplies",
        },
        {
          step: "PHASE 03",
          title: "Placement & Desk Reassembly",
          body: "Crews place cartons and reassemble desks according to your new suite layout so staff can plug in and resume work.",
          image: "/images/photo_6077715127613462543_w.jpg",
          alt: "ELA Moving commercial fleet delivering office furniture",
        },
      ],
    },
    reviews: {
      eyebrow: "Business Client Feedback",
      title: "Trusted by",
      highlightedTitle: "Local Businesses",
      items: [CUSTOMER_REVIEWS[1], CUSTOMER_REVIEWS[0], CUSTOMER_REVIEWS[2]],
    },
    faqs: {
      title: "Boston Office Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "office-coi",
          question: "Can ELA Moving provide a Certificate of Insurance (COI) for our office building?",
          answer:
            "Yes. Commercial high-rises in Downtown Boston, Back Bay, Seaport, and Cambridge almost always require a COI naming ownership and property management for both origin and destination buildings. Visit our Insurance page or share your building packet when requesting a quote.",
        },
        {
          id: "office-weekend",
          question: "Do you schedule evening or weekend office moves?",
          answer:
            "Yes. We operate Monday through Sunday and regularly schedule Friday afternoon or weekend relocations so your employees experience minimal disruption.",
        },
      ],
    },
    relatedLinks: {
      services: [
        {
          label: "Commercial Movers",
          href: "/moving-services/commercial-movers",
          description: "Retail, studio, warehouse, and multi-suite business moves.",
        },
        {
          label: "Receiving and Warehousing",
          href: "/moving-services/other-services/receiving-and-warehousing",
          description: "Commercial furniture receiving, inspection, and scheduled delivery.",
        },
        {
          label: "Moving Insurance & COI",
          href: "/contact/insurance",
          description: "Building Certificate of Insurance and valuation information.",
        },
        {
          label: "Packing Services",
          href: "/packing",
          description: "Supply delivery and full-service office file & supply packing.",
        },
      ],
    },
  },

  "commercial-movers": {
    slug: "commercial-movers",
    canonicalPath: "/moving-services/commercial-movers",
    serviceName: "Commercial Movers",
    defaultFormService: "Commercial Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Commercial Movers" },
    ],
    seo: {
      title: "Commercial Movers in Greater Boston, MA | Business Relocation",
      description:
        "Licensed Greater Boston commercial movers for retail stores, studios, clinics, offices, and light industrial spaces. Reliable scheduling & careful handling.",
    },
    hero: {
      variant: "split",
      eyebrow: "Business & Facility Moving",
      title: "Commercial Movers Keeping",
      highlightedPill: "Operations Moving",
      description:
        "From retail storefronts and design studios to medical suites and light warehouse spaces, ELA Moving delivers disciplined commercial relocations across Greater Boston.",
      imageSrc: "/images/photo_6077715127613462543_w.jpg",
      imageAlt: "ELA Moving commercial box truck ready for Greater Boston business relocation",
    },
    details: {
      eyebrow: "Commercial Moving Solutions",
      introTitle: "Dependable Relocations for",
      introHighlightedTitle: "Every Commercial Space",
      introParagraphs: [
        "Commercial relocations involve fixtures, shelving, inventory stock, specialized equipment, and strict landlord turnover deadlines.",
        "Our uniformed crews work from a clear room-and-zone plan so retail displays, back-office stockrooms, studio equipment, and reception areas arrive intact and organized.",
      ],
      includedHeading: "Commercial Sectors & Capabilities",
      includedItems: [
        "Retail storefronts, showrooms & display fixtures",
        "Professional, legal, dental & wellness suites",
        "Creative studios, labs & educational spaces",
        "Inventory racking, stockroom cartons & supply shelving",
        "Internal suite-to-suite or multi-site transfers",
        "Commercial storage during build-outs & tenant improvements",
      ],
      image: {
        src: "/images/service-commercial.jpg",
        alt: "Commercial boxes staged for business relocation in Greater Boston",
      },
      optionsEyebrow: "Related B2B Services",
      optionsTitle: "Specialized Commercial",
      optionsHighlightedTitle: "Support",
      options: [
        {
          title: "Corporate & Tech Office Moves",
          description: "Dedicated workstation, conference room, and IT peripheral relocation in Boston & Cambridge.",
          href: "/moving-services/office-movers-boston",
          ctaLabel: "Office Movers Boston",
        },
        {
          title: "Receiving & Warehousing",
          description: "Accept commercial furniture shipments, inspect items, and deliver when your build-out finishes.",
          href: "/moving-services/other-services/receiving-and-warehousing",
          ctaLabel: "Receiving & Warehousing",
        },
        {
          title: "In-Building Suite Transfers",
          description: "Reconfigure floors, clear rooms for renovations, or shift departments within the same property.",
          href: "/moving-services/in-house-moving",
          ctaLabel: "In-House Moving",
        },
      ],
    },
    faqs: {
      title: "Commercial Moving",
      highlightedTitle: "Questions",
      items: [
        {
          id: "comm-renovation",
          question: "Can you store our commercial furniture while our new space finishes construction?",
          answer:
            "Yes. If contractor timelines shift, we can hold commercial furniture, boxed inventory, and fixtures in secure storage until your space is ready for occupancy.",
        },
        {
          id: "comm-estimate",
          question: "How do you estimate a commercial move?",
          answer:
            "Share your origin/destination locations, approximate square footage or workstation/fixture list, elevator/dock access, and target dates via our estimate form or by calling 781-ELA-2203.",
        },
      ],
    },
    relatedLinks: {
      services: CORE_MOVING_INTERNAL_LINKS,
    },
  },

  "in-house-moving": {
    slug: "in-house-moving",
    canonicalPath: "/moving-services/in-house-moving",
    serviceName: "In-House Moving Services",
    defaultFormService: "Residential Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "IN HOUSE MOVING" },
    ],
    seo: {
      title: "In-House Moving Services Boston, MA | Furniture Rearranging & Heavy Lifting",
      description:
        "Need heavy furniture moved inside your home or building? ELA Moving provides in-house moving for floor refinishing, renovations, staging, and loading help in Boston.",
    },
    hero: {
      variant: "inner",
      title: "In-House Moving",
      highlightedPill: "& Heavy Furniture Shifting",
      description:
        "You don't need to be changing addresses to hire professional movers. Our Greater Boston crews move heavy sectionals, armoires, pianos, appliances, and office furniture safely between rooms or floors.",
    },
    trust: { enabled: false },
    details: {
      eyebrow: "On-Property Moving Labor",
      introTitle: "Safe Heavy Lifting",
      introHighlightedTitle: "Without Leaving Home",
      introParagraphs: [
        "Hardwood floor refinishing, remodeling projects, nursery setups, and home staging often require clearing entire rooms or carrying heavy pieces up and down narrow Boston staircases.",
        "Instead of risking back strain, gouged walls, or scratched floors, let our trained movers pad, lift, and reposition your furniture exactly where you need it.",
      ],
      includedHeading: "Common In-House Moving Uses",
      includedItems: [
        "Clearing rooms for hardwood floor sanding or carpet installation",
        "Carrying heavy dressers, beds & sectionals between floors",
        "Moving upright or baby grand pianos to another room",
        "Shifting items to garages, basements, or on-site storage pods",
        "Unloading or loading rental trucks & portable containers",
        "Same-building apartment-to-apartment transfers",
      ],
      image: {
        src: "/images/photo_6077715127613462540_w.jpg",
        alt: "ELA Moving crew equipped for specialty and heavy in-house furniture moving",
      },
    },
    process: {
      eyebrow: "Simple On-Site Support",
      title: "How In-House",
      highlightedTitle: "Moves Work",
      description: "Fast, careful on-site assistance with professional moving equipment.",
      steps: COMMITMENT_STEPS,
    },
    faqs: {
      title: "In-House Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "inhouse-two-visits",
          question: "Can you clear furniture out before floor refinishing and move it back once floors cure?",
          answer:
            "Yes. We frequently schedule a two-visit plan: moving furniture into an adjacent room, garage, or portable container before work starts, then returning to place felt pads and reset each room once floors dry.",
        },
        {
          id: "inhouse-equipment",
          question: "Do movers bring dollies, straps, and pads for in-house moves?",
          answer:
            "Yes. Our crew arrives with shoulder harnesses, rubber-wheeled dollies, floor runners, toolkits, and quilted moving blankets.",
        },
      ],
    },
    relatedLinks: {
      services: [
        {
          label: "Hourly Movers",
          href: "/moving-services/hourly-movers",
          description: "Flexible hourly moving labor and truck support.",
        },
        {
          label: "Real Estate Staging Help",
          href: "/moving-services/other-services/real-estate-staging-help",
          description: "Pre-listing furniture rearranging and decluttering support.",
        },
        {
          label: "Portable Storage in Boston",
          href: "/storage/portable-storage-containers-boston",
          description: "On-site container loading during home renovations.",
        },
        {
          label: "Residential Movers",
          href: "/moving-services/residential-movers",
          description: "Full-service household moving across Greater Boston.",
        },
      ],
    },
  },

  "interstate-movers": {
    slug: "interstate-movers",
    canonicalPath: "/moving-services/interstate-movers",
    serviceName: "Interstate Movers",
    defaultFormService: "Long-Distance Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Interstate Movers" },
    ],
    seo: {
      title: "Interstate Movers Boston, MA | Licensed State-to-State Moving",
      description:
        "Licensed & insured interstate movers based in Greater Boston (USDOT #3948120 • MC #1482910). Reliable state-to-state relocations across New England & the East Coast.",
    },
    hero: {
      variant: "split",
      eyebrow: "USDOT #3948120 • MC #1482910",
      title: "Licensed Interstate Movers",
      highlightedPill: "From Greater Boston",
      description:
        "Crossing state lines requires federally authorized interstate moving credentials, thorough load protection, and clear delivery windows. Move between Massachusetts, New Hampshire, New York, and beyond with confidence.",
      imageSrc: "/images/ELA Moving Truck on Suburban Street.png",
      imageAlt: "ELA Moving interstate box truck departing Greater Boston",
    },
    details: {
      eyebrow: "State-to-State Relocation",
      introTitle: "Coordinated Moves",
      introHighlightedTitle: "Across State Lines",
      introParagraphs: [
        "Whether you are relocating from Boston to Southern New Hampshire, moving down the I-95 corridor to Connecticut, New York, New Jersey, or Washington, D.C., interstate moves demand extra preparation and secure load strapping.",
        "Operating under USDOT #3948120 and MC #1482910, ELA Moving provides direct communication, itemized coordination, and careful handling from pickup to final placement.",
      ],
      includedHeading: "Interstate Moving Standards",
      includedItems: [
        "Federally licensed interstate operating authority (USDOT & MC)",
        "Multi-layer blanket & stretch-wrap protection for highway transit",
        "Coordinated pickup & delivery scheduling windows",
        "Full or partial pre-move packing options",
        "Short-term storage if out-of-state closing dates don't align",
        "Single point of contact through delivery",
      ],
      image: {
        src: "/images/hero-boston-truck.jpg",
        alt: "ELA Moving licensed interstate moving truck in Boston, MA",
      },
    },
    process: {
      eyebrow: "State-to-State Process",
      title: "Clear Steps From",
      highlightedTitle: "Pickup to Arrival",
      description: "Structured planning eliminates surprises on out-of-state moves.",
      steps: COMMITMENT_STEPS,
    },
    faqs: {
      title: "Interstate Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "interstate-credentials",
          question: "Is ELA Moving licensed for interstate moves outside Massachusetts?",
          answer:
            "Yes. ELA Moving holds active federal interstate operating credentials (USDOT #3948120 and MC #1482910) for state-to-state household and commercial relocations.",
        },
        {
          id: "interstate-nh",
          question: "Do you handle moves between Greater Boston and New Hampshire?",
          answer:
            "Yes—Boston to New Hampshire and New Hampshire to Greater Boston are among our most frequent regional interstate corridors.",
        },
      ],
    },
    relatedLinks: {
      services: LONG_HAUL_INTERNAL_LINKS,
    },
  },

  "long-distance-movers": {
    slug: "long-distance-movers",
    canonicalPath: "/moving-services/long-distance-movers",
    serviceName: "Long Distance Movers",
    defaultFormService: "Long-Distance Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Long Distance Movers" },
    ],
    seo: {
      title: "Long Distance Movers Boston, MA | Reliable Out-of-State Relocation",
      description:
        "Plan a smooth long-distance move from Greater Boston with ELA Moving. Careful packing, itemized protection, and dependable delivery schedules. Call 781-ELA-2203.",
    },
    hero: {
      variant: "split",
      eyebrow: "Long-Distance Relocation",
      title: "Long Distance Movers",
      highlightedPill: "Every Mile Protected",
      description:
        "Moving hundreds of miles away is a major milestone. Our Greater Boston team combines export-grade furniture protection, organized labeling, and responsive communication so your belongings arrive safely.",
      imageSrc: "/images/hero-boston-truck.jpg",
      imageAlt: "ELA Moving truck prepared for long-distance relocation from Boston",
    },
    details: {
      eyebrow: "Built for the Long Haul",
      introTitle: "Thorough Preparation for",
      introHighlightedTitle: "Multi-State Moves",
      introParagraphs: [
        "Long-distance transit subjects furniture and boxes to hours of highway vibration and temperature shifts. Proper box cushioning, tight tier loading, and heavy-duty blanket padding make all the difference.",
        "We work with you ahead of moving week to confirm inventory details, building access at both ends, packing needs, and realistic delivery windows.",
      ],
      includedHeading: "Long-Distance Move Essentials",
      includedItems: [
        "Pre-move inventory review & transparent estimate",
        "Double-padded protection for wood, glass & antiques",
        "Labeled room inventory for organized unloading",
        "Furniture disassembly at origin & reassembly at destination",
        "Optional full-service packing & custom fragile protection",
        "Climate-controlled storage-in-transit availability",
      ],
      image: {
        src: "/images/photo_6077715127613462547_w.jpg",
        alt: "ELA Moving heavy-duty sealing and protective supplies for long-distance moves",
      },
    },
    whyChooseUs: {
      eyebrow: "Dependable Long-Haul Care",
      title: "Accountability Across",
      highlightedTitle: "Every Mile",
      description: "From Boston pickup to out-of-state placement, your belongings stay in trained, uniformed hands.",
      featuredCards: WHY_CHOOSE_FEATURED_CARDS,
      secondaryItems: WHY_CHOOSE_SECONDARY_ITEMS,
    },
    faqs: {
      title: "Long-Distance Moving",
      highlightedTitle: "Questions",
      items: [
        {
          id: "ld-advance",
          question: "How far in advance should I book a long-distance move from Boston?",
          answer:
            "Booking 4 to 6 weeks ahead is ideal—especially between May and September or around month-end lease turnovers—though we accommodate shorter timelines whenever schedule capacity allows.",
        },
        {
          id: "ld-packing",
          question: "Should I use professional packing for a long-distance move?",
          answer:
            "Professional packing with double-walled dish packs and commercial wrap significantly reduces risk on long highway routes, particularly for glassware, artwork, electronics, and mirrors.",
        },
      ],
    },
    relatedLinks: {
      services: LONG_HAUL_INTERNAL_LINKS,
    },
  },

  "apartment-movers": {
    slug: "apartment-movers",
    canonicalPath: "/moving-services/apartment-movers",
    serviceName: "Apartment Movers in Boston",
    defaultFormService: "Residential Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Apartment Movers" },
    ],
    seo: {
      title: "Apartment Movers Boston, MA | Walk-Ups, Condos & High-Rise Moves",
      description:
        "Experienced Boston apartment movers for 3rd-floor walk-ups, brownstones, high-rise elevator buildings, and student moves across Greater Boston. Call 781-ELA-2203.",
    },
    hero: {
      variant: "split",
      eyebrow: "Boston Apartment & Condo Moves",
      title: "Apartment Movers Built for",
      highlightedPill: "Boston Walk-Ups & High-Rises",
      description:
        "Tight spiral stairs in Beacon Hill, strict 2-hour freight elevator slots in Seaport high-rises, or busy September lease turnovers in Allston, Cambridge, and Somerville—our crews handle apartment moves every day.",
      imageSrc: "/images/photo_6077715127613462541_w.jpg",
      imageAlt: "ELA Moving apartment moving truck in Greater Boston",
    },
    details: {
      eyebrow: "Urban Apartment Logistics",
      introTitle: "Fast, Courteous Moves for",
      introHighlightedTitle: "Studios, Walk-Ups & Luxury Towers",
      introParagraphs: [
        "Apartment moving in Greater Boston is all about timing and building etiquette. Missing an elevator reservation or blocking a narrow alley can derail an entire afternoon.",
        "ELA Moving coordinates COI paperwork for managed buildings, protects shared hallways and elevator cabs, and maneuvers sectionals and bed frames cleanly around tight corners.",
      ],
      includedHeading: "Apartment Moving Highlights",
      includedItems: [
        "3rd, 4th & 5th-floor walk-up staircase experience",
        "High-rise freight elevator & loading dock scheduling",
        "Certificate of Insurance (COI) support for property managers",
        "Bed frame, desk & sectional disassembly/reassembly",
        "Studio, 1-bedroom, 2-bedroom & multi-roommate moves",
        "Short-term storage for lease-gap days",
      ],
      image: {
        src: "/images/photo_6077715127613462549_w.jpg",
        alt: "Uniformed ELA Moving apartment crew jersey",
      },
    },
    reviews: {
      items: CUSTOMER_REVIEWS,
    },
    faqs: {
      title: "Apartment Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "apt-coi",
          question: "My apartment building requires proof of insurance before reserving the elevator. Can you help?",
          answer:
            "Yes. Send us your property management COI requirements and move window so we can coordinate documentation ahead of moving day.",
        },
        {
          id: "apt-sept1",
          question: "Do you move apartments during Boston's August 31 / September 1 lease cycle?",
          answer:
            "Yes—late August and September 1 are peak Boston apartment turnover dates, so we recommend requesting your estimate early to lock in your preferred arrival window and any overnight lease-gap storage.",
        },
      ],
    },
    relatedLinks: {
      services: CORE_MOVING_INTERNAL_LINKS,
    },
  },

  "hourly-movers": {
    slug: "hourly-movers",
    canonicalPath: "/moving-services/hourly-movers",
    serviceName: "Hourly Movers",
    defaultFormService: "Residential Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Hourly Movers" },
    ],
    seo: {
      title: "Hourly Movers in Boston, MA | Flexible Crew & Truck Moving Help",
      description:
        "Book flexible hourly movers in Greater Boston for local apartment moves, loading/unloading rental trucks, portable containers, or in-home heavy lifting.",
    },
    hero: {
      variant: "inner",
      title: "Hourly Movers",
      highlightedPill: "in Greater Boston",
      description:
        "Straightforward, flexible moving crews for local apartment relocations, partial moves, container loading, and on-site heavy furniture rearranging.",
    },
    trust: { enabled: false },
    details: {
      eyebrow: "Flexible Moving Support",
      introTitle: "Right-Sized Crew Power",
      introHighlightedTitle: "For Your Move Scope",
      introParagraphs: [
        "Not every move requires a multi-day flat-rate contract. For studio and apartment relocations, single-item pickups, unloading an arriving rental truck, or staging rooms at home, hourly moving service gives you trained manpower and professional equipment tailored to your task list.",
        "Our coordinators help you match the right crew size (2, 3, or 4+ movers) to your stair flights, inventory volume, and walking distances so the job finishes efficiently.",
      ],
      includedHeading: "Great Fit For Hourly Service",
      includedItems: [
        "Local studio, 1-bedroom & 2-bedroom moves",
        "Loading or unloading rental trucks & storage pods",
        "Room-to-room furniture shifting during renovations",
        "Small office or studio equipment transfers",
        "Furniture assembly/disassembly & pad wrapping",
        "Short-hop neighborhood pickups & deliveries",
      ],
      placeholderNotice: {
        title: "Hourly Crew Rate Schedule & Minimums",
        description:
          "Exact hourly crew rates, travel-time calculation, and minimum hour requirements vary by crew size, truck requirement, and seasonal date (weekday vs. peak month-end).",
        pendingItems: [
          "Published 2-mover, 3-mover & 4-mover hourly rate table",
          "Minimum booking hours & travel-time policy",
          "Peak-date /月末 rate schedule",
        ],
      },
      image: {
        src: "/images/photo_6077715127613462541_w.jpg",
        alt: "ELA Moving truck and equipment ready for hourly moving in Boston",
      },
    },
    faqs: {
      title: "Hourly Moving",
      highlightedTitle: "Questions",
      items: [
        {
          id: "hourly-faster",
          question: "How can I keep an hourly move as efficient as possible?",
          answer:
            "Have boxes sealed and labeled by room before the crew arrives, reserve parking or freight elevators ahead of time, and clear pathways near doorways and stairs.",
        },
        {
          id: "hourly-labor-only",
          question: "Can I hire hourly movers just for loading or unloading without a truck?",
          answer:
            "Yes. Let us know in your estimate request whether you need a full crew with a moving truck or labor-only loading/unloading help.",
        },
      ],
    },
    relatedLinks: {
      services: [
        {
          label: "In-House Moving",
          href: "/moving-services/in-house-moving",
          description: "On-property heavy furniture shifting and room clearing.",
        },
        {
          label: "Apartment Movers",
          href: "/moving-services/apartment-movers",
          description: "Walk-up, brownstone, and elevator apartment moves.",
        },
        {
          label: "Last Minute Movers",
          href: "/moving-services/last-minute-movers",
          description: "Rapid-dispatch moving crews when plans change suddenly.",
        },
        {
          label: "Portable Storage in Boston",
          href: "/storage/portable-storage-containers-boston",
          description: "Container loading and unloading assistance.",
        },
      ],
    },
  },

  "last-minute-movers": {
    slug: "last-minute-movers",
    canonicalPath: "/moving-services/last-minute-movers",
    serviceName: "Last Minute Movers",
    defaultFormService: "Residential Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Last Minute Movers" },
    ],
    seo: {
      title: "Last Minute Movers Boston, MA | Urgent & Short-Notice Moving",
      description:
        "Need short-notice or last-minute movers in Greater Boston? Call ELA Moving at 781-ELA-2203 for rapid dispatch availability on urgent home, apartment, or office moves.",
    },
    hero: {
      variant: "inner",
      title: "Last Minute Movers",
      highlightedPill: "in Greater Boston",
      description:
        "Closing date moved up, another mover canceled, or facing an unexpected lease deadline? Reach our local Boston dispatch team at 781-ELA-2203 for fast scheduling support.",
    },
    trust: { enabled: true, showPartners: false },
    details: {
      eyebrow: "Short-Notice Relocation Dispatch",
      introTitle: "Calm, Professional Help",
      introHighlightedTitle: "When Time Is Tight",
      introParagraphs: [
        "Short-notice moves leave zero margin for disorganization. Even on compressed timelines, our crews never cut corners on blanket-wrapping, floor protection, or safe truck loading.",
        "We can also bundle emergency packing assistance or short-term storage if you need to vacate an apartment or office before your next address is ready.",
      ],
      includedHeading: "Short-Notice Situations We Handle",
      includedItems: [
        "Sudden real estate closing date changes",
        "Replacement crew when another mover cancels",
        "Urgent apartment lease-end & move-out deadlines",
        "Rapid packing + loading combinations",
        "Emergency short-term storage intake",
        "Quick-turnaround office or storefront clearance",
      ],
      placeholderNotice: {
        title: "Live Same-Day & Next-Day Dispatch Availability",
        description:
          "Short-notice crew and truck availability changes throughout the day from 7:00 AM to 8:00 PM based on active Greater Boston routes.",
        pendingItems: [
          "Call 781-ELA-2203 directly for immediate same-day or 24–48 hour slot checks",
          "Share origin ZIP, stair/elevator access, and must-be-out deadline",
        ],
      },
      image: {
        src: "/images/hero-boston-truck.jpg",
        alt: "ELA Moving Boston dispatch truck ready for short-notice move",
      },
    },
    faqs: {
      title: "Short-Notice Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "urgent-fastest",
          question: "What is the fastest way to book a last-minute move?",
          answer:
            "Call our dispatch line directly at 781-ELA-2203 between 7:00 AM and 8:00 PM so a coordinator can check real-time truck and crew openings while reviewing your inventory.",
        },
        {
          id: "urgent-not-packed",
          question: "What if I haven't finished packing yet?",
          answer:
            "Tell our coordinator right away—we can send extra crew members with commercial boxes, tape, and wrap to finish packing alongside loading.",
        },
      ],
    },
    relatedLinks: {
      services: CORE_MOVING_INTERNAL_LINKS,
    },
  },

  "cross-country-movers": {
    slug: "cross-country-movers",
    canonicalPath: "/moving-services/cross-country-movers",
    serviceName: "Cross Country Movers",
    defaultFormService: "Long-Distance Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Cross Country Movers" },
    ],
    seo: {
      title: "Cross Country Movers Boston, MA | Nationwide Relocation Services",
      description:
        "Planning a cross-country move from Greater Boston? ELA Moving offers licensed interstate preparation, full-service packing, and coordinated long-haul delivery.",
    },
    hero: {
      variant: "split",
      eyebrow: "Coast-to-Coast Relocation",
      title: "Cross Country Movers",
      highlightedPill: "Starting in Boston",
      description:
        "Relocating across the country requires meticulous packing, clear inventory documentation, and a licensed moving partner you trust from day one.",
      imageSrc: "/images/ELA Moving Truck on Suburban Street.png",
      imageAlt: "ELA Moving truck prepared for cross-country relocation from Greater Boston",
    },
    details: {
      eyebrow: "Nationwide Relocation Planning",
      introTitle: "Structured Preparation for",
      introHighlightedTitle: "Cross-Country Moves",
      introParagraphs: [
        "When your household or executive office is traveling thousands of miles from Massachusetts, careful preparation at origin determines how everything arrives at destination.",
        "Our Greater Boston team handles full-home export wrapping, itemized inventory tagging, specialty crating prep for fragile pieces, and interim storage if you are house-hunting in your destination city.",
      ],
      includedHeading: "Cross-Country Relocation Support",
      includedItems: [
        "Detailed pre-move inventory consultation",
        "Full-service packing with heavy-duty cartons & custom tape",
        "Multi-pad wrapping for furniture, mirrors & artwork",
        "Itemized room & carton labeling",
        "Climate-controlled Boston storage prior to departure",
        "Licensed interstate authority (USDOT #3948120 • MC #1482910)",
      ],
      image: {
        src: "/images/photo_6077715127613462548_w.jpg",
        alt: "Heavy-duty packing materials used for cross-country moves from Boston",
      },
    },
    process: {
      eyebrow: "Long-Haul Coordination",
      title: "Three Stages of a",
      highlightedTitle: "Cross-Country Move",
      description: "Organized planning from your Boston doorstep to your new state.",
      steps: COMMITMENT_STEPS,
    },
    faqs: {
      title: "Cross-Country Moving",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "cc-storage",
          question: "Can you pack and store our belongings in Boston while we finalize housing out of state?",
          answer:
            "Yes. Many cross-country clients have us pack and move their household into secure climate-controlled storage first, then schedule interstate transit once their destination lease or purchase closes.",
        },
        {
          id: "cc-quote",
          question: "What details are needed for an accurate cross-country estimate?",
          answer:
            "Provide your origin city in Greater Boston, destination city/ZIP, target timeframe, home size, and any specialty items (such as pianos or large artwork) so our coordinators can build a tailored quote.",
        },
      ],
    },
    relatedLinks: {
      services: LONG_HAUL_INTERNAL_LINKS,
    },
  },
};
