import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://uikeylabs.com";
  const lastModified = new Date("2026-12-09");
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
    "/portal",
    "/demos/doctor.html",
    "/demos/school.html",
    "/demos/cafe.html",
    "/demos/realestate.html",
    "/demos/retail.html",
    "/demos/law.html",
    "/demos/salon.html",
    "/demos/gym.html",
    "/demos/wedding.html",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/demos/") ? 0.8 : 0.7,
  }));
}
