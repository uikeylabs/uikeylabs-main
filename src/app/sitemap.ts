import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://uikeylabs.com";
  const lastModified = new Date("2026-12-12");
  const routes = [
    "",
    "/pricing",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/refund-policy",
    "/security",
    "/merchant-qr",
    "/quote",
    "/payment",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
