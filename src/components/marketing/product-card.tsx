import Link from "next/link";
import { ArrowUpRight, Download, Flame } from "lucide-react";
import { ProductArt } from "@/components/marketing/product-art";
import { QuickAddButton } from "@/components/marketing/quick-add-button";
import { Rating } from "@/components/ui/rating";
import { PriceTag } from "@/components/ui/price-tag";
import { PRODUCT_CATEGORY_LABELS } from "@/lib/messages";
import { formatCompact, discountPercent } from "@/lib/format";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  className,
  compact = false,
}: {
  product: Product;
  className?: string;
  compact?: boolean;
}) {
  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface-2/70 transition-all duration-400 ease-brand hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_24px_70px_-40px_rgba(212,168,74,0.55)]",
        className,
      )}
    >
      <div className="relative">
        <Link href={`/collection/${product.slug}`} className="relative block overflow-hidden">
          <ProductArt
            seed={product.slug}
            category={product.category}
            className="aspect-[4/3] w-full transition-transform duration-700 ease-brand group-hover:scale-[1.03]"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.bestSeller ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-ink-950/80 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-wider text-gold-300 backdrop-blur">
                <Flame className="size-2.5" /> Terlaris
              </span>
            ) : null}
            {product.isFree ? (
              <span className="rounded-full bg-success/20 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-wider text-success backdrop-blur">
                Gratis
              </span>
            ) : null}
            {discount > 0 ? (
              <span className="rounded-full bg-gold-500 px-2 py-1 font-mono text-[0.58rem] font-bold text-ink-950">
                -{discount}%
              </span>
            ) : null}
          </div>
        </Link>
        <div className="absolute top-3 right-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <QuickAddButton product={product} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-500">
            {PRODUCT_CATEGORY_LABELS[product.category]}
          </span>
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <Link href={`/collection/${product.slug}`} className="mt-2">
          <h3 className="font-display text-sm font-semibold leading-snug text-fg transition-colors group-hover:text-cream-50 md:text-[0.95rem]">
            {product.name}
          </h3>
        </Link>
        {!compact ? (
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-fg-muted">{product.tagline}</p>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <PriceTag price={product.price} originalPrice={product.originalPrice} />
            <p className="mt-1 flex items-center gap-1 font-mono text-[0.58rem] text-fg-subtle">
              <Download className="size-2.5" /> {formatCompact(product.sold)} terjual
            </p>
          </div>
          <Link
            href={`/collection/${product.slug}`}
            className="inline-flex items-center gap-1 font-display text-[0.68rem] uppercase tracking-wider text-fg-muted transition-colors hover:text-gold-300"
          >
            Detail <ArrowUpRight className="size-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
