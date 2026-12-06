"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role } from "@/types";

type UIState = {
  role: Role;
  setRole: (role: Role) => void;
  dashboardTheme: "dark" | "light";
  setDashboardTheme: (theme: "dark" | "light") => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
};

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      role: "super_admin",
      setRole: (role) => set({ role }),
      dashboardTheme: "dark",
      setDashboardTheme: (dashboardTheme) => set({ dashboardTheme }),
      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      mobileNavOpen: false,
      setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
    }),
    {
      name: "excode-ui",
      partialize: (state) => ({
        role: state.role,
        dashboardTheme: state.dashboardTheme,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    },
  ),
);
