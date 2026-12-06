"use client";

import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/stores/cart";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

export function QuickAddButton({ product, className }: { product: Product; className?: string }) {
  const addItem = useCart((state) => state.addItem);
  const setOpen = useCart((state) => state.setOpen);

  return (
    <button
      type="button"
      aria-label={`Tambah ${product.name} ke keranjang`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        addItem(product, "personal");
        toast.success("Ditambahkan ke keranjang", {
          description: `${product.name} · Lisensi Personal`,
          action: { label: "Lihat", onClick: () => setOpen(true) },
        });
      }}
      className={cn(
        "grid size-9 place-items-center rounded-lg border border-line-strong bg-ink-950/70 text-fg-muted backdrop-blur transition-all hover:border-gold-500/60 hover:text-gold-300",
        className,
      )}
    >
      <ShoppingBag className="size-4" />
    </button>
  );
}
