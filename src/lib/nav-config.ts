import {
  BadgePercent,
  Banknote,
  BookOpenCheck,
  ClipboardList,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Library,
  LifeBuoy,
  ListChecks,
  ReceiptText,
  ScrollText,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import type { Permission } from "@/lib/rbac";
import type { Role } from "@/types";

export type DashboardNavItem = {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  permission: Permission;
  roles?: Role[];
  badge?: string;
};

export type DashboardNavGroup = {
  label: string;
  items: DashboardNavItem[];
};

export const dashboardNav: DashboardNavGroup[] = [
  {
    label: "Utama",
    items: [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard, permission: "dashboard.view" },
    ],
  },
  {
    label: "Katalog",
    items: [
      { label: "Products", href: "/dashboard/products", icon: ShoppingBag, permission: "products.manage", badge: "33" },
      { label: "Reviews", href: "/dashboard/reviews", icon: Star, permission: "content.manage" },
      { label: "Coupons", href: "/dashboard/coupons", icon: BadgePercent, permission: "content.manage" },
      { label: "Content", href: "/dashboard/content", icon: FileText, permission: "content.manage" },
    ],
  },
  {
    label: "Operasional",
    items: [
      { label: "Orders", href: "/dashboard/orders", icon: ReceiptText, permission: "orders.view", roles: ["super_admin", "admin"] },
      { label: "Projects", href: "/dashboard/projects", icon: FolderKanban, permission: "projects.view", roles: ["super_admin", "admin"] },
      { label: "Clients", href: "/dashboard/clients", icon: Users, permission: "users.manage" },
      { label: "Tickets", href: "/dashboard/tickets", icon: LifeBuoy, permission: "support.view", roles: ["super_admin", "admin"] },
    ],
  },
  {
    label: "Organisasi",
    items: [
      { label: "Users & Team", href: "/dashboard/users", icon: Users, permission: "users.manage" },
      { label: "Roles & Permissions", href: "/dashboard/roles", icon: ShieldCheck, permission: "roles.manage" },
      { label: "Finance", href: "/dashboard/finance", icon: Wallet, permission: "finance.view" },
      { label: "Audit Log", href: "/dashboard/audit", icon: ScrollText, permission: "audit.view" },
      { label: "Settings", href: "/dashboard/settings", icon: Settings, permission: "settings.manage" },
    ],
  },
  {
    label: "Workspace Staff",
    items: [
      { label: "My Tasks", href: "/dashboard/tasks", icon: ListChecks, permission: "projects.workspace" },
      { label: "My Projects", href: "/dashboard/projects", icon: FolderKanban, permission: "projects.workspace" },
      { label: "Earnings", href: "/dashboard/earnings", icon: Banknote, permission: "earnings.view" },
    ],
  },
  {
    label: "Workspace Client",
    items: [
      { label: "My Library", href: "/dashboard/library", icon: Library, permission: "library.view" },
      { label: "My Projects", href: "/dashboard/projects", icon: FolderKanban, permission: "projects.view", roles: ["client"] },
      { label: "Orders & Invoices", href: "/dashboard/orders", icon: ClipboardList, permission: "orders.view", roles: ["client"] },
      { label: "Request Service", href: "/services#request", icon: BookOpenCheck, permission: "library.view" },
      { label: "Support", href: "/dashboard/tickets", icon: LifeBuoy, permission: "support.view", roles: ["client"] },
    ],
  },
];
