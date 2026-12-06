import { products } from "@/mocks/products";
import type { CategorySlug } from "@/lib/constants";
import type { Product } from "@/types";
import { simulate } from "./api-client";

export type ProductFilters = {
  q?: string;
  category?: CategorySlug | "all";
  tags?: string[];
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  license?: "all" | "personal" | "commercial" | "extended";
  sort?: "terbaru" | "terlaris" | "termurah" | "termahal" | "rating";
  freeOnly?: boolean;
};

function matches(product: Product, filters: ProductFilters) {
  const q = filters.q?.toLowerCase().trim();
  if (q && !`${product.name} ${product.tagline} ${product.techStack.join(" ")}`.toLowerCase().includes(q)) {
    return false;
  }
  if (filters.category && filters.category !== "all" && product.category !== filters.category) {
    return false;
  }
  if (filters.tags?.length && !filters.tags.some((tag) => product.techStack.includes(tag))) {
    return false;
  }
  if (typeof filters.minPrice === "number" && product.price < filters.minPrice) return false;
  if (typeof filters.maxPrice === "number" && filters.maxPrice > 0 && product.price > filters.maxPrice) return false;
  if (filters.rating && product.rating < filters.rating) return false;
  if (filters.freeOnly && !product.isFree) return false;
  if (filters.license && filters.license !== "all" && !product.licenses.some((license) => license.id === filters.license)) {
    return false;
  }
  return true;
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const result = products.filter((product) => matches(product, filters));
  const sorted = [...result];
  switch (filters.sort) {
    case "terlaris":
      sorted.sort((a, b) => b.sold - a.sold);
      break;
    case "termurah":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "termahal":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    default:
      sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }
  return simulate(sorted, 160);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return simulate(products.find((product) => product.slug === slug) ?? null, 120);
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return simulate(
    products.filter((product) => product.featured).slice(0, limit),
    140,
  );
}

export async function getBestSellers(limit = 4): Promise<Product[]> {
  return simulate([...products].sort((a, b) => b.sold - a.sold).slice(0, limit), 140);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const related = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const aScore = a.category === product.category ? 3 : 0;
      const bScore = b.category === product.category ? 3 : 0;
      return bScore - aScore || b.rating - a.rating;
    })
    .slice(0, limit);
  return simulate(related, 120);
}

export async function getAllProductTags(): Promise<string[]> {
  const tags = new Set<string>();
  products.forEach((product) => product.techStack.forEach((tag) => tags.add(tag)));
  return simulate([...tags].sort(), 80);
}

export async function getProductStats() {
  return simulate(
    {
      total: products.length,
      published: products.filter((product) => product.status === "published").length,
      free: products.filter((product) => product.isFree).length,
      avgRating: products.reduce((sum, product) => sum + product.rating, 0) / products.length,
    },
    80,
  );
}
