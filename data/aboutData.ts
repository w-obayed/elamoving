import type { Metadata } from "next";
import {
  COMPANY_INFO,
  buildBreadcrumbJsonLd,
  buildOrganizationEntityRef,
  buildPageMetadata,
} from "./siteData";

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "Fleet" | "Commercial" | "Packing & Supplies" | "Crew";
}

export const PHOTO_GALLERY_ITEMS: GalleryPhotoItem[] = [
  {
    id: "suburban-truck",
    src: "/images/ELA Moving Truck on Suburban Street.png",
    alt: "ELA Moving Boston branded box truck parked on a sunny Greater Boston residential street",
    caption: "ELA Moving box truck staged for a Greater Boston residential household relocation.",
    category: "Fleet",
  },
  {
    id: "hero-boston-truck",
    src: "/images/hero-boston-truck.jpg",
    alt: "ELA Moving commercial box truck ready for local and interstate dispatch",
    caption: "Clean, lettered ELA Moving commercial box truck serving Metro Boston neighborhoods.",
    category: "Fleet",
  },
  {
    id: "fleet-residential",
    src: "/images/photo_6077715127613462541_w.jpg",
    alt: "ELA Moving residential moving truck positioned for curbside loading",
    caption: "Curbside residential truck setup for safe furniture loading in Boston, MA.",
    category: "Fleet",
  },
  {
    id: "fleet-angle",
    src: "/images/photo_6077715127613462543_w.jpg",
    alt: "ELA Moving Greater Boston moving fleet vehicle",
    caption: "Equipped box truck carrying quilted furniture blankets, dollies, and floor runners.",
    category: "Fleet",
  },
  {
    id: "fleet-specialty",
    src: "/images/photo_6077715127613462540_w.jpg",
    alt: "ELA Moving specialty moving truck equipped for pianos and delicate furnishings",
    caption: "Specialty transport vehicle prepared for pianos, antiques, and designer installations.",
    category: "Fleet",
  },
  {
    id: "commercial-office",
    src: "/images/service-commercial.jpg",
    alt: "Packed and labeled commercial office moving boxes in a Boston workspace",
    caption: "Organized, department-labeled commercial office cartons staged for low-downtime relocation.",
    category: "Commercial",
  },
  {
    id: "packing-tape-roll",
    src: "/images/photo_6077715127613462548_w.jpg",
    alt: "ELA Moving custom-branded heavy-duty packing tape roll",
    caption: "Commercial-grade ELA Moving adhesive tape used for full-service packing and dish barrels.",
    category: "Packing & Supplies",
  },
  {
    id: "storage-sealing-supplies",
    src: "/images/photo_6077715127613462547_w.jpg",
    alt: "ELA Moving protective sealing tape and storage preparation supplies",
    caption: "Heavy-duty sealing materials protecting cartons prior to climate-controlled storage.",
    category: "Packing & Supplies",
  },
  {
    id: "crew-uniform",
    src: "/images/photo_6077715127613462549_w.jpg",
    alt: "Official ELA Moving uniformed crew jersey",
    caption: "Uniformed Greater Boston moving team attire so you always recognize our crew at your door.",
    category: "Crew",
  },
];

export const FLEET_EQUIPMENT_STANDARDS = [
  {
    title: "Quilted Moving Blankets & Stretch Wrap",
    description:
      "Every truck carries clean, heavy-duty padded blankets and commercial shrink wrap to shield wood finishes and upholstery.",
  },
  {
    title: "Floor Runners, Jamb Guards & Banister Pads",
    description:
      "Protective neoprene floor runners and doorway padding keep hardwood stairs, tile foyers, and condo corridors mark-free.",
  },
  {
    title: "Dollies, Skid Boards & E-Track Straps",
    description:
      "Rubber-wheeled hand trucks, four-wheel dollies, piano skid boards, and interior ratchet strapping secure loads on highway routes.",
  },
] as const;

export const WHY_CHOOSE_US_METADATA: Metadata = buildPageMetadata({
  title: "Why Choose ELA Moving Boston | Licensed & 5.0-Star Rated Movers",
  description:
    "Discover why Greater Boston homeowners, renters, and businesses trust ELA Moving: locally owned crews, USDOT #3948120 licensing, 5.0★ Google reviews, and careful handling.",
  canonicalPath: "/about/why-choose-us",
});

export const PHOTO_GALLERY_METADATA: Metadata = buildPageMetadata({
  title: "Photo Gallery | ELA Moving Boston Trucks, Crew & Packing Supplies",
  description:
    "View photos of ELA Moving Boston's branded moving trucks, commercial office relocations, uniformed crew gear, and professional packing supplies.",
  canonicalPath: "/about/photo-gallery",
});

export const CLIENT_REVIEWS_METADATA: Metadata = buildPageMetadata({
  title: "Client Reviews & Testimonials | ELA Moving Boston (5.0★ Rated)",
  description:
    "Read verified customer reviews from Boston, Cambridge, and Newton clients who moved their homes, apartments, and offices with ELA Moving.",
  canonicalPath: "/about/client-reviews",
});

export const TRUCK_FLEET_METADATA: Metadata = buildPageMetadata({
  title: "Our Moving Truck Fleet & Equipment | ELA Moving Boston",
  description:
    "Explore ELA Moving Boston's clean, fully equipped moving trucks, protective padding, skid boards, and licensed local & interstate fleet standards.",
  canonicalPath: "/about/truck-fleet",
});

export function buildAboutSubpageJsonLd(
  pageTitle: string,
  path: string,
  description: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: pageTitle,
        url: `${COMPANY_INFO.siteUrl}${path}`,
        description,
        mainEntity: buildOrganizationEntityRef(),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "About Us", path: "/#about" },
        { name: pageTitle, path },
      ]),
    ],
  };
}
