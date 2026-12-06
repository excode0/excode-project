import {
  auditLogs,
  clientOrders,
  coupons,
  finance,
  invoices,
  library,
  notifications,
  orders,
  projects,
  revenueSeries,
  reviews,
  tasks,
  tickets,
  users,
} from "@/mocks/dashboard";
import { simulate } from "./api-client";

export async function getUsers() {
  return simulate(users, 160);
}

export async function getOrders() {
  return simulate(orders, 160);
}

export async function getInvoices() {
  return simulate(invoices, 120);
}

export async function getProjects() {
  return simulate(projects, 160);
}

export async function getProjectByCode(code: string) {
  return simulate(projects.find((project) => project.code === code) ?? null, 100);
}

export async function getTasks() {
  return simulate(tasks, 120);
}

export async function getTickets() {
  return simulate(tickets, 120);
}

export async function getReviews() {
  return simulate(reviews, 120);
}

export async function getCoupons() {
  return simulate(coupons, 100);
}

export async function getAuditLogs() {
  return simulate(auditLogs, 100);
}

export async function getNotifications() {
  return simulate(notifications, 80);
}

export async function getRevenueSeries() {
  return simulate(revenueSeries, 100);
}

export async function getFinanceSummary() {
  return simulate(finance, 100);
}

export async function getLibrary() {
  return simulate(library, 100);
}

export async function getClientOrders() {
  return simulate(clientOrders, 100);
}

export async function getDashboardData() {
  const [allOrders, allProjects, allTickets, allNotifications] = await Promise.all([
    getOrders(),
    getProjects(),
    getTickets(),
    getNotifications(),
  ]);
  return { orders: allOrders, projects: allProjects, tickets: allTickets, notifications: allNotifications };
}
