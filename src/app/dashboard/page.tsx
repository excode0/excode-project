import { DashboardOverview } from "@/components/dashboard/overview";
import {
  getAuditLogs,
  getDashboardData,
  getLibrary,
  getRevenueSeries,
  getTasks,
} from "@/services/dashboard";
import type { AuditLog, LibraryItem, Order, Project, RevenuePoint, Task, Ticket } from "@/types";

export default async function DashboardPage() {
  const [revenue, dashboard, tasks, library, audit] = await Promise.all([
    getRevenueSeries(),
    getDashboardData(),
    getTasks(),
    getLibrary(),
    getAuditLogs(),
  ]);

  return (
    <DashboardOverview
      revenue={revenue as RevenuePoint[]}
      orders={dashboard.orders as Order[]}
      projects={dashboard.projects as Project[]}
      tasks={tasks as Task[]}
      library={library as LibraryItem[]}
      tickets={dashboard.tickets as Ticket[]}
      audit={audit as AuditLog[]}
    />
  );
}
