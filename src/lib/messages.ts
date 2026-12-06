import type { CategorySlug } from "@/lib/constants";

export const PRODUCT_CATEGORY_LABELS: Record<CategorySlug, string> = {
  "source-code": "Source Code",
  "ui-kit": "UI Kit",
  graphics: "Graphics",
  icons: "Icons",
  templates: "Templates",
  mockups: "Mockups",
  documents: "Documents",
};

export const m = {
  cta: {
    explore: "Jelajahi Collection",
    order: "Pesan Project",
    viewAll: "Lihat semua",
    addToCart: "Tambah ke cart",
    buyNow: "Beli sekarang",
    checkout: "Lanjut ke checkout",
    login: "Masuk",
    dashboard: "Buka Dashboard",
    back: "Kembali",
  },
  cart: {
    title: "Keranjang",
    empty: "Keranjang masih kosong",
    emptyDescription: "Jelajahi aset digital pilihan kami dan mulai bangun sesuatu.",
    subtotal: "Subtotal",
    note: "Pajak dan biaya lain dihitung saat checkout.",
    viewCart: "Lihat keranjang",
    remove: "Hapus",
  },
  footer: {
    newsletter: "Dapatkan insight produk & promo terkurasi. Tanpa spam.",
    newsletterPlaceholder: "email@kamu.com",
    subscribe: "Berlangganan",
    rights: "Seluruh hak dilindungi.",
  },
} as const;
