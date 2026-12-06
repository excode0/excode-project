"use client";

import { useState } from "react";
import { Check, Star, X } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { DataTable, type DataColumn } from "@/components/dashboard/data-table";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { formatShortDate } from "@/lib/format";
import { reviews as seed } from "@/mocks/dashboard";
import type { Review } from "@/types";

export default function ReviewsPage() {
  const [rows, setRows] = useState<Review[]>(seed);

  const columns: DataColumn<Review>[] = [
    {
      key: "product",
      header: "Produk / ulasan",
      render: (row) => (
        <div className="max-w-md">
          <p className="text-[0.68rem] font-medium text-fg">{row.product}</p>
          <p className="mt-1 line-clamp-2 text-[0.62rem] text-fg-muted">&ldquo;{row.comment}&rdquo;</p>
        </div>
      ),
    },
    { key: "user", header: "Pengguna", hideOnMobile: true, render: (row) => <span className="text-[0.65rem]">{row.user}</span> },
    { key: "rating", header: "Rating", sortValue: (row) => row.rating, render: (row) => <Rating value={row.rating} /> },
    { key: "date", header: "Tanggal", hideOnMobile: true, sortValue: (row) => row.date, render: (row) => <span className="font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(row.date)}</span> },
    { key: "status", header: "Status", render: (row) => <Badge tone={row.status === "published" ? "success" : row.status === "pending" ? "warning" : "danger"}>{row.status}</Badge> },
    {
      key: "actions",
      header: "",
      render: (row) => (
        <div className="flex justify-end gap-1.5">
          <button
            type="button"
            aria-label="Setujui ulasan"
            onClick={() => { setRows((prev) => prev.map((item) => (item.id === row.id ? { ...item, status: "published" } : item))); toast.success("Ulasan dipublikasikan"); }}
            className="grid size-7 place-items-center rounded-md border border-success/25 text-success hover:bg-success/10"
          >
            <Check className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Tolak ulasan"
            onClick={() => { setRows((prev) => prev.map((item) => (item.id === row.id ? { ...item, status: "rejected" } : item))); toast.success("Ulasan ditolak"); }}
            className="grid size-7 place-items-center rounded-md border border-danger/25 text-danger hover:bg-danger/10"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Katalog"
        title="Reviews"
        description="Moderasi ulasan produk agar tetap jujur dan membantu calon pembeli."
        actions={<Badge tone="warning">{rows.filter((row) => row.status === "pending").length} menunggu</Badge>}
      />
      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        {[
          { label: "Total ulasan", value: rows.length },
          { label: "Published", value: rows.filter((row) => row.status === "published").length },
          { label: "Pending", value: rows.filter((row) => row.status === "pending").length },
          { label: "Rata-rata", value: (rows.reduce((sum, row) => sum + row.rating, 0) / Math.max(rows.length, 1)).toFixed(1) },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-line bg-surface-2/50 px-4 py-3">
            <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">{stat.label}</p>
            <p className="mt-1 flex items-center gap-1.5 font-display text-xl font-bold text-fg">
              {stat.value}
              {stat.label === "Rata-rata" ? <Star className="size-3.5 fill-gold-400 text-gold-400" /> : null}
            </p>
          </div>
        ))}
      </div>
      <DataTable
        rows={rows}
        columns={columns}
        searchKeys={["product", "user", "comment"]}
        filters={[{ key: "status", label: "Status", options: [{ value: "published", label: "Published" }, { value: "pending", label: "Pending" }, { value: "rejected", label: "Rejected" }] }]}
        emptyTitle="Tidak ada ulasan"
        bulkActions={[{
          label: "Publikasikan",
          onClick: (ids) => { setRows((prev) => prev.map((row) => (ids.includes(row.id) ? { ...row, status: "published" } : row))); toast.success(`${ids.length} ulasan dipublikasikan`); },
        }]}
      />
      <p className="mt-3 font-mono text-[0.55rem] text-fg-subtle">Ulasan yang ditolak tidak akan tampil di halaman produk.</p>
    </div>
  );
}
