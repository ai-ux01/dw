import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-config";

export const dynamic = "force-static";

const paths = ["", "/services", "/about", "/contact", "/work", "/privacy", "/terms"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();
  return paths.map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
