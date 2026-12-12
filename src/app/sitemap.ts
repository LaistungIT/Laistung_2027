import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/data/industries";
import { NEWS_ARTICLES } from "@/data/news";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { SITE_META } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_META.url;
  const lastModified = "2026-12-12T00:00:00.000Z";

  const staticRoutes = [
    { url: `${base}/`, priority: 1.0 },
    { url: `${base}/about`, priority: 0.9 },
    { url: `${base}/industries`, priority: 0.9 },
    { url: `${base}/services`, priority: 0.9 },
    { url: `${base}/projects`, priority: 0.95 },
    { url: `${base}/experience-center`, priority: 0.95 },
    { url: `${base}/news`, priority: 0.85 },
    { url: `${base}/careers`, priority: 0.8 },
    { url: `${base}/contact`, priority: 0.9 },
    { url: `${base}/laistung-academy`, priority: 0.75 },
    { url: `${base}/gallery`, priority: 0.75 },
    { url: `${base}/clients`, priority: 0.75 },
    { url: `${base}/testimonials`, priority: 0.5 },
  ].map((r) => ({ ...r, lastModified }));

  const industryRoutes = INDUSTRIES.map((i) => ({
    url: `${base}/industries/${i.slug}`,
    lastModified,
    priority: 0.85,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified,
    priority: 0.85,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified,
    priority: 0.85,
  }));

  const newsRoutes = NEWS_ARTICLES.map((n) => ({
    url: `${base}/news/${n.slug}`,
    lastModified,
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...industryRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...newsRoutes,
  ];
}
