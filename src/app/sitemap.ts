import type { MetadataRoute } from "next";
import { products } from "@/mocks/products";
import { serviceDetails, blogPosts } from "@/mocks/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://excodeproject.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/collection",
    "/services",
    "/portfolio",
    "/about",
    "/pricing",
    "/blog",
    "/contact",
    "/faq",
    "/cart",
    "/legal/terms",
    "/legal/privacy",
    "/legal/refund",
    "/legal/license",
    "/login",
    "/register",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/collection" || route === "/services" ? 0.9 : 0.6,
  }));

  return [
    ...staticRoutes,
    ...products.map((product) => ({
      url: `${base}/collection/${product.slug}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...serviceDetails.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
