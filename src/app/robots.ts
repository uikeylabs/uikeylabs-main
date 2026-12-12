import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/demos/",
        "/login",
        "/signup",
        "/forgot-password",
        "/portal",
        "/admin",
      ],
    },
    sitemap: "https://uikeylabs.com/sitemap.xml",
  };
}
