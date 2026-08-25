import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { projects } from "@/data/portfolio";
import { industries } from "@/data/industries";
import { posts } from "@/data/company";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "",
    "/services",
    "/portfolio",
    "/industries",
    "/pricing",
    "/process",
    "/testimonials",
    "/blog",
    "/faq",
    "/about",
    "/contact",
    "/quote",
    "/booking",
    "/team",
    "/careers",
    "/privacy",
    "/terms",
    "/refund",
    "/cancellation",
    "/cookies",
  ];

  const dynamic = [
    ...services.map((s) => `/services/${s.slug}`),
    ...projects.map((p) => `/portfolio/${p.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ];

  return [...staticPaths, ...dynamic].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
