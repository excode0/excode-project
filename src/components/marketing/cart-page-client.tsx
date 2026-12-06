"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ProductArt } from "@/components/marketing/product-art";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { formatIDR } from "@/lib/format";
import { useCart } from "@/stores/cart";
import { validateCoupon } from "@/services/checkout";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";

export function CartPageClient() {
  const mounted = useHydrated();
  const items = useCart((state) => state.items);
  const removeItem = useCart((state) => state.removeItem);
  const setQuantity = useCart((state) => state.setQuantity);
  const [coupon, setCoupon] = useState("");
  const [loadingCoupon, setLoadingCoupon] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState<{ text: string; valid: boolean } | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function applyCoupon() {
    if (!coupon.trim()) return;
    setLoadingCoupon(true);
    const result = await validateCoupon(coupon, subtotal);
    setLoadingCoupon(false);
    setDiscount(result.discount);
    setCouponMessage({ text: result.message, valid: result.valid });
    if (result.valid) toast.success(result.message);
    else toast.error(result.message);
  }

  if (!mounted) {
    return <div className="skeleton h-64 rounded-2xl" />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Keranjang masih kosong"
        description="Belum ada produk di keranjang. Jelajahi collection dan temukan aset yang cocok."
        action={
          <Link href="/collection" className={buttonVariants()}>
            Jelajahi collection
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
      <div className="space-y-3">
        {items.map((item) => (
          <article
            key={`${item.productId}-${item.licenseId}`}
            className="flex gap-4 rounded-2xl border border-line bg-surface-2/50 p-4"
          >
            <Link href={`/collection/${item.slug}`} className="w-28 shrink-0 overflow-hidden rounded-xl sm:w-36">
              <ProductArt seed={item.productId} category={item.category} compact className="aspect-[4/3] h-full w-full" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link href={`/collection/${item.slug}`} className="font-display text-sm font-semibold leading-snug text-fg hover:text-gold-300">
                    {item.name}
                  </Link>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">
                    Lisensi {item.licenseName}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Hapus ${item.name}`}
                  onClick={() => removeItem(item.productId, item.licenseId)}
                  className="text-fg-subtle transition-colors hover:text-danger"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                <div className="flex items-center rounded-lg border border-line">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah"
                    onClick={() => setQuantity(item.productId, item.licenseId, item.quantity - 1)}
                    className="grid size-8 place-items-center text-fg-muted hover:text-fg"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono text-xs text-fg">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Tambah jumlah"
                    onClick={() => setQuantity(item.productId, item.licenseId, item.quantity + 1)}
                    className="grid size-8 place-items-center text-fg-muted hover:text-fg"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm font-semibold text-gold-300">{formatIDR(item.price * item.quantity)}</p>
                  {item.quantity > 1 ? (
                    <p className="font-mono text-[0.58rem] text-fg-subtle">{formatIDR(item.price)} / lisensi</p>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ))}
        <Link href="/collection" className="inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-gold-300">
          ← Lanjut jelajahi collection
        </Link>
      </div>

      <aside className="rounded-2xl border border-line bg-surface-2/60 p-5 lg:sticky lg:top-24">
        <h2 className="font-display text-base font-semibold text-fg">Ringkasan order</h2>
        <div className="mt-4 space-y-2.5 border-b border-line pb-4 text-sm">
          <div className="flex justify-between text-fg-muted">
            <span>Subtotal ({items.length} produk)</span>
            <span className="font-mono text-fg">{formatIDR(subtotal)}</span>
          </div>
          {discount > 0 ? (
            <div className="flex justify-between text-success">
              <span>Diskon</span>
              <span className="font-mono">-{formatIDR(discount)}</span>
            </div>
          ) : null}
          <div className="flex justify-between text-fg-muted">
            <span>Pajak</span>
            <span className="font-mono text-fg-subtle">Dihitung saat checkout</span>
          </div>
        </div>
        <div className="flex items-center justify-between py-4">
          <span className="font-display text-sm font-semibold text-fg">Total</span>
          <span className="font-mono text-xl font-bold text-gold-300">{formatIDR(Math.max(0, subtotal - discount))}</span>
        </div>

        <div className="mb-4">
          <label htmlFor="coupon" className="mb-1.5 block font-display text-xs font-medium text-fg-muted">
            Kode kupon
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-fg-subtle" />
              <input
                id="coupon"
                value={coupon}
                onChange={(event) => setCoupon(event.target.value.toUpperCase())}
                placeholder="EXCODE10"
                className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 font-mono text-xs uppercase text-fg placeholder:text-fg-subtle focus:border-gold-500/60 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={applyCoupon}
              disabled={loadingCoupon || !coupon}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-10")}
            >
              {loadingCoupon ? <Loader2 className="size-3.5 animate-spin" /> : "Terapkan"}
            </button>
          </div>
          {couponMessage ? (
            <p className={cn("mt-1.5 text-[0.68rem]", couponMessage.valid ? "text-success" : "text-danger")}>
              {couponMessage.text}
            </p>
          ) : null}
        </div>

        <Link href="/checkout" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
          Lanjut ke checkout <ArrowRight className="size-4" />
        </Link>
        <p className="mt-3 text-center font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">
          Pembayaran aman · akses instan setelah verifikasi
        </p>
      </aside>
    </div>
  );
}
