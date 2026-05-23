import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { productList } from "@/lib/products";
import { resources } from "@/lib/resources";

const baseUrl = site.url;

const staticRoutes = ["", "/demo", "/trial", "/enterprise"];

export default function sitemap(): MetadataRoute.Sitemap {
  const productRoutes = productList.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const resourceRoutes = Object.keys(resources).map((slug) => ({
    url: `${baseUrl}/resources/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const coreRoutes = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1 : 0.9,
  }));

  return [...coreRoutes, ...productRoutes, ...resourceRoutes];
}
