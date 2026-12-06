"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Download, KeyRound, Library, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { ProductArt } from "@/components/marketing/product-art";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { formatShortDate } from "@/lib/format";
import type { LibraryItem } from "@/types";
import { cn } from "@/lib/utils";

export function LibraryView({ items }: { items: LibraryItem[] }) {
  const [tab, setTab] = useState<"all" | "updates">("all");
  const [copied, setCopied] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState<Record<string, number>>({});
  const shown = tab === "updates" ? items.filter((item) => item.updateAvailable) : items;

  async function copyKey(item: LibraryItem) {
    try {
      await navigator.clipboard.writeText(item.licenseKey);
      setCopied(item.id);
      toast.success("License key disalin");
      setTimeout(() => setCopied(null), 1800);
    } catch {
      toast.error("Gagal menyalin license key");
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Workspace client"
        title="My Library"
        description="Semua aset yang kamu miliki, license key, dan update terbaru."
        actions={
          <Link href="/collection" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-xs text-fg-muted hover:text-fg">
            Jelajahi aset <ArrowUpRight className="size-3.5" />
          </Link>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {[
          { id: "all" as const, label: "Semua aset", count: items.length },
          { id: "updates" as const, label: "Update tersedia", count: items.filter((item) => item.updateAvailable).length },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[0.68rem] transition-colors",
              tab === item.id ? "border-gold-500/50 bg-gold-500/10 text-gold-300" : "border-line text-fg-muted hover:text-fg",
            )}
          >
            {item.label} <span className="ml-1 font-mono text-[0.55rem] text-fg-subtle">{item.count}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon={Library}
          title="Belum ada update"
          description="Semua aset yang kamu miliki sudah versi terbaru."
          action={<Link href="/collection" className="text-xs text-gold-400 hover:text-gold-300">Jelajahi collection →</Link>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl border border-line bg-surface-2/60">
              <div className="relative">
                <ProductArt seed={item.id + item.product} category="source-code" className="aspect-[16/9]" label={item.product.split("—")[0]} />
                <div className="absolute top-2.5 left-2.5">
                  {item.updateAvailable ? <Badge tone="warning"><Sparkles className="size-2.5" /> Update v{item.version}</Badge> : <Badge tone="success">Terbaru</Badge>}
                </div>
              </div>
              <div className="p-4">
                <h2 className="line-clamp-2 font-display text-sm font-semibold leading-snug text-fg">{item.product}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[0.55rem] text-fg-subtle">
                  <span>v{item.version}</span>
                  <span className="size-0.5 rounded-full bg-line-strong" />
                  <span>Lisensi {item.license}</span>
                  <span className="size-0.5 rounded-full bg-line-strong" />
                  <span>{formatShortDate(item.purchasedAt)}</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-2">
                  <KeyRound className="size-3 shrink-0 text-gold-500" />
                  <span className="flex-1 truncate font-mono text-[0.58rem] text-fg-muted">{item.licenseKey}</span>
                  <button type="button" onClick={() => copyKey(item)} aria-label="Salin license key" className="text-fg-subtle hover:text-gold-300">
                    {copied === item.id ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.55rem] text-fg-subtle">{item.downloads + (downloaded[item.id] ?? 0)} unduhan</span>
                  <div className="flex gap-1.5">
                    <Button variant="outline" size="sm" onClick={() => { setDownloaded((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 })); toast.success("Unduhan dimulai", { description: item.product }); }}>
                      <Download className="size-3" /> Unduh
                    </Button>
                    {item.updateAvailable ? (
                      <Button size="sm" onClick={() => toast.success("Versi terbaru diunduh (demo)")}>Update</Button>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold-500/20 bg-gold-500/[0.04] p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-fg">Butuh akses untuk tim?</p>
          <p className="mt-1 text-xs text-fg-muted">Upgrade ke lisensi Extended untuk client work dan tim hingga 10 orang.</p>
        </div>
        <Link href="/pricing" className="text-xs font-medium text-gold-300 hover:text-gold-200">Bandingkan lisensi →</Link>
      </div>
    </div>
  );
}
