"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/brand/logo";
import { Avatar } from "@/components/ui/avatar";
import {
  Dropdown,
  DropdownItem,
  DropdownSeparator,
} from "@/components/ui/dropdown";
import { useCommand } from "@/components/shared/command-provider";
import { dashboardNav } from "@/lib/nav-config";
import { can, ROLE_LABELS } from "@/lib/rbac";
import { notifications } from "@/mocks/dashboard";
import { useUIStore } from "@/stores/ui";
import type { Role } from "@/types";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";

const roles: Role[] = ["super_admin", "admin", "staff", "client"];

const roleAccent: Record<Role, string> = {
  super_admin: "text-gold-300 border-gold-500/30 bg-gold-500/10",
  admin: "text-info border-info/25 bg-info/10",
  staff: "text-cream-100 border-line bg-elevated",
  client: "text-success border-success/25 bg-success/10",
};

function titleFromPath(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length <= 1) return "Overview";
  return segments[segments.length - 1]
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const mounted = useHydrated();
  const role = useUIStore((state) => state.role);
  const setRole = useUIStore((state) => state.setRole);
  const theme = useUIStore((state) => state.dashboardTheme);
  const setTheme = useUIStore((state) => state.setDashboardTheme);
  const collapsed = useUIStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const mobileOpen = useUIStore((state) => state.mobileNavOpen);
  const setMobileOpen = useUIStore((state) => state.setMobileNavOpen);
  const { setOpen: setCommandOpen } = useCommand();
  const [notifOpen, setNotifOpen] = useState(false);

  const groups = dashboardNav
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          can(role, item.permission) && (!item.roles || item.roles.includes(role)),
      ),
    }))
    .filter((group) => group.items.length > 0);

  const unread = notifications.filter((item) => !item.read).length;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className={cn("flex h-16 items-center border-b border-line px-4", collapsed ? "justify-center" : "justify-between")}>
        <Link href="/" aria-label="Ke beranda">{collapsed ? <LogoMark className="size-8" /> : <Logo />}</Link>
        {!collapsed ? (
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Ciutkan sidebar"
            className="hidden size-7 place-items-center rounded-md border border-line text-fg-subtle hover:text-fg lg:grid"
          >
            <ChevronLeft className="size-3.5" />
          </button>
        ) : null}
      </div>

      <nav aria-label="Navigasi dashboard" className="scrollbar-none flex-1 overflow-y-auto px-2.5 py-4">
        {groups.map((group) => (
          <div key={group.label} className="mb-5">
            {!collapsed ? (
              <p className="mb-1.5 px-2.5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-fg-subtle">
                {group.label}
              </p>
            ) : null}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <li key={`${group.label}-${item.href}-${item.label}`}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "group relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs transition-colors",
                        active
                          ? "bg-gold-500/10 text-gold-300"
                          : "text-fg-muted hover:bg-elevated hover:text-fg",
                        collapsed && "justify-center px-0",
                      )}
                    >
                      {active ? (
                        <span className="absolute inset-y-1.5 left-0 w-0.5 rounded-full gold-gradient" />
                      ) : null}
                      <Icon className="size-4 shrink-0" />
                      {!collapsed ? <span className="flex-1 truncate">{item.label}</span> : null}
                      {!collapsed && item.badge ? (
                        <span className="rounded-full bg-elevated px-1.5 py-0.5 font-mono text-[0.55rem] text-fg-muted">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-2.5">
        {!collapsed ? (
          <div className="mb-2 rounded-xl border border-gold-500/20 bg-gold-500/[0.04] p-3">
            <div className="flex items-center gap-1.5">
              <CircleHelp className="size-3.5 text-gold-400" />
              <p className="font-display text-[0.68rem] font-semibold text-fg">Butuh bantuan?</p>
            </div>
            <p className="mt-1 text-[0.6rem] leading-relaxed text-fg-muted">Dokumentasi dan panduan penggunaan dashboard.</p>
            <Link href="/contact" className="mt-2 inline-block text-[0.62rem] text-gold-400 hover:text-gold-300">
              Hubungi support →
            </Link>
          </div>
        ) : null}
        <button
          type="button"
          onClick={toggleSidebar}
          className={cn(
            "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-fg-subtle hover:bg-elevated hover:text-fg",
            collapsed && "justify-center px-0",
          )}
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          {!collapsed ? "Ciutkan" : null}
        </button>
      </div>
    </div>
  );

  return (
    <div data-theme={theme} className="min-h-dvh bg-page text-fg">
      <div className="flex">
        <aside
          className={cn(
            "sticky top-0 hidden h-dvh shrink-0 border-r border-line bg-surface transition-[width] duration-300 lg:block",
            collapsed ? "w-[68px]" : "w-60",
          )}
        >
          {sidebar}
        </aside>

        <AnimatePresence>
          {mobileOpen ? (
            <div className="fixed inset-0 z-50 lg:hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
                onClick={() => setMobileOpen(false)}
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-64 border-r border-line bg-surface"
              >
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Tutup navigasi"
                  className="absolute top-4 right-3 z-10 grid size-8 place-items-center rounded-md border border-line text-fg-muted"
                >
                  <X className="size-4" />
                </button>
                {sidebar}
              </motion.aside>
            </div>
          ) : null}
        </AnimatePresence>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-line bg-page/85 backdrop-blur-xl">
            <div className="flex h-16 items-center gap-3 px-4 md:px-6">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Buka navigasi"
                className="grid size-9 place-items-center rounded-lg border border-line text-fg-muted lg:hidden"
              >
                <Menu className="size-4.5" />
              </button>

              <div className="hidden min-w-0 items-center gap-1.5 text-xs sm:flex">
                <Link href="/dashboard" className="text-fg-subtle hover:text-fg">Dashboard</Link>
                <ChevronRight className="size-3 text-fg-subtle" />
                <span className="truncate text-fg">{titleFromPath(pathname)}</span>
              </div>

              <div className="ml-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCommandOpen(true)}
                  aria-label="Cari (⌘K)"
                  className="hidden h-9 items-center gap-2 rounded-lg border border-line bg-surface-2/60 px-2.5 text-xs text-fg-subtle transition-colors hover:border-gold-500/40 hover:text-fg md:flex"
                >
                  <Search className="size-3.5" />
                  <span>Cari apa saja</span>
                  <kbd className="rounded border border-line px-1 py-0.5 font-mono text-[0.55rem]">⌘K</kbd>
                </button>

                <button
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  aria-label={theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"}
                  className="grid size-9 place-items-center rounded-lg text-fg-muted transition-colors hover:bg-elevated hover:text-fg"
                >
                  {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setNotifOpen((value) => !value)}
                    aria-label={`Notifikasi, ${unread} belum dibaca`}
                    aria-expanded={notifOpen}
                    className="relative grid size-9 place-items-center rounded-lg text-fg-muted transition-colors hover:bg-elevated hover:text-fg"
                  >
                    <Bell className="size-4" />
                    {unread > 0 ? <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-gold-500 ring-2 ring-page" /> : null}
                  </button>
                  <AnimatePresence>
                    {notifOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
                      >
                        <div className="flex items-center justify-between border-b border-line px-4 py-3">
                          <p className="font-display text-xs font-semibold text-fg">Notifikasi</p>
                          <span className="font-mono text-[0.55rem] text-gold-400">{unread} baru</span>
                        </div>
                        <ul className="max-h-80 overflow-y-auto">
                          {notifications.map((item) => (
                            <li key={item.id} className={cn("border-b border-line/60 px-4 py-3 last:border-0", !item.read && "bg-gold-500/[0.03]")}>
                              <div className="flex items-start gap-2">
                                {!item.read ? <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold-500" /> : <span className="ml-3.5" />}
                                <div>
                                  <p className="text-[0.7rem] font-medium text-fg">{item.title}</p>
                                  <p className="mt-0.5 text-[0.62rem] text-fg-muted">{item.description}</p>
                                  <p className="mt-1 font-mono text-[0.52rem] text-fg-subtle">{item.time}</p>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <span className={cn("hidden rounded-full border px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-wider sm:inline-flex", roleAccent[role])}>
                  {ROLE_LABELS[role]}
                </span>

                <Dropdown
                  trigger={
                    <button type="button" aria-label="Menu pengguna" className="flex items-center gap-1.5 rounded-lg p-0.5 hover:bg-elevated">
                      <Avatar
                        initials={role === "super_admin" ? "NR" : role === "admin" ? "SP" : role === "staff" ? "BP" : "DA"}
                        size="sm"
                      />
                      <ChevronDown className="hidden size-3 text-fg-subtle sm:block" />
                    </button>
                  }
                >
                  <div className="px-2.5 py-2">
                    <p className="font-display text-xs font-semibold text-fg">
                      {role === "super_admin" ? "Naufal Rizky" : role === "admin" ? "Salsabila Putri" : role === "staff" ? "Bagas Pratama" : "Dinda Arisanti"}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.55rem] text-fg-subtle">{ROLE_LABELS[role]} · Preview mode</p>
                  </div>
                  <DropdownSeparator />
                  <DropdownItem><UserRound className="size-3.5" /> Profil</DropdownItem>
                  <DropdownItem><Settings className="size-3.5" /> Pengaturan</DropdownItem>
                  <DropdownSeparator />
                  <Link
                    href="/login"
                    className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm text-fg-muted transition-colors hover:bg-elevated hover:text-fg"
                  >
                    <LogOut className="size-3.5" /> Keluar
                  </Link>
                </Dropdown>
              </div>
            </div>
          </header>

          <main id="main-content" className="px-4 py-6 md:px-6 md:py-8">
            {children}
          </main>
        </div>
      </div>

      {/* Dev-only role switcher */}
      {mounted ? (
        <div className="fixed right-4 bottom-4 z-40">
          <div className="flex items-center gap-2 rounded-full border border-gold-500/30 bg-surface/95 px-3 py-2 shadow-2xl backdrop-blur">
            <span className="hidden font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle sm:inline">
              Preview role
            </span>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value as Role)}
              aria-label="Ganti role preview"
              className="bg-transparent font-display text-[0.68rem] font-medium text-gold-300 focus:outline-none"
            >
              {roles.map((item) => (
                <option key={item} value={item} className="bg-surface text-fg">
                  {ROLE_LABELS[item]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}
    </div>
  );
}
