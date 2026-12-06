"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Mengembalikan true hanya setelah hydration di klien.
 * Dipakai agar localStorage/Zustand persist tidak menyebabkan mismatch SSR.
 */
export function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
