"use client";

import { Banknote, Clock, Download, TrendingUp, Wallet } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Panel } from "@/components/dashboard/panel";
import { OrdersChart } from "@/components/dashboard/revenue-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatIDR } from "@/lib/format";
import type { RevenuePoint } from "@/types";

const payouts = [
  { id: "PAY-2026-11", period: "November 2026", amount: 1_712_000, status: "paid", date: "5 Des 2026" },
  { id: "PAY-2026-10", period: "Oktober 2026", amount: 1_586_000, status: "paid", date: "5 Nov 2026" },
  { id: "PAY-2026-09", period: "September 2026", amount: 1_430_000, status: "paid", date: "5 Okt 2026" },
  { id: "PAY-2026-12", period: "Desember 2026", amount: 1_859_000, status: "pending", date: "5 Jan 2027" },
];

const timesheet = [
  { project: "EXC-PRJ-001 · Sistem Kasir", hours: 12.5, billable: true },
  { project: "EXC-PRJ-004 · Portal Klien", hours: 8, billable: true },
  { project: "EXC-PRJ-013 · Dashboard BUMDes", hours: 5.5, billable: true },
  { project: "Internal · Dokumentasi", hours: 2, billable: false },
];

export function EarningsView({ revenue }: { revenue: RevenuePoint[] }) {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Workspace staff"
        title="Earnings & Payout"
        description="Rincian penghasilan, payout, dan alokasi waktu kerja kamu."
        actions={<Button variant="outline" size="sm" onClick={() => toast.success("Statement diunduh (demo)")}><Download className="size-3.5" /> Statement</Button>}
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Earnings bulan ini" value={formatIDR(1_859_000)} trend={8} hint="vs November" icon={TrendingUp} />
        <StatCard label="Total tahun ini" value={formatIDR(18_640_000)} hint="12 payout" icon={Wallet} />
        <StatCard label="Payout berikutnya" value={formatIDR(1_859_000)} hint="5 Jan 2027" icon={Banknote} />
        <StatCard label="Jam tercatat" value="26 / 30" hint="minggu ini" icon={Clock} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Tren earnings" description="6 bulan terakhir">
          <OrdersChart data={revenue.slice(-6).map((point) => ({ ...point, orders: Math.round(point.revenue / 3_500_000) }))} />
        </Panel>
        <Panel title="Payout history" description="Riwayat pembayaran tim" bodyClassName="p-0">
          <ul className="divide-y divide-line/60">
            {payouts.map((payout) => (
              <li key={payout.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <p className="text-[0.68rem] text-fg">{payout.period}</p>
                  <p className="font-mono text-[0.52rem] text-fg-subtle">{payout.id} · {payout.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[0.65rem] text-gold-300">{formatIDR(payout.amount)}</p>
                  <Badge tone={payout.status === "paid" ? "success" : "warning"}>{payout.status === "paid" ? "Dibayar" : "Diproses"}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Timesheet minggu ini" description="Alokasi jam per project" bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead>
              <tr className="border-b border-line bg-surface/60 text-[0.55rem] uppercase tracking-wider text-fg-subtle">
                <th className="px-4 py-2.5 font-normal">Project</th>
                <th className="px-4 py-2.5 font-normal">Jam</th>
                <th className="px-4 py-2.5 font-normal">Billable</th>
                <th className="px-4 py-2.5 text-right font-normal">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {timesheet.map((entry) => (
                <tr key={entry.project} className="border-b border-line/50 last:border-0">
                  <td className="px-4 py-3 text-fg">{entry.project}</td>
                  <td className="px-4 py-3 font-mono text-[0.62rem]">{entry.hours}j</td>
                  <td className="px-4 py-3"><Badge tone={entry.billable ? "success" : "neutral"}>{entry.billable ? "Ya" : "Tidak"}</Badge></td>
                  <td className="px-4 py-3 text-right"><button type="button" onClick={() => toast.info("Edit timesheet")} className="text-[0.6rem] text-gold-400 hover:text-gold-300">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
