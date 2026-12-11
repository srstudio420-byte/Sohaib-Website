import type { MetadataRoute } from "next";
import { personal } from "@/data/personal";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = personal.siteUrl.replace(/\/$/, "");
  const now = new Date();
  const pages = ["", "/about", "/skills", "/projects", "/contact"].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const skillPages = skills.map((s) => ({ url: `${base}/skills/${s.slug}`, lastModified: now, priority: 0.7 }));
  // Empty project slots are left out until they hold real content.
  const projectPages = projects
    .filter((p) => !p.placeholder)
    .map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: now, priority: 0.6 }));
  return [...pages, ...skillPages, ...projectPages];
}
