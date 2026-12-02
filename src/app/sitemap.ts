import type { MetadataRoute } from "next";
import { engineeringNotes, profile, projects } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticLastModified = "2026-01-15";

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${profile.siteUrl}/projects/${project.slug}`,
    lastModified: staticLastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const noteRoutes: MetadataRoute.Sitemap = engineeringNotes.map((note) => ({
    url: `${profile.siteUrl}/notes/${note.slug}`,
    lastModified: staticLastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    {
      url: profile.siteUrl,
      lastModified: staticLastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
    ...noteRoutes,
  ];
}
