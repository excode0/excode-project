"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, LicenseId, Product } from "@/types";

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, licenseId: LicenseId) => void;
  removeItem: (productId: string, licenseId: LicenseId) => void;
  setQuantity: (productId: string, licenseId: LicenseId, quantity: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  count: () => number;
  subtotal: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (product, licenseId) => {
        const license = product.licenses.find((item) => item.id === licenseId) ?? product.licenses[0];
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === product.id && item.licenseId === licenseId,
          );
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id && item.licenseId === licenseId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: license.price,
                licenseId,
                licenseName: license.name,
                quantity: 1,
                category: product.category,
              },
            ],
          };
        });
      },
      removeItem: (productId, licenseId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.licenseId === licenseId),
          ),
        })),
      setQuantity: (productId, licenseId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.licenseId === licenseId
              ? { ...item, quantity: Math.max(1, Math.min(9, quantity)) }
              : item,
          ),
        })),
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ isOpen: open }),
      count: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    { name: "excode-cart", partialize: (state) => ({ items: state.items }) },
  ),
);
