import type { Metadata } from "next";
import BlogPageSections from "@/components/pages/resources/BlogPageSections";
import { BLOG_PAGE_METADATA } from "@/data/resourcesData";

export const metadata: Metadata = BLOG_PAGE_METADATA;

export default function BlogPage() {
  return <BlogPageSections />;
}
