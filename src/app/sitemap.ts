// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/puja-havan", "/gallery", "/testimonials", "/contact"];
  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}