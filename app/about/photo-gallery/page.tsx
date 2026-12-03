import type { Metadata } from "next";
import PhotoGallerySections from "@/components/pages/about/PhotoGallerySections";
import { PHOTO_GALLERY_METADATA } from "@/data/aboutData";

export const metadata: Metadata = PHOTO_GALLERY_METADATA;

export default function PhotoGalleryPage() {
  return <PhotoGallerySections />;
}
