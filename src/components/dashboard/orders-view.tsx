"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, MoreHorizontal, ReceiptText, RotateCcw, Send } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { DataTable, type DataColumn } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from "@/components/ui/dropdown";
import { formatIDR, formatShortDate } from "@/lib/format";
import { useUIStore } from "@/stores/ui";
import type { Invoice, Order } from "@/types";
import { cn } from "@/lib/utils";

export function OrdersView({ orders, invoices }: { orders: Order[]; invoices: Invoice[] }) {
  const [selected, setSelected] = useState<Order | null>(null);
  const [tab, setTab] = useState<"orders" | "invoices">("orders");
  const role = useUIStore((state) => state.role);
  const isClient = role === "client";

  const orderColumns: DataColumn<Order>[] = [
    {
      key: "code",
      header: "Kode",
      sortValue: (row) => row.code,
      render: (row) => <span className="font-mono text-[0.65rem] text-gold-300">{row.code}</span>,
    },
    {
      key: "client",
      header: "Client",
      sortValue: (row) => row.client,
      render: (row) => (
        <div>
          <p className="text-[0.68rem] text-fg">{row.client}</p>
          <p className="font-mono text-[0.52rem] text-fg-subtle">{row.email}</p>
        </div>
      ),
    },
    {
      key: "items",
      header: "Produk",
      hideOnMobile: true,
      render: (row) => <span className="line-clamp-1 max-w-52 text-[0.65rem]">{row.items[0]?.name}</span>,
    },
    {
      key: "total",
      header: "Total",
      sortValue: (row) => row.total,
      render: (row) => <span className="font-mono text-[0.65rem] text-fg">{formatIDR(row.total)}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge type="order" status={row.status} />,
    },
    {
      key: "createdAt",
      header: "Tanggal",
      hideOnMobile: true,
      sortValue: (row) => row.createdAt,
      render: (row) => <span className="font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(row.createdAt)}</span>,
    },
    {
      key: "actions",
      header: "",
      className: "w-10",
      render: (row) => (
        <Dropdown
          trigger={
            <button type="button" aria-label={`Aksi ${row.code}`} className="grid size-7 place-items-center rounded-md text-fg-subtle hover:bg-elevated hover:text-fg">
              <MoreHorizontal className="size-4" />
            </button>
          }
        >
          <DropdownLabel>{row.code}</DropdownLabel>
          <DropdownItem onClick={() => setSelected(row)}><ReceiptText className="size-3.5" /> Lihat detail</DropdownItem>
          <DropdownItem onClick={() => toast.success("Invoice dikirim ulang", { description: row.email })}><Send className="size-3.5" /> Kirim invoice</DropdownItem>
          <DropdownSeparator />
          <DropdownItem danger onClick={() => toast.success("Refund diproses (demo)")}><RotateCcw className="size-3.5" /> Proses refund</DropdownItem>
        </Dropdown>
      ),
    },
  ];

  const invoiceColumns: DataColumn<Invoice>[] = [
    { key: "id", header: "Invoice", sortValue: (row) => row.id, render: (row) => <span className="font-mono text-[0.65rem] text-gold-300">{row.id}</span> },
    { key: "orderCode", header: "Order", hideOnMobile: true, render: (row) => <span className="font-mono text-[0.6rem]">{row.orderCode}</span> },
    { key: "client", header: "Client", render: (row) => <span className="text-[0.68rem]">{row.client}</span> },
    { key: "amount", header: "Nominal", sortValue: (row) => row.amount, render: (row) => <span className="font-mono text-[0.65rem]">{formatIDR(row.amount)}</span> },
    { key: "status", header: "Status", render: (row) => <Badge tone={row.status === "paid" ? "success" : "warning"}>{row.status === "paid" ? "Dibayar" : "Belum dibayar"}</Badge> },
    { key: "issuedAt", header: "Terbit", hideOnMobile: true, render: (row) => <span className="font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(row.issuedAt)}</span> },
    {
      key: "actions",
      header: "",
      className: "w-10",
      render: () => (
        <button type="button" onClick={() => toast.success("Invoice diunduh (demo)")} aria-label="Unduh invoice" className="grid size-7 place-items-center text-fg-subtle hover:text-gold-300">
          <Download className="size-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Transaksi"
        title={isClient ? "Orders & Invoices" : "Orders"}
        description={isClient ? "Riwayat pembelian, unduhan invoice, dan status pembayaran." : "Pantau pesanan, verifikasi pembayaran, dan tindak lanjuti kendala."}
        actions={
          <Button variant="outline" size="sm" onClick={() => toast.success("Export order disiapkan (demo)")}>
            <Download className="size-3.5" /> Export CSV
          </Button>
        }
      />
      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        {[
          { label: "Total order", value: orders.length },
          { label: "Selesai", value: orders.filter((order) => order.status === "completed").length },
          { label: "Menunggu", value: orders.filter((order) => order.status === "pending").length },
          { label: "Revenue", value: formatIDR(orders.reduce((sum, order) => sum + order.total, 0)) },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-line bg-surface-2/50 px-4 py-3">
            <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">{stat.label}</p>
            <p className="mt-1 truncate font-display text-lg font-bold text-fg">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 inline-flex rounded-lg border border-line bg-surface-2/50 p-1">
        {[
          { id: "orders" as const, label: "Orders" },
          { id: "invoices" as const, label: "Invoices" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "rounded-md px-3 py-1.5 text-[0.68rem] transition-colors",
              tab === item.id ? "bg-elevated text-fg" : "text-fg-subtle hover:text-fg",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "orders" ? (
        <DataTable
          rows={orders}
          columns={orderColumns}
          searchKeys={["code", "client", "email"]}
          filters={[
            { key: "status", label: "Status", options: [{ value: "paid", label: "Dibayar" }, { value: "pending", label: "Menunggu" }, { value: "completed", label: "Selesai" }, { value: "refunded", label: "Refund" }, { value: "cancelled", label: "Batal" }] },
            { key: "paymentMethod", label: "Pembayaran", options: [{ value: "QRIS", label: "QRIS" }, { value: "Virtual Account", label: "Virtual Account" }, { value: "E-Wallet", label: "E-Wallet" }, { value: "Transfer Bank", label: "Transfer Bank" }] },
          ]}
          onRowClick={setSelected}
          emptyTitle="Tidak ada order"
        />
      ) : (
        <DataTable rows={invoices} columns={invoiceColumns} searchKeys={["id", "orderCode", "client"]} emptyTitle="Belum ada invoice" />
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)} title={selected?.code} description={selected ? `${selected.client} · ${formatShortDate(selected.createdAt)}` : undefined}>
        {selected ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-line bg-surface p-4">
              <div>
                <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">Total pembayaran</p>
                <p className="mt-1 font-mono text-xl font-bold text-gold-300">{formatIDR(selected.total)}</p>
              </div>
              <StatusBadge type="order" status={selected.status} />
            </div>
            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">Item</p>
              <ul className="mt-2 divide-y divide-line rounded-xl border border-line">
                {selected.items.map((item) => (
                  <li key={item.productId} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div>
                      <p className="text-xs text-fg">{item.name}</p>
                      <p className="font-mono text-[0.55rem] text-fg-subtle">Lisensi {item.license}</p>
                    </div>
                    <span className="font-mono text-[0.65rem] text-fg">{formatIDR(item.price)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <dl className="grid grid-cols-2 gap-2 text-xs">
              {[
                ["Email", selected.email],
                ["Metode", selected.paymentMethod],
                ["Tanggal", formatShortDate(selected.createdAt)],
                ["Order ID", selected.id],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-line bg-surface px-3 py-2">
                  <dt className="font-mono text-[0.52rem] uppercase tracking-wider text-fg-subtle">{label}</dt>
                  <dd className="mt-0.5 truncate text-[0.68rem] text-fg">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex justify-end gap-2 border-t border-line pt-4">
              <Link href="/contact" className={buttonVariants({ variant: "outline", size: "sm" })}>Hubungi client</Link>
              <Button size="sm" onClick={() => toast.success("Status order diperbarui (demo)")}>Tandai selesai</Button>
            </div>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
