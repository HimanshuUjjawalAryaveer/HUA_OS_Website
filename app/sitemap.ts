import type { MetadataRoute } from "next";
import { docs } from "@/data/docs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const routes = ["", "/about", "/features", "/architecture", "/docs", "/downloads", "/releases", "/development", "/roadmap", "/devices", "/build", "/contact"];
  const now = new Date();
  return [...routes.map((route) => ({ url: `${base}${route}`, lastModified: now, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 })), ...docs.map((doc) => ({ url: `${base}/docs/${doc.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.55 }))];
}
