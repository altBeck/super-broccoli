import type { MetadataRoute } from "next";
import { SITE_URL, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: site.lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...["/work/continuity", "/work/puplar-mobile", "/work/puplar-desktop", "/work/vault"].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: path === "/work/vault" ? "2026-12-15" : "2026-12-14",
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
