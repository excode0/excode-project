"use client";

import { Activity, Download, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { DataTable, type DataColumn } from "@/components/dashboard/data-table";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatShortDate } from "@/lib/format";
import type { AuditLog } from "@/types";

export function AuditView({ logs }: { logs: AuditLog[] }) {
  const columns: DataColumn<AuditLog>[] = [
    {
      key: "actor",
      header: "Aktor",
      sortValue: (row) => row.actor,
      render: (row) => (
        <div className="flex items-center gap-2">
          <Avatar initials={row.actor.split(" ").map((part) => part[0]).join("").slice(0, 2)} size="xs" />
          <span className="text-[0.68rem] text-fg">{row.actor}</span>
        </div>
      ),
    },
    { key: "action", header: "Aksi", sortValue: (row) => row.action, render: (row) => <span className="text-[0.65rem]">{row.action}</span> },
    { key: "target", header: "Target", hideOnMobile: true, render: (row) => <span className="font-mono text-[0.58rem] text-fg-subtle">{row.target}</span> },
    { key: "ip", header: "IP", hideOnMobile: true, render: (row) => <span className="font-mono text-[0.55rem] text-fg-subtle">{row.ip}</span> },
    {
      key: "createdAt",
      header: "Waktu",
      sortValue: (row) => row.createdAt,
      render: (row) => (
        <span className="font-mono text-[0.55rem] text-fg-subtle">
          {formatShortDate(row.createdAt)} · {new Date(row.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Keamanan"
        title="Audit Log"
        description="Rekam jejak aksi penting di dashboard untuk transparansi dan investigasi."
        actions={
          <Button variant="outline" size="sm" onClick={() => toast.success("Audit log diekspor (demo)")}>
            <Download className="size-3.5" /> Export
          </Button>
        }
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <Badge tone="gold"><ShieldCheck className="size-3" /> {logs.length} event tercatat</Badge>
        <Badge tone="success">Retensi 90 hari</Badge>
        <Badge tone="outline"><Activity className="size-3" /> Real-time</Badge>
      </div>
      <DataTable
        rows={logs}
        columns={columns}
        searchKeys={["actor", "action", "target"]}
        filters={[
          {
            key: "actor",
            label: "Aktor",
            options: [...new Set(logs.map((log) => log.actor))].map((actor) => ({ value: actor, label: actor })),
          },
        ]}
        emptyTitle="Belum ada aktivitas"
      />
      <p className="mt-3 font-mono text-[0.55rem] text-fg-subtle">Log ditulis otomatis oleh service layer. Pada produksi, gunakan penyimpanan append-only.</p>
    </div>
  );
}
