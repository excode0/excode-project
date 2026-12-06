import type { Role } from "@/types";

export type Permission =
  | "dashboard.view"
  | "products.manage"
  | "products.view"
  | "orders.manage"
  | "orders.view"
  | "finance.view"
  | "finance.manage"
  | "users.manage"
  | "roles.manage"
  | "projects.manage"
  | "projects.view"
  | "projects.workspace"
  | "content.manage"
  | "content.view"
  | "support.manage"
  | "support.view"
  | "settings.manage"
  | "audit.view"
  | "library.view"
  | "earnings.view"
  | "profile.view";

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  staff: "Staff",
  client: "Client",
};

const ALL_PERMISSIONS: Permission[] = [
  "dashboard.view",
  "products.manage",
  "products.view",
  "orders.manage",
  "orders.view",
  "finance.view",
  "finance.manage",
  "users.manage",
  "roles.manage",
  "projects.manage",
  "projects.view",
  "projects.workspace",
  "content.manage",
  "content.view",
  "support.manage",
  "support.view",
  "settings.manage",
  "audit.view",
  "library.view",
  "earnings.view",
  "profile.view",
];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: ALL_PERMISSIONS,
  admin: [
    "dashboard.view",
    "products.manage",
    "products.view",
    "orders.manage",
    "orders.view",
    "projects.manage",
    "projects.view",
    "content.manage",
    "content.view",
    "support.manage",
    "support.view",
    "profile.view",
  ],
  staff: [
    "dashboard.view",
    "projects.workspace",
    "projects.view",
    "products.view",
    "earnings.view",
    "profile.view",
  ],
  client: [
    "dashboard.view",
    "library.view",
    "orders.view",
    "projects.view",
    "support.view",
    "profile.view",
  ],
};

export const PERMISSION_GROUPS: { name: string; permissions: { key: Permission; label: string }[] }[] = [
  {
    name: "Dashboard",
    permissions: [{ key: "dashboard.view", label: "Lihat dashboard" }],
  },
  {
    name: "Katalog",
    permissions: [
      { key: "products.view", label: "Lihat produk" },
      { key: "products.manage", label: "Kelola produk" },
    ],
  },
  {
    name: "Transaksi",
    permissions: [
      { key: "orders.view", label: "Lihat order" },
      { key: "orders.manage", label: "Kelola order" },
      { key: "finance.view", label: "Lihat finance" },
      { key: "finance.manage", label: "Kelola finance" },
    ],
  },
  {
    name: "Project",
    permissions: [
      { key: "projects.view", label: "Lihat project" },
      { key: "projects.manage", label: "Kelola project" },
      { key: "projects.workspace", label: "Workspace staff" },
    ],
  },
  {
    name: "Organisasi",
    permissions: [
      { key: "users.manage", label: "Kelola pengguna" },
      { key: "roles.manage", label: "Kelola role & permission" },
      { key: "audit.view", label: "Lihat audit log" },
    ],
  },
  {
    name: "Konten & Support",
    permissions: [
      { key: "content.view", label: "Lihat konten" },
      { key: "content.manage", label: "Kelola konten" },
      { key: "support.view", label: "Lihat tiket" },
      { key: "support.manage", label: "Kelola tiket" },
      { key: "settings.manage", label: "Pengaturan situs" },
    ],
  },
  {
    name: "Client & Staff",
    permissions: [
      { key: "library.view", label: "Library client" },
      { key: "earnings.view", label: "Earnings staff" },
      { key: "profile.view", label: "Profil" },
    ],
  },
];

export function can(role: Role, permission: Permission) {
  return ROLE_PERMISSIONS[role].includes(permission);
}
