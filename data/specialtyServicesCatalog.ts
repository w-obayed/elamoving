import {
  COMMITMENT_STEPS,
  CUSTOMER_REVIEWS,
   type InternalLinkCardItem,
} from "./siteData";
import type { ServicePageConfig } from "./servicesData";

const STAGING_DESIGN_LINKS: InternalLinkCardItem[] = [
  {
    label: "Furniture Staging Movers",
    href: "/moving-services/other-services/furniture-staging-movers",
    description: "Listing installation, room placement, and post-sale de-staging.",
  },
  {
    label: "Home Staging Storage",
    href: "/moving-services/other-services/home-staging-storage",
    description: "Short-term storage for homeowner excess furniture during showings.",
  },
  {
    label: "Interior Design Movers",
    href: "/moving-services/other-services/interior-design-movers",
    description: "White-glove delivery and room installation for Boston designers.",
  },
  {
    label: "Receiving and Warehousing",
    href: "/moving-services/other-services/receiving-and-warehousing",
    description: "Freight receiving, inspection, storage, and install-day delivery.",
  },
];

export const SPECIALTY_SERVICES_CATALOG: Record<string, ServicePageConfig> = {
  "furniture-staging-movers": {
    slug: "furniture-staging-movers",
    canonicalPath: "/moving-services/other-services/furniture-staging-movers",
    serviceName: "Furniture Staging Movers",
    defaultFormService: "Residential Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Other Services", href: "/#services" },
      { label: "Furniture Staging Movers" },
    ],
    seo: {
      title: "Furniture Staging Movers Boston, MA | Home Stager Delivery & Setup",
      description:
        "Reliable furniture staging movers in Greater Boston for professional home stagers, real estate agents, and model units. Careful installation & de-staging.",
    },
    hero: {
      variant: "split",
      eyebrow: "Staging & Real Estate Logistics",
      title: "Furniture Staging Movers",
      highlightedPill: "For Show-Ready Listings",
      description:
        "Listing photography deadlines don't wait. Our uniformed Greater Boston crews transport, unbox, assemble, and place staging furniture, rugs, and artwork cleanly without marking freshly painted walls or refinished floors.",
      imageSrc: "/images/photo_6077715127613462540_w.jpg",
      imageAlt: "ELA Moving truck supporting Greater Boston furniture staging installations",
    },
    trust: { enabled: true, showPartners: true },
    details: {
      eyebrow: "Preferred by Real Estate Pros",
      introTitle: "White-Glove Installation",
      introHighlightedTitle: "& Post-Sale De-Staging",
      introParagraphs: [
        "Staged properties feature newly refinished hardwood floors, fresh paint, and delicate accent pieces that must stay spotless through open houses and return to inventory undamaged.",
        "ELA Moving works alongside Greater Boston staging firms, realtors, and developers to deliver, place, adjust, and later strike staging vignettes on tight listing schedules.",
      ],
      includedHeading: "Staging Logistics Included",
      includedItems: [
        "Clean protective runners over newly finished floors",
        "Precise placement of sofas, beds, rugs & dining sets",
        "Careful transport of mirrors, lamps & framed artwork",
        "Debris & packing wrap removal after installation",
        "Scheduled post-offer de-staging & return transport",
        "Multi-unit model condo & new-construction staging",
      ],
      image: {
        src: "/images/photo_6077715127613462543_w.jpg",
        alt: "ELA Moving fleet serving Greater Boston real estate staging professionals",
      },
    },
    faqs: {
      title: "Furniture Staging",
      highlightedTitle: "Questions",
      items: [
        {
          id: "stage-both",
          question: "Can you remove a seller's excess furniture and install staging pieces on the same day?",
          answer:
            "Yes. We regularly pick up homeowner items for short-term storage first and then bring in staging inventory so the property is photography-ready in one coordinated sequence.",
        },
      ],
    },
    relatedLinks: {
      servicesHeading: "Staging & Designer Services",
      services: STAGING_DESIGN_LINKS,
    },
  },

  "home-staging-storage": {
    slug: "home-staging-storage",
    canonicalPath: "/moving-services/other-services/home-staging-storage",
    serviceName: "Home Staging Storage",
    defaultFormService: "Storage Services",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Other Services", href: "/#services" },
      { label: "Home Staging Storage" },
    ],
    seo: {
      title: "Home Staging Storage Boston, MA | Pre-Listing Declutter & Vault Storage",
      description:
        "Decluttering before listing your Greater Boston home? ELA Moving picks up, wraps, and stores excess furniture in climate-controlled storage until closing.",
    },
    hero: {
      variant: "inner",
      title: "Home Staging Storage",
      highlightedPill: "For Sellers & Stagers",
      description:
        "Make rooms look larger and brighter for open houses. We wrap, pick up, and store extra furniture, seasonal bins, and personal items in clean, climate-controlled storage—then deliver everything directly to your next home.",
    },
    trust: { enabled: true, showPartners: true },
    details: {
      eyebrow: "Pre-Market Decluttering & Storage",
      introTitle: "Pickup Now, Store Safely,",
      introHighlightedTitle: "Deliver on Closing Day",
      introParagraphs: [
        "Real estate agents know that editing out oversized sectionals, extra bookshelves, and crowded closets helps buyers appreciate architectural details and square footage.",
        "Instead of renting a self-storage unit and hauling heavy pieces yourself, ELA Moving handles pickup, padded wrapping, climate-regulated storage, and combined delivery with the rest of your household when your sale closes.",
      ],
      includedHeading: "How Sellers & Stagers Use Our Storage",
      includedItems: [
        "Room-by-room pickup of excess furniture & boxes",
        "Quilted blanket & shrink-wrap protection prior to storage",
        "24/7 monitored, temperature-regulated storage vaults",
        "Staging inventory storage for professional stagers",
        "Seamless integration with your final closing-day move",
        "Flexible short-term or extended monthly durations",
      ],
      image: {
        src: "/images/photo_6077715127613462547_w.jpg",
        alt: "ELA Moving protective sealing supplies for climate-controlled home staging storage",
      },
    },
    faqs: {
      title: "Home Staging Storage",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "hss-combine",
          question: "Can my stored declutter items be delivered together with the rest of my house when we move?",
          answer:
            "Yes. When your home sells, we coordinate your stored items alongside your main move-out load so everything arrives together at your new residence.",
        },
      ],
    },
    relatedLinks: {
      servicesHeading: "Related Staging & Storage Solutions",
      services: STAGING_DESIGN_LINKS,
    },
  },

  "interior-design-movers": {
    slug: "interior-design-movers",
    canonicalPath: "/moving-services/other-services/interior-design-movers",
    serviceName: "Interior Design Movers",
    defaultFormService: "Piano & Organ Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Other Services", href: "/#services" },
      { label: "Interior Design Movers" },
    ],
    seo: {
      title: "Interior Design Movers Boston, MA | White-Glove Designer Delivery",
      description:
        "White-glove interior design movers in Greater Boston for custom furniture, showroom pickups, receiving, warehousing, and multi-room client install days.",
    },
    hero: {
      variant: "split",
      eyebrow: "White-Glove Designer Support",
      title: "Interior Design Movers",
      highlightedPill: "Precision Install Days",
      description:
        "From Boston Design Center showroom pickups to full-home client reveal installations in Back Bay, Brookline, Newton, and Wellesley, our crews handle custom furnishings, stone tables, and fine art with white-glove care.",
      imageSrc: "/images/photo_6077715127613462540_w.jpg",
      imageAlt: "ELA Moving specialty fleet for Greater Boston interior design installations",
    },
    details: {
      eyebrow: "Built for Design Firms",
      introTitle: "Careful Handling for",
      introHighlightedTitle: "Custom & High-Value Pieces",
      introParagraphs: [
        "Interior design installations involve custom upholstery, marble or glass dining tables, oversized mirrors, chandeliers, and casegoods with long vendor lead times.",
        "Our experienced crews work directly from your floor plan on install day—uncrating, assembling, positioning rugs under heavy furniture, and clearing all cardboard and crating materials before client walkthrough.",
      ],
      includedHeading: "Designer Installation Services",
      includedItems: [
        "Showroom, vendor & gallery pickups across Metro Boston",
        "Consolidation with receiving & warehousing prior to install",
        "Floor-plan placement, rug positioning & furniture assembly",
        "Protective floor runners & door-jamb guards at client homes",
        "Careful handling for stone, glass, antiques & fine art",
        "Full packing-material & crate debris haul-away",
      ],
      image: {
        src: "/images/photo_6077715127613462548_w.jpg",
        alt: "ELA Moving protective supplies for white-glove interior design moving",
      },
    },
    faqs: {
      title: "Designer Moving",
      highlightedTitle: "Questions",
      items: [
        {
          id: "id-warehouse",
          question: "Can vendors ship items ahead of time so everything is delivered on a single install day?",
          answer:
            "Yes. Pair our Interior Design Moving crew with our Receiving and Warehousing service to inspect incoming shipments, hold items safely, and deliver the complete room package on your scheduled installation date.",
        },
      ],
    },
    relatedLinks: {
      servicesHeading: "Designer & Trade Logistics",
      services: STAGING_DESIGN_LINKS,
    },
  },

  "real-estate-staging-help": {
    slug: "real-estate-staging-help",
    canonicalPath: "/moving-services/other-services/real-estate-staging-help",
    serviceName: "Real Estate Staging Help",
    defaultFormService: "Residential Moving",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Other Services", href: "/#services" },
      { label: "Real Estate Staging Help" },
    ],
    seo: {
      title: "Real Estate Staging Help Boston, MA | Listing Prep Moving Support",
      description:
        "Partner with ELA Moving for real estate staging help across Greater Boston: pre-listing decluttering, furniture rearranging, storage, and client closing moves.",
    },
    hero: {
      variant: "inner",
      title: "Real Estate Staging Help",
      highlightedPill: "For Agents & Homeowners",
      description:
        "Get Greater Boston listings market-ready faster. As a preferred mover for real estate professionals, we help agents and sellers rearrange rooms, remove clutter to storage, and transition smoothly through closing.",
    },
    trust: { enabled: true, showPartners: true },
    details: {
      eyebrow: "Agent & Seller Support",
      introTitle: "Turnkey Listing Prep",
      introHighlightedTitle: "From Photos to Closing",
      introParagraphs: [
        "Preparing a lived-in home for listing photos often stalls over heavy lifting—swapping dining rooms, moving exercise equipment out of sight, or clearing basements and garages for inspections.",
        "ELA Moving gives Greater Boston realtors and sellers a single responsive partner for pre-listing room edits, off-site declutter storage, and full closing-week relocation.",
      ],
      includedHeading: "How We Help Real Estate Listings",
      includedItems: [
        "Room-to-room furniture editing & layout optimization",
        "Pickup & storage of excess furniture, boxes & gym gear",
        "Delivery & placement of agent or stager accent pieces",
        "Pre-inspection basement, attic & garage organization moves",
        "Priority scheduling for upcoming buyer & seller closings",
        "COI compliance for Boston luxury condo associations",
      ],
      image: {
        src: "/images/hero-boston-truck.jpg",
        alt: "ELA Moving truck assisting with real estate listing preparation in Boston",
      },
    },
    reviews: {
      items: CUSTOMER_REVIEWS,
    },
    relatedLinks: {
      servicesHeading: "Real Estate & Staging Services",
      services: STAGING_DESIGN_LINKS,
    },
  },

  "receiving-and-warehousing": {
    slug: "receiving-and-warehousing",
    canonicalPath: "/moving-services/other-services/receiving-and-warehousing",
    serviceName: "Receiving and Warehousing",
    defaultFormService: "Storage Services",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Moving Services", href: "/#services" },
      { label: "Other Services", href: "/#services" },
      { label: "Receiving and Warehousing" },
    ],
    seo: {
      title: "Receiving and Warehousing Boston, MA | Designer & Commercial Storage",
      description:
        "Commercial and designer receiving, inspection, climate-controlled warehousing, and final-mile delivery in Greater Boston by ELA Moving. Call 781-ELA-2203.",
    },
    hero: {
      variant: "inner",
      title: "Receiving and Warehousing",
      highlightedPill: "in Greater Boston",
      description:
        "Streamline multi-vendor furniture deliveries, commercial FF&E rollouts, and renovation timelines with coordinated freight receiving, secure warehousing, and white-glove final-mile installation.",
    },
    trust: { enabled: true, showPartners: false },
    details: {
      eyebrow: "Commercial & Trade Logistics",
      introTitle: "Receive, Inspect, Store",
      introHighlightedTitle: "& Deliver on Schedule",
      introParagraphs: [
        "Construction sites, residential renovations, and busy offices rarely have loading docks or clean storage space to accept dozens of staggered freight deliveries.",
        "ELA Moving coordinates shipment receiving, visual condition checks, secure climate-regulated vault storage, and consolidated final delivery once your property is ready for installation.",
      ],
      includedHeading: "Receiving & Warehousing Workflow",
      includedItems: [
        "Scheduled freight & carrier shipment coordination",
        "Uncrating & visual condition inspection upon arrival",
        "Organized, inventoried climate-controlled storage",
        "Consolidation of multi-vendor designer or office orders",
        "Scheduled white-glove delivery & room placement",
        "Packing material & wooden crate disposal",
      ],
      placeholderNotice: {
        title: "Receiving Dock Address, Delivery Hours & Tariff Schedule",
        description:
          "Shipping labels and carrier bills of lading must be pre-authorized with our warehouse coordinator prior to vendor dispatch.",
        pendingItems: [
          "Authorized receiving dock shipping address & appointment instructions",
          "Per-piece / per-vault receiving & monthly warehousing rate schedule",
          "Carrier dock-height & pallet dimensions guide",
        ],
      },
      image: {
        src: "/images/service-commercial.jpg",
        alt: "Organized commercial inventory staged for warehousing and delivery",
      },
    },
    relatedLinks: {
      servicesHeading: "Complementary Trade & Commercial Services",
      services: STAGING_DESIGN_LINKS,
    },
  },

  "portable-storage-containers-boston": {
    slug: "portable-storage-containers-boston",
    canonicalPath: "/storage/portable-storage-containers-boston",
    serviceName: "Portable Storage Containers in Boston",
    defaultFormService: "Storage Services",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Storage", href: "/#services" },
      { label: "Portable Storage Containers in Boston" },
    ],
    seo: {
      title: "Portable Storage Containers in Boston, MA | Container Storage & Loading",
      description:
        "Flexible portable storage container solutions and professional container loading/moving support in Boston, MA. Ideal for renovations, staging, and moves.",
    },
    hero: {
      variant: "split",
      eyebrow: "Boston Storage Solutions",
      title: "Portable Storage Containers",
      highlightedPill: "in Boston, MA",
      description:
        "Convenient ground-level storage and professional crew loading support for Boston home renovations, real estate staging, and flexible between-move timelines.",
      imageSrc: "/images/photo_6077715127613462547_w.jpg",
      imageAlt: "ELA Moving commercial-grade storage protection supplies in Boston, MA",
    },
    details: {
      eyebrow: "Flexible Boston Storage",
      introTitle: "Convenient Container Storage",
      introHighlightedTitle: "& Expert Boston Crew Loading",
      introParagraphs: [
        "Portable storage containers offer flexible loading timelines during kitchen/floor renovations, downsizing projects, and staggered real estate closings—while dense Boston streets require careful planning around driveway clearance or City of Boston street occupancy permits.",
        "ELA Moving helps Greater Boston homeowners and businesses coordinate container storage alongside professional pad-wrapping and high-density tier loading so items don't shift in transit—or provides full-service pickup into our monitored climate-controlled vaults when street placement isn't permitted.",
      ],
      includedHeading: "Boston Container & Storage Support",
      includedItems: [
        "High-density container loading & weight balancing by pros",
        "Furniture pad wrapping & tie-down strapping inside containers",
        "Guidance on Boston street vs. driveway placement logistics",
        "Alternative full-service climate-controlled vault storage",
        "Unloading & room placement at your final destination",
        "Short-term renovation & long-term storage flexibility",
      ],
      placeholderNotice: {
        title: "Container Dimensions, Permit Windows & Monthly Rates",
        description:
          "Exact portable container exterior/interior dimensions, delivery clearance requirements, and monthly rental rates depend on your Boston neighborhood access and storage duration.",
        pendingItems: [
          "Available container sizes (ft) & weight capacities",
          "Monthly container rental & delivery/pickup fee schedule",
          "Neighborhood street-permit vs. vault-storage comparison",
        ],
      },
      image: {
        src: "/images/photo_6077715127613462541_w.jpg",
        alt: "ELA Moving truck supporting storage and container loading in Boston",
      },
    },
    process: {
      eyebrow: "Simple Storage Workflow",
      title: "Three Steps to",
      highlightedTitle: "Secure Storage",
      description: "Flexible storage built around your Boston property access and schedule.",
      steps: COMMITMENT_STEPS,
    },
    faqs: {
      title: "Boston Portable Storage",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "psc-boston-street",
          question: "What if my Boston neighborhood doesn't allow a storage container to sit on the street overnight?",
          answer:
            "Many narrow historic streets in Back Bay, Beacon Hill, North End, and South End restrict multi-day container placement. In those locations, our crew loads directly onto our moving truck and stores your belongings in our secure, climate-controlled Greater Boston vaults instead.",
        },
        {
          id: "psc-boston-pack",
          question: "Can ELA Moving load and strap my portable storage container?",
          answer:
            "Yes. Proper tier stacking, blanket padding, and ratchet strapping prevent shifting during container lift and transport.",
        },
      ],
    },
    relatedLinks: {
      services: [
        {
          label: "Portable Storage in New Hampshire",
          href: "/storage/portable-storage-containers-new-hampshire",
          description: "Portable container and moving storage options in New Hampshire.",
        },
        {
          label: "Home Staging Storage",
          href: "/moving-services/other-services/home-staging-storage",
          description: "Climate-controlled vault storage for pre-listing decluttering.",
        },
        {
          label: "Packing Services",
          href: "/packing",
          description: "Commercial-grade boxes, wrapping, and full-service packing.",
        },
        {
          label: "Boston Moving Services",
          href: "/locations/boston",
          description: "Explore full-service residential and commercial moving in Boston.",
        },
      ],
    },
  },

  "portable-storage-containers-new-hampshire": {
    slug: "portable-storage-containers-new-hampshire",
    canonicalPath: "/storage/portable-storage-containers-new-hampshire",
    serviceName: "Portable Storage Containers in New Hampshire",
    defaultFormService: "Storage Services",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Storage", href: "/#services" },
      { label: "Portable Storage Containers in New Hampshire" },
    ],
    seo: {
      title: "Portable Storage Containers in New Hampshire | Storage & Moving Support",
      description:
        "Portable storage container coordination, professional loading, and interstate moving storage solutions serving New Hampshire and the Boston–NH corridor.",
    },
    hero: {
      variant: "split",
      eyebrow: "New Hampshire Storage Solutions",
      title: "Portable Storage Containers",
      highlightedPill: "in New Hampshire",
      description:
        "Flexible driveway container storage, seasonal renovation storage, and professional loading/relocation support across Southern New Hampshire and the Massachusetts–NH corridor.",
      imageSrc: "/images/ELA Moving Truck on Suburban Street.png",
      imageAlt: "ELA Moving truck serving suburban New Hampshire storage and moving clients",
    },
    details: {
      eyebrow: "New Hampshire & Interstate Storage",
      introTitle: "Flexible Storage for",
      introHighlightedTitle: "New Hampshire Homes & Moves",
      introParagraphs: [
        "Whether you are remodeling a New Hampshire home, staging a property for sale, or bridging closing dates on a Massachusetts-to-New Hampshire move, portable containers and climate-controlled storage keep belongings organized and accessible.",
        "Our trained crews provide professional packing, padded loading, and licensed interstate relocation support (`USDOT #3948120 • MC #1482910`) so furniture stays protected through New England's changing seasons.",
      ],
      includedHeading: "New Hampshire Storage Capabilities",
      includedItems: [
        "Driveway-friendly ground-level loading & unloading help",
        "Cold-weather & moisture-conscious furniture wrapping",
        "Massachusetts ↔ New Hampshire transition storage",
        "Home renovation & seasonal decluttering support",
        "Climate-controlled vault alternative for temperature-sensitive items",
        "Coordinated final-mile placement when your home is ready",
      ],
      placeholderNotice: {
        title: "New Hampshire ZIP Coverage, Container Sizes & Rates",
        description:
          "Portable container drop-off zones, available container dimensions, and delivery pricing vary by New Hampshire town and storage duration.",
        pendingItems: [
          "Confirmed New Hampshire town & ZIP delivery map",
          "Container dimensions, weight limits & monthly rental rates",
          "Winter snow/driveway clearance guidelines",
        ],
      },
      image: {
        src: "/images/photo_6077715127613462547_w.jpg",
        alt: "Protective storage wrapping materials for New Hampshire relocations",
      },
    },
    faqs: {
      title: "New Hampshire Storage",
      highlightedTitle: "Questions",
      items: [
        {
          id: "psc-nh-winter",
          question: "Should pianos, antiques, or electronics go into a portable container during a New Hampshire winter?",
          answer:
            "For items sensitive to freezing temperatures or humidity changes—such as pianos, fine wood furniture, leather, and artwork—we recommend climate-controlled storage vaults rather than unheated outdoor containers.",
        },
        {
          id: "psc-nh-quote",
          question: "How do I check availability for my New Hampshire town?",
          answer:
            "Submit your New Hampshire ZIP code and target dates through our estimate form below or call 781-ELA-2203 to confirm container and crew options.",
        },
      ],
    },
    relatedLinks: {
      services: [
        {
          label: "New Hampshire Movers",
          href: "/locations/new-hampshire",
          description: "Residential, commercial, and interstate moving in New Hampshire.",
        },
        {
          label: "Portable Storage in Boston",
          href: "/storage/portable-storage-containers-boston",
          description: "Portable container and climate-controlled storage in Boston, MA.",
        },
        {
          label: "Interstate Movers",
          href: "/moving-services/interstate-movers",
          description: "Licensed MA ↔ NH and New England state-to-state moving.",
        },
        {
          label: "Packing Services",
          href: "/packing",
          description: "Professional packing and commercial-grade moving supplies.",
        },
      ],
    },
  },

  packing: {
    slug: "packing",
    canonicalPath: "/packing",
    serviceName: "Packing Services",
    defaultFormService: "Packing Services",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packing" },
    ],
    seo: {
      title: "Professional Packing Services Boston, MA | Full & Fragile Packing",
      description:
        "Save days of work with ELA Moving's professional packing and unpacking services in Greater Boston. Commercial-grade boxes, dish packs, shrink wrap & custom tape.",
    },
    hero: {
      variant: "split",
      eyebrow: "Full & Partial Packing",
      title: "Professional Packing",
      highlightedPill: "Built to Protect Everything",
      description:
        "Packing is the most time-consuming part of any move. Let our trained Greater Boston packers wrap china, glassware, artwork, closets, and entire households using heavy-duty boxes and proven cushioning.",
      highlights: [
        {
          title: "Full-Home or Kitchen/Fragile-Only",
          description: "Choose complete household packing or target only your most delicate rooms.",
        },
        {
          title: "Commercial-Grade Packing Supplies",
          description: "Double-walled dish barrels, wardrobe cartons, bubble wrap, and custom tape.",
        },
        {
          title: "Unpacking & Box Debris Removal",
          description: "Settle in faster with optional unpacking and flattened carton removal.",
        },
      ],
      imageSrc: "/images/photo_6077715127613462548_w.jpg",
      imageAlt: "ELA Moving branded heavy-duty packing tape and professional packing supplies",
    },
    details: {
      eyebrow: "Careful Room-by-Room Packing",
      introTitle: "Expert Packing That Prevents",
      introHighlightedTitle: "Moving-Day Damage",
      introParagraphs: [
        "Most transit damage happens inside under-filled or thin retail boxes. Our packing specialists build crush-resistant tiers using double-walled dish packs, clean packing paper, mirror cartons, and wardrobe boxes.",
        "Every box is clearly labeled by destination room and contents so unloading and unpacking at your new home or office is effortless.",
      ],
      includedHeading: "What Our Packers Handle",
      includedItems: [
        "Kitchen china, stemware, cookware & pantry items",
        "Framed artwork, mirrors, lamps & decorative glass",
        "Wardrobe cartons for wrinkle-free closet clothing",
        "Books, home offices, electronics & media setups",
        "Commercial office files, supply rooms & desk contents",
        "Optional destination unpacking & carton haul-away",
      ],
      image: {
        src: "/images/photo_6077715127613462547_w.jpg",
        alt: "ELA Moving commercial sealing tape for secure household and storage packing",
      },
      optionsEyebrow: "Flexible Packing Tiers",
      optionsTitle: "Choose Your Level of",
      optionsHighlightedTitle: "Packing Help",
      options: [
        {
          title: "Full-Service Household Packing",
          description: "We pack every cabinet, closet, drawer, and room—typically scheduled the day before or morning of your move.",
          href: "#contact-section",
          ctaLabel: "Quote Full Packing",
        },
        {
          title: "Fragile & Kitchen-Only Packing",
          description: "You pack clothes and linens while our specialists protect dishes, glassware, mirrors, artwork, andlamps.",
          href: "#contact-section",
          ctaLabel: "Quote Fragile Packing",
        },
        {
          title: "Commercial & Office Packing",
          description: "Department-coded packing for files, breakrooms, IT peripherals, and supply closets.",
          href: "/moving-services/office-movers-boston",
          ctaLabel: "View Office Moving",
        },
      ],
    },
    reviews: {
      eyebrow: "Verified Packing Reviews",
      title: "Why Clients Love",
      highlightedTitle: "Our Packing Crew",
      items: [CUSTOMER_REVIEWS[2], CUSTOMER_REVIEWS[0], CUSTOMER_REVIEWS[1]],
    },
    faqs: {
      title: "Packing Service",
      highlightedTitle: "FAQs",
      items: [
        {
          id: "pack-when",
          question: "Do packers come the day before moving day or on moving day?",
          answer:
            "For 3+ bedroom homes or full-household packing, we typically schedule packing the day before loading so moving day stays relaxed. For studio/1-bedroom or fragile-only packing, it can often be completed the same morning.",
        },
        {
          id: "pack-supplies",
          question: "Do you bring all boxes, paper, wrap, and tape?",
          answer:
            "Yes. Our crew arrives stocked with dish barrels, book/medium/large cartons, wardrobe boxes, mirror cartons, clean paper, stretch wrap, and heavy-duty ELA Moving tape.",
        },
      ],
    },
    relatedLinks: {
      services: [
        {
          label: "Residential Movers",
          href: "/moving-services/residential-movers",
          description: "Pair full or partial packing with household moving.",
        },
        {
          label: "Long Distance Movers",
          href: "/moving-services/long-distance-movers",
          description: "Export-grade packing for out-of-state relocations.",
        },
        {
          label: "Moving Day Checklist",
          href: "/resources/moving-day-checklist",
          description: "Week-by-week preparation guide before packers arrive.",
        },
        {
          label: "Portable Storage in Boston",
          href: "/storage/portable-storage-containers-boston",
          description: "Pack and store items cleanly during home renovations.",
        },
      ],
    },
  },
};
