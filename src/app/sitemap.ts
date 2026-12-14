import type { MetadataRoute } from "next";
import { READY_PRODUCTS } from "@/config/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://uikeylabs.com";
  const lastModified = new Date("2026-12-12");
  const routes = [
    "",
    "/pricing",
    ...READY_PRODUCTS.map((p) => p.href),
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/refund-policy",
    "/security",
    "/merchant-qr",
    "/quote",
    "/payment",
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
    priority: route === "" ? 1.0 : route.startsWith("/demos/") ? 0.85 : 0.8,
  }));
}
