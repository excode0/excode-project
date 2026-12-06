"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/accordion";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

const categories = ["Semua", "Umum", "Produk", "Layanan", "Pembayaran", "Lisensi", "Akademik"] as const;

export function FaqExplorer({ items }: { items: FaqItem[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("Semua");
  const shown = category === "Semua" ? items : items.filter((item) => item.category === category);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={cn(
              "rounded-full border px-3.5 py-1.5 font-display text-[0.68rem] tracking-wide transition-colors",
              category === item
                ? "border-gold-500/50 bg-gold-500/10 text-gold-300"
                : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-6">
        <Accordion items={shown.map((item) => ({ question: item.question, answer: item.answer }))} defaultOpen={0} />
      </div>
      <p className="mt-4 font-mono text-[0.6rem] text-fg-subtle">{shown.length} pertanyaan</p>
    </div>
  );
}
