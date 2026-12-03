export interface NavigationItem {
  id: string;
  label: string;
  href?: string;
  children?: readonly NavigationItem[];
}

/**
 * Single source of truth for the ELA Moving Boston navigation hierarchy.
 * Labels, order, and nesting match the exact navigation specification.
 */
export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
  },
  {
    id: "moving-services",
    label: "Moving Services",
    children: [
      {
        id: "local-movers",
        label: "Local Movers",
        href: "/moving-services/local-movers",
      },
      {
        id: "residential-movers",
        label: "Residential Movers",
        href: "/moving-services/residential-movers",
      },
      {
        id: "office-movers-boston",
        label: "Office Movers Boston",
        href: "/moving-services/office-movers-boston",
      },
      {
        id: "commercial-movers",
        label: "Commercial Movers",
        href: "/moving-services/commercial-movers",
      },
      {
        id: "in-house-moving",
        label: "IN HOUSE MOVING",
        href: "/moving-services/in-house-moving",
      },
      {
        id: "interstate-movers",
        label: "Interstate Movers",
        href: "/moving-services/interstate-movers",
      },
      {
        id: "long-distance-movers",
        label: "Long Distance Movers",
        href: "/moving-services/long-distance-movers",
      },
      {
        id: "apartment-movers",
        label: "Apartment Movers",
        href: "/moving-services/apartment-movers",
      },
      {
        id: "hourly-movers",
        label: "Hourly Movers",
        href: "/moving-services/hourly-movers",
      },
      {
        id: "last-minute-movers",
        label: "Last Minute Movers",
        href: "/moving-services/last-minute-movers",
      },
      {
        id: "cross-country-movers",
        label: "Cross Country Movers",
        href: "/moving-services/cross-country-movers",
      },
      {
        id: "other-services",
        label: "Other Services",
        children: [
          {
            id: "furniture-staging-movers",
            label: "Furniture Staging Movers",
            href: "/moving-services/other-services/furniture-staging-movers",
          },
          {
            id: "home-staging-storage",
            label: "Home Staging Storage",
            href: "/moving-services/other-services/home-staging-storage",
          },
          {
            id: "interior-design-movers",
            label: "Interior Design Movers",
            href: "/moving-services/other-services/interior-design-movers",
          },
          {
            id: "real-estate-staging-help",
            label: "Real Estate Staging Help",
            href: "/moving-services/other-services/real-estate-staging-help",
          },
          {
            id: "receiving-and-warehousing",
            label: "Receiving and Warehousing",
            href: "/moving-services/other-services/receiving-and-warehousing",
          },
        ],
      },
    ],
  },
  {
    id: "storage",
    label: "Storage",
    children: [
      {
        id: "portable-storage-containers-boston",
        label: "Portable Storage Containers in Boston",
        href: "/storage/portable-storage-containers-boston",
      },
      {
        id: "portable-storage-containers-new-hampshire",
        label: "Portable Storage Containers in New Hampshire",
        href: "/storage/portable-storage-containers-new-hampshire",
      },
    ],
  },
  {
    id: "packing",
    label: "Packing",
    href: "/packing",
  },
  {
    id: "service-locations",
    label: "Service Locations",
    children: [
      {
        id: "location-boston",
        label: "Boston",
        href: "/locations/boston",
      },
      {
        id: "location-new-hampshire",
        label: "New Hampshire",
        href: "/locations/new-hampshire",
      },
    ],
  },
  {
    id: "about-us",
    label: "About Us",
    children: [
      {
        id: "why-choose-us",
        label: "WHY CHOOSE US",
        href: "/about/why-choose-us",
      },
      {
        id: "photo-gallery",
        label: "Photo Gallery",
        href: "/about/photo-gallery",
      },
      {
        id: "client-reviews",
        label: "Client Reviews",
        href: "/about/client-reviews",
      },
      {
        id: "truck-fleet",
        label: "Truck Fleet",
        href: "/about/truck-fleet",
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    children: [
      {
        id: "moving-day-checklist",
        label: "Moving Day Checklist",
        href: "/resources/moving-day-checklist",
      },
      {
        id: "faq",
        label: "FAQ",
        href: "/resources/faq",
      },
      {
        id: "blog",
        label: "Blog",
        href: "/blog",
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    children: [
      {
        id: "boston-office",
        label: "Boston Office",
        href: "/contact/boston-office",
      },
      {
        id: "new-hampshire-office",
        label: "New Hampshire Office",
        href: "/contact/new-hampshire-office",
      },
      {
        id: "get-a-free-estimate",
        label: "Get a Free Estimate",
        href: "/contact/get-a-free-estimate",
      },
      {
        id: "insurance",
        label: "INSURANCE",
        href: "/contact/insurance",
      },
    ],
  },
] as const;

/**
 * Recursively checks if a navigation item or any of its nested children
 * matches the current pathname.
 */
export function isNavigationItemActive(
  item: NavigationItem,
  pathname: string
): boolean {
  if (item.href) {
    if (item.href === "/") {
      return pathname === "/";
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }

  if (item.children) {
    return item.children.some((child) =>
      isNavigationItemActive(child, pathname)
    );
  }

  return false;
}

/**
 * Extracts all unique destination route paths defined in NAVIGATION_ITEMS.
 */
export function getAllNavigationPaths(
  items: readonly NavigationItem[] = NAVIGATION_ITEMS
): string[] {
  const paths: string[] = [];

  const walk = (nodes: readonly NavigationItem[]) => {
    for (const node of nodes) {
      if (node.href) {
        paths.push(node.href);
      }
      if (node.children) {
        walk(node.children);
      }
    }
  };

  walk(items);
  return Array.from(new Set(paths));
}
