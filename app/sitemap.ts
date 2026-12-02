import type { MetadataRoute } from "next";
import { person } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: person.url, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({ url: `${person.url}/projects/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
