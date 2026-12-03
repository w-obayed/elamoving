import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/siteData";
import { getAllNavigationPaths } from "@/data/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-03");
  const allPaths = Array.from(
    new Set([...getAllNavigationPaths(), "/contact"])
  );

  return allPaths.map((path) => ({
    url: path === "/" ? COMPANY_INFO.siteUrl : `${COMPANY_INFO.siteUrl}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/moving-services") || path.startsWith("/locations") ? 0.85 : 0.75,
  }));
}
