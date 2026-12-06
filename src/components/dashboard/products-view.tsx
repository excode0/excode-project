"use client";

import { useState } from "react";
import { Loader2, MoreHorizontal, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { DataTable, type DataColumn } from "@/components/dashboard/data-table";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input, Field, Textarea, Select } from "@/components/ui/input";
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { Badge } from "@/components/ui/badge";
import { ProductArt } from "@/components/marketing/product-art";
import { CATEGORIES, type CategorySlug } from "@/lib/constants";
import { PRODUCT_CATEGORY_LABELS } from "@/lib/messages";
import { formatIDR } from "@/lib/format";
import type { Product } from "@/types";

export function ProductsView({ products }: { products: Product[] }) {
  const [rows, setRows] = useState(products);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState({ name: "", category: "source-code" as CategorySlug, price: 0, tagline: "" });

  const columns: DataColumn<Product>[] = [
    {
      key: "name",
      header: "Produk",
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-10 shrink-0 overflow-hidden rounded-md">
            <ProductArt seed={row.slug} category={row.category} compact className="aspect-[4/3]" />
          </div>
          <div className="min-w-0">
            <p className="max-w-56 truncate text-[0.7rem] font-medium text-fg">{row.name}</p>
            <p className="font-mono text-[0.52rem] text-fg-subtle">{row.id} · v{row.version}</p>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Kategori",
      hideOnMobile: true,
      sortValue: (row) => row.category,
      render: (row) => <Badge tone="outline">{PRODUCT_CATEGORY_LABELS[row.category]}</Badge>,
    },
    {
      key: "price",
      header: "Harga",
      sortValue: (row) => row.price,
      render: (row) => <span className="font-mono text-[0.65rem] text-gold-300">{row.price === 0 ? "Gratis" : formatIDR(row.price)}</span>,
    },
    {
      key: "sold",
      header: "Terjual",
      hideOnMobile: true,
      sortValue: (row) => row.sold,
      render: (row) => <span className="font-mono text-[0.62rem]">{row.sold}</span>,
    },
    {
      key: "rating",
      header: "Rating",
      hideOnMobile: true,
      sortValue: (row) => row.rating,
      render: (row) => <span className="font-mono text-[0.62rem]">★ {row.rating.toFixed(1)}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge tone={row.status === "published" ? "success" : "neutral"}>
          {row.status === "published" ? "Published" : "Draft"}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-10",
      render: (row) => (
        <Dropdown
          trigger={
            <button type="button" aria-label={`Aksi ${row.name}`} className="grid size-7 place-items-center rounded-md text-fg-subtle hover:bg-elevated hover:text-fg">
              <MoreHorizontal className="size-4" />
            </button>
          }
        >
          <DropdownItem onClick={() => toast.info("Editor produk", { description: row.name })}>
            <Pencil className="size-3.5" /> Edit produk
          </DropdownItem>
          <DropdownItem onClick={() => toast.success("Status diperbarui", { description: "Produk dipindahkan ke draft." })}>
            <Upload className="size-3.5" /> Jadikan draft
          </DropdownItem>
          <DropdownSeparator />
          <DropdownItem
            danger
            onClick={() => {
              setRows((prev) => prev.filter((product) => product.id !== row.id));
              toast.success("Produk dihapus", { description: row.name });
            }}
          >
            <Trash2 className="size-3.5" /> Hapus
          </DropdownItem>
        </Dropdown>
      ),
    },
  ];

  async function saveProduct() {
    if (!draft.name.trim() || draft.price < 0) {
      toast.error("Lengkapi nama produk dan harga");
      return;
    }
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setRows((prev) => [
      {
        ...(prev[0] ?? products[0]),
        id: `PRD-${prev.length + 1}`,
        slug: draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: draft.name,
        category: draft.category,
        tagline: draft.tagline || "Produk baru Excode Project.",
        price: Number(draft.price),
        rating: 0,
        reviewCount: 0,
        sold: 0,
        updatedAt: new Date().toISOString().slice(0, 10),
        status: "draft",
        featured: false,
        bestSeller: false,
        isFree: Number(draft.price) === 0,
      },
      ...prev,
    ]);
    setSaving(false);
    setOpen(false);
    setStep(1);
    setDraft({ name: "", category: "source-code", price: 0, tagline: "" });
    toast.success("Produk dibuat", { description: "Produk disimpan sebagai draft." });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Katalog"
        title="Products"
        description="Kelola aset digital: info, harga, lisensi, media, dan status publikasi."
        actions={
          <Button size="sm" onClick={() => { setOpen(true); setStep(1); }}>
            <Plus className="size-3.5" /> Tambah produk
          </Button>
        }
      />
      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        {[
          { label: "Total produk", value: rows.length },
          { label: "Published", value: rows.filter((row) => row.status === "published").length },
          { label: "Gratis", value: rows.filter((row) => row.isFree).length },
          { label: "Rata-rata rating", value: (rows.reduce((sum, row) => sum + row.rating, 0) / Math.max(rows.length, 1)).toFixed(2) },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-line bg-surface-2/50 px-4 py-3">
            <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">{stat.label}</p>
            <p className="mt-1 font-display text-xl font-bold text-fg">{stat.value}</p>
          </div>
        ))}
      </div>
      <DataTable
        rows={rows}
        columns={columns}
        searchKeys={["name", "tagline"]}
        filters={[
          { key: "category", label: "Kategori", options: CATEGORIES.map((category) => ({ value: category.slug, label: category.name })) },
          { key: "status", label: "Status", options: [{ value: "published", label: "Published" }, { value: "draft", label: "Draft" }] },
        ]}
        emptyTitle="Belum ada produk"
        emptyDescription="Tambahkan produk pertama atau ubah filter pencarian."
        bulkActions={[{ label: "Publikasikan", onClick: (ids) => { setRows((prev) => prev.map((row) => (ids.includes(row.id) ? { ...row, status: "published" } : row))); toast.success(`${ids.length} produk dipublikasikan`); } }]}
      />

      <Dialog open={open} onOpenChange={setOpen} title="Tambah produk" description={`Langkah ${step} dari 3`}>
        <div className="mb-5 flex gap-1.5">
          {[1, 2, 3].map((item) => (
            <span key={item} className={`h-1 flex-1 rounded-full ${item <= step ? "gold-gradient" : "bg-line"}`} />
          ))}
        </div>
        {step === 1 ? (
          <div className="space-y-4">
            <Field label="Nama produk" htmlFor="product-name" required>
              <Input id="product-name" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Nama aset digital" />
            </Field>
            <Field label="Kategori" htmlFor="product-category" required>
              <Select id="product-category" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value as CategorySlug })}>
                {CATEGORIES.map((category) => (
                  <option key={category.slug} value={category.slug}>{category.name}</option>
                ))}
              </Select>
            </Field>
            <Field label="Tagline singkat" htmlFor="product-tagline">
              <Textarea id="product-tagline" rows={3} value={draft.tagline} onChange={(event) => setDraft({ ...draft, tagline: event.target.value })} placeholder="Satu kalimat yang menjelaskan nilai produk." />
            </Field>
          </div>
        ) : null}
        {step === 2 ? (
          <div className="space-y-4">
            <Field label="Harga dasar (IDR)" htmlFor="product-price" hint="Lisensi commercial dan extended dihitung otomatis dari harga ini." required>
              <Input id="product-price" type="number" min={0} step={1000} value={draft.price} onChange={(event) => setDraft({ ...draft, price: Number(event.target.value) })} />
            </Field>
            <div className="rounded-xl border border-dashed border-line p-5 text-center">
              <Upload className="mx-auto size-5 text-gold-400" />
              <p className="mt-2 text-xs text-fg">Upload file produk</p>
              <p className="mt-1 text-[0.62rem] text-fg-subtle">ZIP, FIG, PDF · maks 100 MB (UI demo)</p>
            </div>
          </div>
        ) : null}
        {step === 3 ? (
          <div className="space-y-3">
            <div className="rounded-xl border border-line bg-surface p-4">
              <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">Ringkasan</p>
              <p className="mt-2 font-display text-sm font-semibold text-fg">{draft.name || "—"}</p>
              <p className="mt-1 text-[0.68rem] text-fg-muted">{PRODUCT_CATEGORY_LABELS[draft.category]} · {draft.price ? formatIDR(draft.price) : "Gratis"}</p>
              <p className="mt-2 text-[0.65rem] text-fg-subtle">{draft.tagline || "Tanpa tagline"}</p>
            </div>
            <p className="text-[0.65rem] text-fg-subtle">Produk akan disimpan sebagai draft. Kamu dapat meninjau sebelum publikasi.</p>
          </div>
        ) : null}
        <div className="mt-5 flex justify-between gap-2 border-t border-line pt-4">
          <Button variant="ghost" size="sm" onClick={() => setStep((value) => Math.max(1, value - 1))} disabled={step === 1}>Kembali</Button>
          {step < 3 ? (
            <Button size="sm" onClick={() => setStep((value) => Math.min(3, value + 1))}>Lanjut</Button>
          ) : (
            <Button size="sm" onClick={saveProduct} disabled={saving}>
              {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Plus className="size-3.5" />}
              {saving ? "Menyimpan..." : "Simpan draft"}
            </Button>
          )}
        </div>
      </Dialog>
    </div>
  );
}
