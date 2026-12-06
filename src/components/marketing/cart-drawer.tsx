"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import { ProductArt } from "@/components/marketing/product-art";
import { useCart } from "@/stores/cart";
import { formatIDR } from "@/lib/format";
import { m } from "@/lib/messages";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  useCart((state) => state.items.length);
  const isOpen = useCart((state) => state.isOpen);
  const setOpen = useCart((state) => state.setOpen);
  const items = useCart((state) => state.items);
  const removeItem = useCart((state) => state.removeItem);
  const setQuantity = useCart((state) => state.setQuantity);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Dialog open={isOpen} onOpenChange={setOpen} title={m.cart.title} description={`${items.length} produk dalam keranjang`} side="right" className="flex flex-col">
      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <span className="mb-4 grid size-14 place-items-center rounded-2xl border border-line bg-surface-2 text-gold-400">
            <ShoppingBag className="size-6" />
          </span>
          <p className="font-display font-semibold text-fg">{m.cart.empty}</p>
          <p className="mt-1.5 max-w-xs text-sm text-fg-muted">{m.cart.emptyDescription}</p>
          <Link href="/collection" onClick={() => setOpen(false)} className={buttonVariants({ className: "mt-6" })}>
            {m.cta.explore}
          </Link>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col">
          <ul className="flex-1 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={`${item.productId}-${item.licenseId}`} className="flex gap-3 rounded-xl border border-line bg-surface-2/60 p-3">
                <Link
                  href={`/collection/${item.slug}`}
                  onClick={() => setOpen(false)}
                  className="w-20 shrink-0 overflow-hidden rounded-lg"
                >
                  <ProductArt seed={item.productId} category={item.category} compact className="aspect-[4/3] w-full" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link
                    href={`/collection/${item.slug}`}
                    onClick={() => setOpen(false)}
                    className="line-clamp-2 font-display text-xs font-medium leading-snug text-fg hover:text-gold-300"
                  >
                    {item.name}
                  </Link>
                  <span className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">
                    Lisensi {item.licenseName}
                  </span>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <div className="flex items-center rounded-md border border-line">
                      <button
                        type="button"
                        aria-label="Kurangi jumlah"
                        onClick={() => setQuantity(item.productId, item.licenseId, item.quantity - 1)}
                        className="grid size-6 place-items-center text-fg-subtle hover:text-fg"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-6 text-center font-mono text-xs text-fg">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Tambah jumlah"
                        onClick={() => setQuantity(item.productId, item.licenseId, item.quantity + 1)}
                        className="grid size-6 place-items-center text-fg-subtle hover:text-fg"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                    <span className="font-mono text-xs text-gold-300">{formatIDR(item.price * item.quantity)}</span>
                    <button
                      type="button"
                      aria-label={`Hapus ${item.name}`}
                      onClick={() => removeItem(item.productId, item.licenseId)}
                      className="text-fg-subtle transition-colors hover:text-danger"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-line pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-fg-muted">{m.cart.subtotal}</span>
              <span className="font-mono text-lg font-semibold text-fg">{formatIDR(subtotal)}</span>
            </div>
            <p className="mt-1 text-[0.65rem] text-fg-subtle">{m.cart.note}</p>
            <div className="mt-4 grid gap-2">
              <Link href="/checkout" onClick={() => setOpen(false)} className={cn(buttonVariants(), "w-full")}>
                {m.cta.checkout}
              </Link>
              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "outline" }), "w-full")}
              >
                {m.cart.viewCart}
              </Link>
            </div>
          </div>
        </div>
      )}
    </Dialog>
  );
}
