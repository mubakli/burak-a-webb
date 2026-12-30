import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";
import { projectIndex } from "@/data/projectIndex";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/experience", "/projects", "/about", "/contact", "/cv"];

  return [
    ...routes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? ("monthly" as const) : ("yearly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...projectIndex.map(({ slug }) => ({
      url: `${siteConfig.url}/work/${slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
