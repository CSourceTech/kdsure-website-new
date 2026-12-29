import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const base = "https://kdsure.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/explore", "/find", "/roi-calculator", "/about", "/contact"];
  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date("2026-12-29T00:00:00.000Z"),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: new Date("2026-12-29T00:00:00.000Z"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}