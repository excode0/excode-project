"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Download, ShieldCheck, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PriceTag } from "@/components/ui/price-tag";
import { useCart } from "@/stores/cart";
import type { LicenseId, Product } from "@/types";
import { formatIDR } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductPurchase({ product }: { product: Product }) {
  const [licenseId, setLicenseId] = useState<LicenseId>("personal");
  const [loading, setLoading] = useState(false);
  const addItem = useCart((state) => state.addItem);
  const setOpen = useCart((state) => state.setOpen);
  const router = useRouter();
  const license = product.licenses.find((item) => item.id === licenseId) ?? product.licenses[0];

  function addToCart(silent = false) {
    addItem(product, licenseId);
    if (!silent) {
      toast.success("Ditambahkan ke keranjang", {
        description: `${product.name} · Lisensi ${license.name}`,
        action: { label: "Lihat keranjang", onClick: () => setOpen(true) },
      });
    }
  }

  function buyNow() {
    addToCart(true);
    setLoading(true);
    setTimeout(() => router.push("/checkout"), 250);
  }

  return (
    <>
      <div className="rounded-2xl border border-line bg-surface-2/70 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-fg-subtle">Harga lisensi</p>
            <PriceTag price={license.price} originalPrice={product.originalPrice ? Math.round(product.originalPrice * (license.price / product.price)) : undefined} size="lg" className="mt-1" />
          </div>
          <span className="rounded-full border border-success/25 bg-success/10 px-2.5 py-1 font-mono text-[0.58rem] text-success">
            Update gratis
          </span>
        </div>

        <div className="mt-5 space-y-2">
          {product.licenses.map((tier) => {
            const selected = licenseId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setLicenseId(tier.id)}
                aria-pressed={selected}
                className={cn(
                  "w-full rounded-xl border p-3.5 text-left transition-all",
                  selected
                    ? "border-gold-500/60 bg-gold-500/[0.06] shadow-[0_0_0_1px_rgba(212,168,74,0.15)]"
                    : "border-line bg-surface hover:border-line-strong",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "grid size-4 place-items-center rounded-full border",
                        selected ? "border-gold-500 bg-gold-500 text-ink-950" : "border-line-strong",
                      )}
                    >
                      {selected ? <Check className="size-2.5" strokeWidth={3} /> : null}
                    </span>
                    <span className="font-display text-sm font-medium text-fg">{tier.name}</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-gold-300">
                    {tier.price === 0 ? "Gratis" : formatIDR(tier.price)}
                  </span>
                </div>
                <p className="mt-1 pl-6 text-[0.68rem] text-fg-subtle">{tier.features[0]}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-2">
          <Button size="lg" onClick={buyNow} loading={loading} className="w-full">
            <Download className="size-4" /> {product.isFree ? "Unduh gratis" : "Beli sekarang"}
          </Button>
          <Button variant="outline" size="lg" onClick={() => addToCart()} className="w-full">
            <ShoppingBag className="size-4" /> Tambah ke keranjang
          </Button>
        </div>

        <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
          {license.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-[0.7rem] text-fg-muted">
              <Check className="mt-0.5 size-3 shrink-0 text-gold-500" /> {feature}
            </li>
          ))}
        </ul>

        <p className="mt-4 flex items-center gap-1.5 border-t border-line pt-3 font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">
          <ShieldCheck className="size-3 text-gold-500" /> Lisensi jelas · pembayaran aman
        </p>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink-950/95 p-3 backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-[0.65rem] text-fg-muted">Lisensi {license.name}</p>
            <p className="font-mono text-sm font-semibold text-gold-300">{formatIDR(license.price)}</p>
          </div>
          <Button onClick={() => addToCart()} size="md">
            <ShoppingBag className="size-4" /> Tambah
          </Button>
          <Button variant="outline" onClick={buyNow} size="md">
            Beli
          </Button>
        </div>
      </div>
    </>
  );
}
