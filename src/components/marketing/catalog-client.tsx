"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Filter,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/marketing/product-card";
import { ProductArt } from "@/components/marketing/product-art";
import { Dialog } from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import { Checkbox, Switch } from "@/components/ui/switch";
import { Rating } from "@/components/ui/rating";
import { PriceTag } from "@/components/ui/price-tag";
import { EmptyState } from "@/components/ui/empty-state";
import { CATEGORIES, LICENSE_TIERS, type CategorySlug } from "@/lib/constants";
import { PRODUCT_CATEGORY_LABELS } from "@/lib/messages";
import { formatCompact, formatIDR } from "@/lib/format";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;
const SORTS = [
  { id: "terbaru", label: "Terbaru" },
  { id: "terlaris", label: "Terlaris" },
  { id: "rating", label: "Rating tertinggi" },
  { id: "termurah", label: "Harga terendah" },
  { id: "termahal", label: "Harga tertinggi" },
] as const;

type SortId = (typeof SORTS)[number]["id"];

export function CatalogClient({ products, tags }: { products: Product[]; tags: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState<CategorySlug | "all">(
    (searchParams.get("category") as CategorySlug) || "all",
  );
  const [activeTags, setActiveTags] = useState<string[]>(
    searchParams.get("tag") ? (searchParams.get("tag") as string).split(",") : [],
  );
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get("max") ?? 600_000));
  const [rating, setRating] = useState(Number(searchParams.get("rating") ?? 0));
  const [license, setLicense] = useState(searchParams.get("license") ?? "all");
  const [freeOnly, setFreeOnly] = useState(searchParams.get("free") === "1");
  const [sort, setSort] = useState<SortId>((searchParams.get("sort") as SortId) || "terbaru");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);

  const syncUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category !== "all") params.set("category", category);
    if (activeTags.length) params.set("tag", activeTags.join(","));
    if (maxPrice < 600_000) params.set("max", String(maxPrice));
    if (rating) params.set("rating", String(rating));
    if (license !== "all") params.set("license", license);
    if (freeOnly) params.set("free", "1");
    if (sort !== "terbaru") params.set("sort", sort);
    router.replace(params.size ? `${pathname}?${params.toString()}` : pathname, { scroll: false });
  }, [query, category, activeTags, maxPrice, rating, license, freeOnly, sort, pathname, router]);

  useEffect(() => {
    const timeout = setTimeout(syncUrl, 320);
    return () => clearTimeout(timeout);
  }, [syncUrl]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    const result = products.filter((product) => {
      if (q && !`${product.name} ${product.tagline} ${product.techStack.join(" ")}`.toLowerCase().includes(q)) return false;
      if (category !== "all" && product.category !== category) return false;
      if (activeTags.length && !activeTags.some((tag) => product.techStack.includes(tag))) return false;
      if (product.price > maxPrice) return false;
      if (rating && product.rating < rating) return false;
      if (freeOnly && !product.isFree) return false;
      if (license !== "all" && !product.licenses.some((item) => item.id === license)) return false;
      return true;
    });
    switch (sort) {
      case "terlaris":
        return result.sort((a, b) => b.sold - a.sold);
      case "termurah":
        return result.sort((a, b) => a.price - b.price);
      case "termahal":
        return result.sort((a, b) => b.price - a.price);
      case "rating":
        return result.sort((a, b) => b.rating - a.rating);
      default:
        return result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    }
  }, [products, query, category, activeTags, maxPrice, rating, license, freeOnly, sort]);

  const chips = [
    ...(category !== "all" ? [{ key: "category", label: PRODUCT_CATEGORY_LABELS[category], clear: () => setCategory("all") }] : []),
    ...activeTags.map((tag) => ({ key: `tag-${tag}`, label: tag, clear: () => setActiveTags((prev) => prev.filter((item) => item !== tag)) })),
    ...(rating ? [{ key: "rating", label: `${rating}+ bintang`, clear: () => setRating(0) }] : []),
    ...(license !== "all" ? [{ key: "license", label: `Lisensi ${license}`, clear: () => setLicense("all") }] : []),
    ...(freeOnly ? [{ key: "free", label: "Gratis", clear: () => setFreeOnly(false) }] : []),
    ...(maxPrice < 600_000 ? [{ key: "max", label: `≤ ${formatIDR(maxPrice)}`, clear: () => setMaxPrice(600_000) }] : []),
    ...(query ? [{ key: "q", label: `"${query}"`, clear: () => setQuery("") }] : []),
  ];

  function resetAll() {
    setCategory("all");
    setActiveTags([]);
    setMaxPrice(600_000);
    setRating(0);
    setLicense("all");
    setFreeOnly(false);
    setQuery("");
    setSort("terbaru");
  }

  const FilterPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-fg-muted">Kategori</h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={cn(
              "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs transition-colors",
              category === "all" ? "bg-gold-500/10 text-gold-300" : "text-fg-muted hover:bg-elevated hover:text-fg",
            )}
          >
            Semua kategori <span className="font-mono text-[0.6rem] text-fg-subtle">{products.length}</span>
          </button>
          {CATEGORIES.map((item) => {
            const count = products.filter((product) => product.category === item.slug).length;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setCategory(item.slug)}
                className={cn(
                  "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs transition-colors",
                  category === item.slug ? "bg-gold-500/10 text-gold-300" : "text-fg-muted hover:bg-elevated hover:text-fg",
                )}
              >
                {item.name} <span className="font-mono text-[0.6rem] text-fg-subtle">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-line pt-5">
        <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-fg-muted">Harga maksimum</h3>
        <input
          type="range"
          min={0}
          max={600_000}
          step={50_000}
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          aria-label="Harga maksimum"
          className="w-full accent-gold-500"
        />
        <div className="mt-2 flex justify-between font-mono text-[0.6rem] text-fg-subtle">
          <span>Rp0</span>
          <span className="text-gold-300">{formatIDR(maxPrice)}</span>
        </div>
      </div>

      <div className="border-t border-line pt-5">
        <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-fg-muted">Tech stack & tag</h3>
        <div className="flex flex-wrap gap-1.5">
          {(showAllTags ? tags : tags.slice(0, 10)).map((tag) => {
            const active = activeTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  setActiveTags((prev) => (prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]))
                }
                className={cn(
                  "rounded-full border px-2.5 py-1 font-mono text-[0.6rem] tracking-wide transition-colors",
                  active
                    ? "border-gold-500/50 bg-gold-500/15 text-gold-300"
                    : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
        {tags.length > 10 ? (
          <button
            type="button"
            onClick={() => setShowAllTags((value) => !value)}
            className="mt-2 font-display text-[0.62rem] uppercase tracking-wider text-gold-500"
          >
            {showAllTags ? "Lebih sedikit" : `+${tags.length - 10} lainnya`}
          </button>
        ) : null}
      </div>

      <div className="border-t border-line pt-5">
        <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-fg-muted">Lisensi</h3>
        <div className="space-y-2">
          <Checkbox checked={license === "all"} onChange={(checked) => setLicense(checked ? "all" : "personal")} label="Semua lisensi" />
          {LICENSE_TIERS.map((tier) => (
            <Checkbox
              key={tier.id}
              checked={license === tier.id}
              onChange={(checked) => setLicense(checked ? tier.id : "all")}
              label={tier.name}
            />
          ))}
        </div>
      </div>

      <div className="border-t border-line pt-5">
        <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-fg-muted">Rating minimum</h3>
        <div className="space-y-2">
          {[4.8, 4.5, 4].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(rating === value ? 0 : value)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md px-1 py-1 text-xs transition-colors",
                rating === value ? "text-gold-300" : "text-fg-muted hover:text-fg",
              )}
            >
              <Star className={cn("size-3.5", rating === value ? "fill-gold-400 text-gold-400" : "text-line-strong")} />
              {value} ke atas
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-line pt-5">
        <Switch checked={freeOnly} onCheckedChange={setFreeOnly} label="Hanya produk gratis" />
      </div>

      <button
        type="button"
        onClick={resetAll}
        className="w-full rounded-lg border border-line py-2 font-display text-[0.65rem] uppercase tracking-wider text-fg-muted transition-colors hover:border-gold-500/40 hover:text-gold-300"
      >
        Reset filter
      </button>
    </div>
  );

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-2xl border border-line bg-surface-2/50 p-4">
          <div className="mb-4 flex items-center gap-2 border-b border-line pb-3">
            <SlidersHorizontal className="size-3.5 text-gold-400" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-fg">Filter</span>
          </div>
          {FilterPanel}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface-2/50 p-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-fg-subtle" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari produk, tech stack, atau kata kunci..."
              aria-label="Cari produk"
              className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-fg placeholder:text-fg-subtle focus:border-gold-500/60 focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFilters(true)}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-line px-3 text-xs text-fg-muted lg:hidden"
            >
              <Filter className="size-3.5" /> Filter
              {chips.length ? <span className="rounded-full bg-gold-500 px-1.5 font-mono text-[0.55rem] text-ink-950">{chips.length}</span> : null}
            </button>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortId)}
              aria-label="Urutkan produk"
              className="h-10 rounded-lg border border-line bg-surface px-2 text-xs text-fg-muted focus:border-gold-500/60 focus:outline-none"
            >
              {SORTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <div className="hidden items-center rounded-lg border border-line sm:flex">
              <button
                type="button"
                aria-label="Tampilan grid"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
                className={cn("grid size-9 place-items-center rounded-l-lg", view === "grid" ? "bg-elevated text-gold-300" : "text-fg-subtle")}
              >
                <LayoutGrid className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label="Tampilan list"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
                className={cn("grid size-9 place-items-center rounded-r-lg", view === "list" ? "bg-elevated text-gold-300" : "text-fg-subtle")}
              >
                <List className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.62rem] uppercase tracking-wider text-fg-subtle">
            {filtered.length} produk
          </span>
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1 rounded-full border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 text-[0.65rem] text-gold-300 transition-colors hover:bg-gold-500/20"
            >
              {chip.label} <X className="size-2.5" />
            </button>
          ))}
          {chips.length ? (
            <button type="button" onClick={resetAll} className="text-[0.65rem] text-fg-subtle underline-offset-2 hover:text-fg hover:underline">
              Bersihkan semua
            </button>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              icon={Search}
              title="Tidak ada produk yang cocok"
              description="Coba longgarkan filter atau gunakan kata kunci lain. Kami menambahkan produk baru setiap bulan."
              action={
                <button type="button" onClick={resetAll} className={buttonVariants({ variant: "outline" })}>
                  Reset filter
                </button>
              }
            />
          </div>
        ) : view === "grid" ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.slice(0, visible).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-3">
            {filtered.slice(0, visible).map((product) => (
              <Link
                key={product.id}
                href={`/collection/${product.slug}`}
                className="group flex gap-4 rounded-xl border border-line bg-surface-2/60 p-3 transition-colors hover:border-gold-500/40"
              >
                <div className="w-32 shrink-0 overflow-hidden rounded-lg sm:w-44">
                  <ProductArt seed={product.slug} category={product.category} compact className="aspect-[4/3]" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col py-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.58rem] uppercase tracking-wider text-gold-500">
                      {PRODUCT_CATEGORY_LABELS[product.category]}
                    </span>
                    <Rating value={product.rating} />
                  </div>
                  <h3 className="mt-1 font-display text-sm font-semibold text-fg group-hover:text-cream-50">{product.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-fg-muted">{product.tagline}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                    <PriceTag price={product.price} originalPrice={product.originalPrice} />
                    <span className="font-mono text-[0.58rem] text-fg-subtle">{formatCompact(product.sold)} terjual</span>
                    <span className="hidden gap-1 sm:flex">
                      {product.techStack.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.52rem] text-fg-subtle">
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="mt-1 size-4 shrink-0 text-fg-subtle group-hover:text-gold-300" />
              </Link>
            ))}
          </div>
        )}

        {visible < filtered.length ? (
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={() => setVisible((value) => value + PAGE_SIZE)} className={buttonVariants({ variant: "outline" })}>
              Muat lebih banyak ({filtered.length - visible} lagi)
            </button>
          </div>
        ) : null}
      </div>

      <Dialog open={mobileFilters} onOpenChange={setMobileFilters} title="Filter" description="Persempit hasil sesuai kebutuhanmu" side="left">
        {FilterPanel}
        <button type="button" onClick={() => setMobileFilters(false)} className={cn(buttonVariants(), "mt-6 w-full")}>
          Tampilkan {filtered.length} produk
        </button>
      </Dialog>
    </div>
  );
}
