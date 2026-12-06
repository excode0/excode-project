"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import type { PortfolioItem } from "@/types";
import { cn } from "@/lib/utils";

const filters = ["Semua", "Web App", "Mobile App", "UI/UX", "Academic", "Branding"] as const;

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Semua");
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const shown = filter === "Semua" ? items : items.filter((item) => item.category === filter);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={cn(
              "rounded-full border px-3.5 py-1.5 font-display text-[0.68rem] tracking-wide transition-colors",
              filter === item
                ? "border-gold-500/50 bg-gold-500/10 text-gold-300"
                : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {item}
          </button>
        ))}
        <span className="ml-auto self-center font-mono text-[0.6rem] text-fg-subtle">{shown.length} project</span>
      </div>

      <div className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className={cn(
              "group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line bg-gradient-to-br p-6 text-left transition-all duration-400 hover:-translate-y-1 hover:border-gold-500/40",
              item.accent,
              index % 3 === 1 ? "min-h-80" : "min-h-64",
            )}
          >
            <div className="noise absolute inset-0 opacity-25" aria-hidden="true" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[0.56rem] uppercase tracking-wider text-gold-300">
                <span>{item.category}</span>
                <span>{item.year}</span>
              </div>
              <div className={index % 3 === 1 ? "mt-20" : "mt-12"}>
                <h2 className="font-display text-lg font-semibold leading-snug text-cream-50">{item.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-cream-400">{item.summary}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-mono text-[0.56rem] uppercase tracking-wider text-fg-subtle">{item.client}</span>
                  <span className="grid size-8 place-items-center rounded-full border border-white/15 text-cream-100 transition-colors group-hover:bg-gold-500 group-hover:text-ink-950">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
        title={selected?.title}
        description={selected ? `${selected.client} · ${selected.year}` : undefined}
      >
        {selected ? (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-1.5">
              {selected.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.58rem] text-fg-muted">
                  {tag}
                </span>
              ))}
            </div>
            <div>
              <h3 className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold-500">Ringkasan</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{selected.summary}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-surface-2/60 p-4">
                <h3 className="font-display text-xs font-semibold text-fg">Tantangan</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{selected.challenge}</p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/60 p-4">
                <h3 className="font-display text-xs font-semibold text-fg">Solusi</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{selected.solution}</p>
              </div>
            </div>
            <div className="rounded-xl border border-gold-500/20 bg-gold-500/5 p-4">
              <h3 className="font-display text-xs font-semibold text-gold-300">Hasil</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{selected.result}</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {selected.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-line bg-surface px-2 py-3 text-center">
                  <p className="font-display text-sm font-bold text-gold-300">{metric.value}</p>
                  <p className="mt-1 font-mono text-[0.52rem] uppercase tracking-wider text-fg-subtle">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Dialog>
    </>
  );
}
