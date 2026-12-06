import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogClient } from "@/components/marketing/catalog-client";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { getAllProductTags, getProducts } from "@/services/products";

export const metadata: Metadata = {
  title: "Collection — Aset Digital",
  description:
    "Jelajahi 30+ aset digital premium: source code, UI kit, template, ikon, mockup, hingga dokumen. Filter berdasarkan kategori, harga, dan lisensi.",
};

function CatalogSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export default async function CollectionPage() {
  const [products, tags] = await Promise.all([getProducts(), getAllProductTags()]);

  return (
    <div className="container-page pb-20 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Collection" }]} />
      <div className="mt-4 flex flex-col gap-2 border-b border-line pb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-cream-50 md:text-4xl">
          Collection
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-fg-muted">
          Aset digital premium yang dibuat tim Excode. Semua produk menyertakan dokumentasi, update minor,
          dan lisensi yang jelas.
        </p>
      </div>
      <Suspense fallback={<div className="mt-8"><CatalogSkeleton /></div>}>
        <CatalogClient products={products} tags={tags} />
      </Suspense>
    </div>
  );
}
