import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://resolv.example";

  const staticRoutes = [
    "",
    "/services/",
    "/industries/",
    "/approach/",
    "/work/",
    "/insights/",
    "/insights/name-the-stage-before-you-outline-the-article/",
    "/insights/a-response-time-target-is-not-a-result/",
    "/about/",
    "/faqs/",
    "/contact/",
    "/legal/",
  ];

  const serviceRoutes = SERVICES.map((s) => `/services/${s.slug}/`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
