"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle2, Download, FileUp, MessageSquare, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { DataTable, type DataColumn } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { formatIDR, formatShortDate } from "@/lib/format";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectsView({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  const columns: DataColumn<Project>[] = [
    {
      key: "title",
      header: "Project",
      sortValue: (row) => row.title,
      render: (row) => (
        <div>
          <p className="text-[0.7rem] font-medium text-fg">{row.title}</p>
          <p className="font-mono text-[0.52rem] text-fg-subtle">{row.code} · {row.client}</p>
        </div>
      ),
    },
    { key: "service", header: "Layanan", hideOnMobile: true, render: (row) => <span className="text-[0.64rem]">{row.service}</span> },
    {
      key: "progress",
      header: "Progres",
      sortValue: (row) => row.progress,
      render: (row) => (
        <div className="w-24">
          <div className="flex items-center justify-between gap-2 font-mono text-[0.55rem]">
            <span className="text-fg-muted">{row.progress}%</span>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-elevated">
            <div className="h-full rounded-full gold-gradient" style={{ width: `${row.progress}%` }} />
          </div>
        </div>
      ),
    },
    { key: "status", header: "Status", render: (row) => <StatusBadge type="project" status={row.status} /> },
    { key: "deadline", header: "Deadline", hideOnMobile: true, sortValue: (row) => row.deadline, render: (row) => <span className="font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(row.deadline)}</span> },
    { key: "budget", header: "Budget", hideOnMobile: true, sortValue: (row) => row.budget, render: (row) => <span className="font-mono text-[0.62rem]">{formatIDR(row.budget)}</span> },
    {
      key: "actions",
      header: "",
      className: "w-10",
      render: (row) => (
        <Dropdown trigger={<button type="button" aria-label="Aksi project" className="grid size-7 place-items-center rounded-md text-fg-subtle hover:bg-elevated hover:text-fg"><MoreHorizontal className="size-4" /></button>}>
          <DropdownItem onClick={() => setSelected(row)}><CalendarDays className="size-3.5" /> Detail project</DropdownItem>
          <DropdownItem onClick={() => toast.info("Assign staff", { description: "Pilih anggota tim untuk project ini." })}><MessageSquare className="size-3.5" /> Assign staff</DropdownItem>
          <DropdownSeparator />
          <DropdownItem onClick={() => toast.success("Deliverable diunggah (demo)")}><FileUp className="size-3.5" /> Unggah deliverable</DropdownItem>
        </Dropdown>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Operasional"
        title="Projects"
        description="Pantau progres, milestone, dan deliverable setiap project layanan."
        actions={<Badge tone="gold">{projects.filter((project) => project.status === "in_progress").length} berjalan</Badge>}
      />
      <DataTable
        rows={projects}
        columns={columns}
        searchKeys={["title", "code", "client"]}
        filters={[
          { key: "status", label: "Status", options: [{ value: "in_progress", label: "Berjalan" }, { value: "review", label: "Review" }, { value: "completed", label: "Selesai" }, { value: "scoping", label: "Scoping" }, { value: "on_hold", label: "Ditahan" }] },
          { key: "service", label: "Layanan", options: [{ value: "Project Development", label: "Project Development" }, { value: "UI/UX Design", label: "UI/UX Design" }, { value: "Pendampingan Project & Karya Ilmiah", label: "Pendampingan" }] },
        ]}
        onRowClick={setSelected}
        emptyTitle="Belum ada project"
      />

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)} title={selected?.title} description={selected ? `${selected.code} · ${selected.client}` : undefined}>
        {selected ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge type="project" status={selected.status} />
              <Badge tone="outline">{selected.service}</Badge>
              <span className="ml-auto font-mono text-[0.6rem] text-fg-subtle">{selected.progress}% selesai</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
              <div className="h-full rounded-full gold-gradient" style={{ width: `${selected.progress}%` }} />
            </div>
            <dl className="grid grid-cols-2 gap-2">
              {[
                ["Budget", formatIDR(selected.budget)],
                ["Deadline", formatShortDate(selected.deadline)],
                ["Staff", selected.staff.join(", ")],
                ["Mulai", formatShortDate(selected.createdAt)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-line bg-surface px-3 py-2">
                  <dt className="font-mono text-[0.52rem] uppercase tracking-wider text-fg-subtle">{label}</dt>
                  <dd className="mt-0.5 text-[0.68rem] text-fg">{value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 className="font-display text-xs font-semibold text-fg">Milestone</h3>
              <ol className="mt-3 space-y-3">
                {selected.milestones.map((milestone) => (
                  <li key={milestone.id} className="flex items-start gap-2.5">
                    <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border", milestone.status === "completed" ? "border-success/40 bg-success/10 text-success" : milestone.status === "active" ? "border-gold-500/50 bg-gold-500/10 text-gold-300" : "border-line text-fg-subtle")}>
                      {milestone.status === "completed" ? <CheckCircle2 className="size-3" /> : <span className="size-1.5 rounded-full bg-current" />}
                    </span>
                    <div className="flex-1">
                      <p className="text-[0.7rem] text-fg">{milestone.title}</p>
                      <p className="font-mono text-[0.55rem] text-fg-subtle">{milestone.status} · {formatShortDate(milestone.dueDate)}{milestone.amount ? ` · ${formatIDR(milestone.amount)}` : ""}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-display text-xs font-semibold text-fg">Brief & file</h3>
              <p className="mt-1.5 text-[0.68rem] leading-relaxed text-fg-muted">{selected.description}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {["brief-final.pdf", "aset-logo.zip", "design-v2.fig"].map((file) => (
                  <button key={file} type="button" onClick={() => toast.success(`Mengunduh ${file} (demo)`)} className="inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-1 font-mono text-[0.58rem] text-fg-muted hover:text-gold-300">
                    <Download className="size-3" /> {file}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-line pt-4">
              <Button variant="outline" size="sm" onClick={() => toast.info("Membuka thread project")}><MessageSquare className="size-3.5" /> Diskusi</Button>
              <Button size="sm" onClick={() => toast.success("Status project diperbarui (demo)")}>Update status</Button>
            </div>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
