import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/checkout", "/login", "/register", "/forgot-password", "/reset-password"],
      },
    ],
    sitemap: "https://excodeproject.com/sitemap.xml",
    host: "https://excodeproject.com",
  };
}
