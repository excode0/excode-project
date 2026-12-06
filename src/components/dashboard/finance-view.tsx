"use client";

import { ArrowUpRight, Banknote, Download, Plus, TrendingUp, Wallet } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Panel } from "@/components/dashboard/panel";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatIDR, formatShortDate } from "@/lib/format";
import type { FinanceSummary, RevenuePoint } from "@/types";

export function FinanceView({ finance, revenue }: { finance: FinanceSummary; revenue: RevenuePoint[] }) {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Keuangan"
        title="Finance"
        description="Revenue, payout tim, dan pengeluaran operasional dalam satu tampilan."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("Laporan bulanan disiapkan (demo)")}>
              <Download className="size-3.5" /> Laporan
            </Button>
            <Button size="sm" onClick={() => toast.info("Form pengeluaran")}>
              <Plus className="size-3.5" /> Catat pengeluaran
            </Button>
          </>
        }
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Gross revenue" value={formatIDR(finance.grossRevenue)} trend={7} hint="Desember 2026" icon={TrendingUp} />
        <StatCard label="Net profit" value={formatIDR(finance.netProfit)} trend={4} hint="setelah biaya" icon={Wallet} />
        <StatCard label="Pending payout" value={formatIDR(finance.pendingPayouts)} hint="4 anggota tim" icon={Banknote} />
        <StatCard label="Total expense" value={formatIDR(finance.expenses)} hint="bulan berjalan" icon={ArrowUpRight} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Panel title="Revenue" description="Perbandingan pendapatan 12 bulan terakhir" action={<Badge tone="success">+7% MoM</Badge>}>
          <RevenueChart data={revenue} />
        </Panel>
        <Panel title="Revenue split" description="Pembagian hasil per anggota tim">
          <ul className="space-y-3.5">
            {finance.payoutSplits.map((member) => (
              <li key={member.name}>
                <div className="flex items-center gap-2.5">
                  <Avatar initials={member.name.split(" ").map((part) => part[0]).join("")} size="xs" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[0.68rem] text-fg">{member.name}</p>
                      <span className="font-mono text-[0.6rem] text-gold-300">{formatIDR(member.amount)}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-elevated">
                        <div className="h-full rounded-full gold-gradient" style={{ width: `${member.share}%` }} />
                      </div>
                      <span className="font-mono text-[0.52rem] text-fg-subtle">{member.share}%</span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Button size="sm" variant="outline" className="mt-4 w-full" onClick={() => toast.success("Payout dijadwalkan (demo)")}>
            Proses payout bulan ini
          </Button>
        </Panel>
      </div>

      <Panel title="Pengeluaran terbaru" description="Biaya operasional dan infrastruktur" bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead>
              <tr className="border-b border-line bg-surface/60 text-[0.55rem] uppercase tracking-wider text-fg-subtle">
                <th className="px-4 py-2.5 font-normal">Keterangan</th>
                <th className="px-4 py-2.5 font-normal">Kategori</th>
                <th className="px-4 py-2.5 font-normal">Tanggal</th>
                <th className="px-4 py-2.5 text-right font-normal">Nominal</th>
              </tr>
            </thead>
            <tbody>
              {finance.expensesList.map((expense) => (
                <tr key={expense.id} className="border-b border-line/50 last:border-0">
                  <td className="px-4 py-3 text-fg">{expense.label}</td>
                  <td className="px-4 py-3"><Badge tone="outline">{expense.category}</Badge></td>
                  <td className="px-4 py-3 font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(expense.date)}</td>
                  <td className="px-4 py-3 text-right font-mono text-[0.65rem] text-fg">{formatIDR(expense.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
