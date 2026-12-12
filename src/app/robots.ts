import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/login", "/signup", "/forgot-password"],
    },
    sitemap: "https://uikeylabs.com/sitemap.xml",
  };
}
