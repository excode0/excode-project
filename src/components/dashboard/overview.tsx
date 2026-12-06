"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  FolderKanban,
  Library,
  ListChecks,
  ReceiptText,
  ShoppingBag,
  Ticket as TicketIcon,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { RevenueChart, OrdersChart } from "@/components/dashboard/revenue-chart";
import { useUIStore } from "@/stores/ui";
import { ROLE_LABELS } from "@/lib/rbac";
import { formatCompact, formatIDR, formatShortDate } from "@/lib/format";
import type {
  AuditLog,
  LibraryItem,
  Order,
  Project,
  RevenuePoint,
  Task,
  Ticket,
} from "@/types";
import { cn } from "@/lib/utils";

function CardShell({ title, action, children, className }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-line bg-surface-2/60", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <h2 className="font-display text-sm font-semibold text-fg">{title}</h2>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

function EmptyHint({ children }: { children: React.ReactNode }) {
  return <p className="rounded-lg border border-dashed border-line px-3 py-6 text-center text-xs text-fg-subtle">{children}</p>;
}

export function DashboardOverview({
  revenue,
  orders,
  projects,
  tasks,
  library,
  tickets,
  audit,
}: {
  revenue: RevenuePoint[];
  orders: Order[];
  projects: Project[];
  tasks: Task[];
  library: LibraryItem[];
  tickets: Ticket[];
  audit: AuditLog[];
}) {
  const role = useUIStore((state) => state.role);
  const label = ROLE_LABELS[role];

  const pendingOrders = orders.filter((order) => order.status === "pending" || order.status === "processing");
  const activeProjects = projects.filter((project) => ["in_progress", "review", "scoping"].includes(project.status));
  const openTickets = tickets.filter((ticket) => ticket.status === "open" || ticket.status === "pending");
  const latestRevenue = revenue[revenue.length - 1]?.revenue ?? 0;
  const prevRevenue = revenue[revenue.length - 2]?.revenue ?? 0;
  const growth = prevRevenue ? Math.round(((latestRevenue - prevRevenue) / prevRevenue) * 100) : 0;

  const topProducts = Object.values(
    orders.reduce<Record<string, { name: string; count: number; revenue: number }>>((acc, order) => {
      order.items.forEach((item) => {
        acc[item.name] = acc[item.name] ?? { name: item.name, count: 0, revenue: 0 };
        acc[item.name].count += 1;
        acc[item.name].revenue += item.price;
      });
      return acc;
    }, {}),
  )
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const myTasks = tasks.filter((task) =>
    role === "admin" ? true : task.assignee.split(" ")[0] === "Bagas",
  );
  const staffProjects = projects.slice(0, 3);
  const clientProject = projects[0];
  const latestOrders = orders.slice(0, 6);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${label} workspace`}
        title={`Selamat datang, ${role === "client" ? "Dinda" : role === "staff" ? "Bagas" : "Naufal"}`}
        description={
          role === "super_admin"
            ? "Ringkasan performa bisnis, operasional, dan kesehatan project hari ini."
            : role === "admin"
              ? "Pantau operasional harian: order, request layanan, dan konten katalog."
              : role === "staff"
                ? "Fokus pada task yang sedang berjalan dan progres project yang kamu pegang."
                : "Lihat project aktif, aset yang kamu miliki, dan status order terbaru."
        }
        actions={
          <>
            <span className="hidden items-center gap-1.5 rounded-lg border border-line bg-surface-2/60 px-3 py-2 font-mono text-[0.6rem] text-fg-muted sm:flex">
              <Clock className="size-3 text-gold-500" /> 6 Des 2026 · 10:24 WIB
            </span>
            <Link
              href={role === "client" ? "/collection" : role === "staff" ? "/dashboard/tasks" : "/dashboard/orders"}
              className={buttonVariants({ size: "sm" })}
            >
              {role === "client" ? "Jelajahi aset" : role === "staff" ? "Buka board" : "Lihat order"}
              <ArrowUpRight className="size-3.5" />
            </Link>
          </>
        }
      />

      {role === "super_admin" || role === "admin" ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Revenue bulan ini" value={formatIDR(latestRevenue)} hint="vs bulan lalu" trend={growth} icon={TrendingUp} />
            <StatCard label="Order masuk" value={String(orders.length)} hint={`${pendingOrders.length} butuh tindakan`} trend={12} icon={ShoppingBag} />
            <StatCard label="Project aktif" value={String(activeProjects.length)} hint={`dari ${projects.length} total`} icon={FolderKanban} />
            <StatCard label="Tiket terbuka" value={String(openTickets.length)} hint="rata-rata respons 2 jam" icon={TicketIcon} />
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
            <CardShell
              title="Revenue & pertumbuhan"
              action={<Badge tone="gold">12 bulan</Badge>}
            >
              <RevenueChart data={revenue} />
              <div className="mt-2 flex flex-wrap items-center gap-4 border-t border-line pt-3 text-[0.62rem] text-fg-muted">
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-gold-400" /> Revenue</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-cream-100/60" /> Order</span>
                <span className="ml-auto font-mono text-fg-subtle">Total tahun ini {formatIDR(revenue.reduce((sum, point) => sum + point.revenue, 0))}</span>
              </div>
            </CardShell>

            <CardShell title="Produk terlaris" action={<Link href="/dashboard/products" className="text-[0.65rem] text-gold-400 hover:text-gold-300">Semua</Link>}>
              <ul className="space-y-3">
                {topProducts.map((product, index) => (
                  <li key={product.name}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="grid size-6 shrink-0 place-items-center rounded-md border border-line font-mono text-[0.55rem] text-fg-subtle">
                          0{index + 1}
                        </span>
                        <p className="truncate text-[0.7rem] text-fg">{product.name}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[0.62rem] text-fg-muted">{product.count}×</span>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-elevated">
                      <div className="h-full rounded-full gold-gradient" style={{ width: `${Math.min(100, (product.revenue / (topProducts[0]?.revenue || 1)) * 100)}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </CardShell>
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            <CardShell
              title="Service pipeline"
              action={<Link href="/dashboard/projects" className="text-[0.65rem] text-gold-400 hover:text-gold-300">Detail</Link>}
              className="xl:col-span-1"
            >
              <div className="space-y-2">
                {[
                  { label: "Brief", value: projects.filter((p) => p.status === "brief").length },
                  { label: "Scoping", value: projects.filter((p) => p.status === "scoping").length },
                  { label: "In progress", value: projects.filter((p) => p.status === "in_progress").length },
                  { label: "Review", value: projects.filter((p) => p.status === "review").length },
                  { label: "Completed", value: projects.filter((p) => p.status === "completed").length },
                ].map((stage) => (
                  <div key={stage.label} className="flex items-center gap-3">
                    <span className="w-20 shrink-0 text-[0.65rem] text-fg-muted">{stage.label}</span>
                    <div className="h-6 flex-1 overflow-hidden rounded-md bg-elevated/70">
                      <div
                        className="flex h-full items-center rounded-md border-r border-gold-300/50 bg-gold-500/20 px-2 font-mono text-[0.55rem] text-gold-300"
                        style={{ width: `${Math.max(12, (stage.value / Math.max(projects.length, 1)) * 100)}%` }}
                      >
                        {stage.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardShell>

            <CardShell title="Order terbaru" action={<Link href="/dashboard/orders" className="text-[0.65rem] text-gold-400 hover:text-gold-300">Lihat semua</Link>} className="xl:col-span-2">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-xs">
                  <thead>
                    <tr className="text-[0.55rem] uppercase tracking-wider text-fg-subtle">
                      <th className="pb-2 font-normal">Kode</th>
                      <th className="pb-2 font-normal">Client</th>
                      <th className="pb-2 font-normal">Total</th>
                      <th className="pb-2 font-normal">Status</th>
                      <th className="pb-2 text-right font-normal">Tanggal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {latestOrders.map((order) => (
                      <tr key={order.id} className="border-t border-line/60">
                        <td className="py-2.5 font-mono text-[0.62rem] text-gold-300">{order.code}</td>
                        <td className="py-2.5 text-fg-muted">{order.client}</td>
                        <td className="py-2.5 font-mono text-[0.62rem] text-fg">{formatIDR(order.total)}</td>
                        <td className="py-2.5"><StatusBadge type="order" status={order.status} /></td>
                        <td className="py-2.5 text-right font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(order.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardShell>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
            <CardShell title="Aktivitas terbaru">
              <ul className="space-y-3">
                {audit.slice(0, 5).map((log) => (
                  <li key={log.id} className="flex items-start gap-3">
                    <Avatar initials={log.actor.split(" ").map((part) => part[0]).join("")} size="xs" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.68rem] text-fg">
                        <span className="font-medium">{log.actor}</span> {log.action.toLowerCase()}
                      </p>
                      <p className="truncate font-mono text-[0.55rem] text-fg-subtle">{log.target}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[0.52rem] text-fg-subtle">
                      {new Date(log.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </li>
                ))}
              </ul>
            </CardShell>
            <CardShell title="Order volume">
              <OrdersChart data={revenue} />
            </CardShell>
          </div>
        </>
      ) : null}

      {role === "staff" ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Task aktif" value={String(myTasks.filter((task) => task.status !== "done").length)} hint="2 jatuh tempo minggu ini" icon={ListChecks} />
            <StatCard label="Menunggu review" value={String(tasks.filter((task) => task.status === "review").length)} hint="perlu perhatian" icon={CheckCircle2} />
            <StatCard label="Project dipegang" value={String(staffProjects.length)} hint="1 mendekati deadline" icon={FolderKanban} />
            <StatCard label="Earnings bulan ini" value={formatIDR(1_859_000)} hint="dibayar 5 Des" trend={8} icon={Banknote} />
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
            <CardShell title="Task saya" action={<Link href="/dashboard/tasks" className="text-[0.65rem] text-gold-400 hover:text-gold-300">Buka board</Link>}>
              <ul className="divide-y divide-line/60">
                {myTasks.slice(0, 6).map((task) => (
                  <li key={task.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <span className={cn("mt-1 size-2 shrink-0 rounded-full", task.priority === "urgent" ? "bg-danger" : task.priority === "high" ? "bg-warning" : "bg-gold-500/60")} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-fg">{task.title}</p>
                      <p className="mt-0.5 font-mono text-[0.55rem] text-fg-subtle">{task.projectCode} · {task.project}</p>
                    </div>
                    <StatusBadge type="task" status={task.status} />
                  </li>
                ))}
              </ul>
            </CardShell>

            <CardShell title="Progres project">
              <div className="space-y-4">
                {staffProjects.map((project) => (
                  <div key={project.id}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-fg">{project.title}</p>
                      <span className="font-mono text-[0.6rem] text-gold-300">{project.progress}%</span>
                    </div>
                    <p className="mt-0.5 font-mono text-[0.55rem] text-fg-subtle">{project.client} · deadline {formatShortDate(project.deadline)}</p>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-elevated">
                      <div className="h-full rounded-full gold-gradient" style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardShell>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <CardShell title="Ringkasan timesheet minggu ini">
              <div className="grid grid-cols-4 gap-2">
                {[{ day: "Sen", hours: 7 }, { day: "Sel", hours: 8 }, { day: "Rab", hours: 6 }, { day: "Kam", hours: 5 }].map((item) => (
                  <div key={item.day} className="rounded-lg border border-line bg-surface p-3 text-center">
                    <p className="font-mono text-[0.55rem] uppercase text-fg-subtle">{item.day}</p>
                    <p className="mt-1 font-display text-lg font-bold text-fg">{item.hours}<span className="text-xs font-normal text-fg-subtle">j</span></p>
                  </div>
                ))}
              </div>
              <p className="mt-3 font-mono text-[0.58rem] text-fg-subtle">Total 26 jam · target 30 jam</p>
            </CardShell>
            <CardShell title="Deliverable perlu diunggah" action={<Link href="/dashboard/projects" className="text-[0.65rem] text-gold-400">Lihat</Link>}>
              <ul className="space-y-2.5">
                {["UI Kit v2 · EXC-PRJ-003", "Laporan QA · EXC-PRJ-001", "Dokumentasi API · EXC-PRJ-004"].map((item) => (
                  <li key={item} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3 py-2">
                    <span className="text-[0.68rem] text-fg-muted">{item}</span>
                    <button type="button" className="text-[0.6rem] text-gold-400 hover:text-gold-300">Unggah</button>
                  </li>
                ))}
              </ul>
            </CardShell>
          </div>
        </>
      ) : null}

      {role === "client" ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Project aktif" value={String(activeProjects.length)} hint="1 menunggu review" icon={FolderKanban} />
            <StatCard label="Aset di library" value={String(library.length)} hint={`${library.filter((item) => item.updateAvailable).length} update tersedia`} icon={Library} />
            <StatCard label="Order selesai" value={String(orders.filter((o) => o.status === "completed").length)} hint="12 bulan terakhir" icon={ReceiptText} />
            <StatCard label="Tiket terbuka" value={String(openTickets.length)} hint="respons < 2 jam" icon={TicketIcon} />
          </div>

          {clientProject ? (
            <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
              <CardShell
                title="Project aktif"
                action={<Link href="/dashboard/projects" className="text-[0.65rem] text-gold-400 hover:text-gold-300">Detail project</Link>}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-fg">{clientProject.title}</h3>
                    <p className="mt-0.5 font-mono text-[0.58rem] text-fg-subtle">{clientProject.code} · {clientProject.service}</p>
                  </div>
                  <StatusBadge type="project" status={clientProject.status} />
                </div>
                <div className="mt-5 flex items-center gap-1">
                  {clientProject.milestones.map((milestone, index) => (
                    <div key={milestone.id} className="flex flex-1 items-center gap-1">
                      <div className="flex flex-col items-center gap-1.5">
                        <span
                          className={cn(
                            "grid size-6 place-items-center rounded-full border font-mono text-[0.55rem]",
                            milestone.status === "completed"
                              ? "border-gold-500 bg-gold-500 text-ink-950"
                              : milestone.status === "active"
                                ? "border-gold-500/60 bg-gold-500/10 text-gold-300"
                                : "border-line text-fg-subtle",
                          )}
                        >
                          {milestone.status === "completed" ? <CheckCircle2 className="size-3" /> : index + 1}
                        </span>
                        <span className={cn("hidden text-center text-[0.55rem] sm:block", milestone.status === "active" ? "text-fg" : "text-fg-subtle")}>
                          {milestone.title}
                        </span>
                      </div>
                      {index < clientProject.milestones.length - 1 ? <span className={cn("mb-4 h-px flex-1", milestone.status === "completed" ? "bg-gold-500/60" : "bg-line")} /> : null}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-3">
                  <span className="font-mono text-[0.58rem] text-fg-subtle">Deadline {formatShortDate(clientProject.deadline)}</span>
                  <div className="flex items-center gap-2">
                    <Link href="/dashboard/projects" className={buttonVariants({ variant: "outline", size: "sm" })}>Lihat milestone</Link>
                    <Link href="/dashboard/tickets" className={buttonVariants({ size: "sm" })}>Ajukan revisi</Link>
                  </div>
                </div>
              </CardShell>

              <CardShell title="Update library" action={<Link href="/dashboard/library" className="text-[0.65rem] text-gold-400 hover:text-gold-300">Buka library</Link>}>
                <ul className="space-y-2.5">
                  {library.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-[0.68rem] text-fg">{item.product}</p>
                        <p className="font-mono text-[0.55rem] text-fg-subtle">v{item.version} · lisensi {item.license}</p>
                      </div>
                      {item.updateAvailable ? <Badge tone="warning">Update</Badge> : <Badge tone="success">Terbaru</Badge>}
                    </li>
                  ))}
                </ul>
              </CardShell>
            </div>
          ) : null}

          <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
            <CardShell title="Order terbaru" action={<Link href="/dashboard/orders" className="text-[0.65rem] text-gold-400 hover:text-gold-300">Semua order</Link>}>
              {latestOrders.length ? (
                <ul className="divide-y divide-line/60">
                  {latestOrders.slice(0, 4).map((order) => (
                    <li key={order.id} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                      <div>
                        <p className="text-[0.68rem] text-fg">{order.items[0]?.name ?? order.code}</p>
                        <p className="font-mono text-[0.55rem] text-fg-subtle">{order.code}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[0.62rem] text-fg">{formatIDR(order.total)}</span>
                        <StatusBadge type="order" status={order.status} />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyHint>Belum ada order.</EmptyHint>
              )}
            </CardShell>

            <CardShell title="Jelajahi aset baru">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Source code", href: "/collection?category=source-code", icon: BookOpen },
                  { label: "UI kit", href: "/collection?category=ui-kit", icon: ClipboardList },
                  { label: "Dokumen", href: "/collection?category=documents", icon: ReceiptText },
                  { label: "Gratis", href: "/collection?free=1", icon: ShoppingBag },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group rounded-lg border border-line bg-surface p-3 transition-colors hover:border-gold-500/40"
                  >
                    <item.icon className="size-4 text-gold-400" />
                    <p className="mt-2 text-[0.68rem] text-fg">{item.label}</p>
                    <span className="mt-1 inline-flex items-center gap-1 text-[0.55rem] text-fg-subtle group-hover:text-gold-300">
                      Jelajahi <ArrowRight className="size-2.5" />
                    </span>
                  </Link>
                ))}
              </div>
              <p className="mt-3 font-mono text-[0.55rem] text-fg-subtle">{formatCompact(487)} aset tersedia</p>
            </CardShell>
          </div>
        </>
      ) : null}
    </div>
  );
}
