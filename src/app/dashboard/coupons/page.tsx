"use client";

import { useState } from "react";
import { BadgePercent, Copy, Loader2, MoreHorizontal, Pause, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { DataTable, type DataColumn } from "@/components/dashboard/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input, Field, Select } from "@/components/ui/input";
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from "@/components/ui/dropdown";
import { formatIDR, formatShortDate } from "@/lib/format";
import { coupons as seed } from "@/mocks/dashboard";
import type { Coupon } from "@/types";

export default function CouponsPage() {
  const [rows, setRows] = useState<Coupon[]>(seed);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState({ code: "", type: "percentage" as Coupon["type"], value: 10, limit: 100, expiry: "2026-12-31" });

  const columns: DataColumn<Coupon>[] = [
    {
      key: "code",
      header: "Kode",
      sortValue: (row) => row.code,
      render: (row) => (
        <div className="flex items-center gap-2">
          <span className="rounded-md border border-gold-500/30 bg-gold-500/10 px-2 py-1 font-mono text-[0.62rem] font-semibold text-gold-300">{row.code}</span>
          <button
            type="button"
            aria-label={`Salin ${row.code}`}
            onClick={() => { navigator.clipboard.writeText(row.code); toast.success("Kode disalin"); }}
            className="text-fg-subtle hover:text-gold-300"
          >
            <Copy className="size-3" />
          </button>
        </div>
      ),
    },
    { key: "description", header: "Deskripsi", hideOnMobile: true, render: (row) => <span className="line-clamp-1 max-w-64 text-[0.65rem]">{row.description}</span> },
    { key: "value", header: "Nilai", sortValue: (row) => row.value, render: (row) => <span className="font-mono text-[0.65rem]">{row.type === "percentage" ? `${row.value}%` : formatIDR(row.value)}</span> },
    { key: "usage", header: "Pemakaian", sortValue: (row) => row.usage, render: (row) => (
      <div className="w-24">
        <p className="font-mono text-[0.55rem] text-fg-muted">{row.usage}/{row.limit}</p>
        <div className="mt-1 h-1 overflow-hidden rounded-full bg-elevated">
          <div className="h-full rounded-full gold-gradient" style={{ width: `${Math.min(100, (row.usage / row.limit) * 100)}%` }} />
        </div>
      </div>
    ) },
    { key: "status", header: "Status", render: (row) => <Badge tone={row.status === "active" ? "success" : row.status === "scheduled" ? "info" : "neutral"}>{row.status}</Badge> },
    { key: "expiry", header: "Berakhir", hideOnMobile: true, render: (row) => <span className="font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(row.expiry)}</span> },
    {
      key: "actions",
      header: "",
      className: "w-10",
      render: (row) => (
        <Dropdown trigger={<button type="button" aria-label="Aksi kupon" className="grid size-7 place-items-center rounded-md text-fg-subtle hover:bg-elevated hover:text-fg"><MoreHorizontal className="size-4" /></button>}>
          <DropdownLabel>{row.code}</DropdownLabel>
          <DropdownItem onClick={() => toast.success("Kupon diaktifkan")}><BadgePercent className="size-3.5" /> Aktifkan</DropdownItem>
          <DropdownItem onClick={() => setRows((prev) => prev.map((item) => (item.id === row.id ? { ...item, status: "expired" } : item)))}><Pause className="size-3.5" /> Nonaktifkan</DropdownItem>
          <DropdownSeparator />
          <DropdownItem danger onClick={() => { setRows((prev) => prev.filter((item) => item.id !== row.id)); toast.success("Kupon dihapus"); }}><Trash2 className="size-3.5" /> Hapus</DropdownItem>
        </Dropdown>
      ),
    },
  ];

  async function createCoupon() {
    if (!draft.code.trim()) {
      toast.error("Kode kupon wajib diisi");
      return;
    }
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setRows((prev) => [{
      id: `CPN-${prev.length + 1}`,
      code: draft.code.toUpperCase(),
      description: draft.type === "percentage" ? `Diskon ${draft.value}%` : `Potongan ${formatIDR(draft.value)}`,
      type: draft.type,
      value: Number(draft.value),
      usage: 0,
      limit: Number(draft.limit),
      status: "active",
      expiry: draft.expiry,
    }, ...prev]);
    setSaving(false);
    setOpen(false);
    setDraft({ code: "", type: "percentage", value: 10, limit: 100, expiry: "2026-12-31" });
    toast.success("Kupon dibuat");
  }

  return (
    <div>
      <PageHeader
        eyebrow="Marketing"
        title="Coupons"
        description="Buat dan pantau kode promo untuk aset digital maupun layanan."
        actions={<Button size="sm" onClick={() => setOpen(true)}><Plus className="size-3.5" /> Buat kupon</Button>}
      />
      <DataTable
        rows={rows}
        columns={columns}
        searchKeys={["code", "description"]}
        filters={[{ key: "status", label: "Status", options: [{ value: "active", label: "Aktif" }, { value: "scheduled", label: "Terjadwal" }, { value: "expired", label: "Berakhir" }] }]}
        emptyTitle="Tidak ada kupon"
      />
      <Dialog open={open} onOpenChange={setOpen} title="Buat kupon" description="Kupon langsung aktif setelah dibuat.">
        <div className="space-y-4">
          <Field label="Kode kupon" htmlFor="coupon-code" required>
            <Input id="coupon-code" value={draft.code} onChange={(event) => setDraft({ ...draft, code: event.target.value.toUpperCase() })} placeholder="EXCODE10" />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Tipe" htmlFor="coupon-type" required>
              <Select id="coupon-type" value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value as Coupon["type"] })}>
                <option value="percentage">Persentase</option>
                <option value="fixed">Nominal tetap</option>
              </Select>
            </Field>
            <Field label="Nilai" htmlFor="coupon-value" required>
              <Input id="coupon-value" type="number" value={draft.value} onChange={(event) => setDraft({ ...draft, value: Number(event.target.value) })} />
            </Field>
            <Field label="Kuota" htmlFor="coupon-limit" required>
              <Input id="coupon-limit" type="number" value={draft.limit} onChange={(event) => setDraft({ ...draft, limit: Number(event.target.value) })} />
            </Field>
            <Field label="Berlaku sampai" htmlFor="coupon-expiry" required>
              <Input id="coupon-expiry" type="date" value={draft.expiry} onChange={(event) => setDraft({ ...draft, expiry: event.target.value })} />
            </Field>
          </div>
          <div className="flex justify-end gap-2 border-t border-line pt-4">
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Batal</Button>
            <Button size="sm" onClick={createCoupon} disabled={saving}>
              {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Plus className="size-3.5" />}
              {saving ? "Menyimpan..." : "Buat kupon"}
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
