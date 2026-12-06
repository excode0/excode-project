/**
 * Pusat salinan UI Bahasa Indonesia.
 * Struktur ini siap ditambah locale lain (mis. messages/en.ts) di masa depan.
 */
export const id = {
  common: {
    home: "Beranda",
    search: "Cari",
    close: "Tutup",
    cancel: "Batal",
    save: "Simpan",
    next: "Lanjut",
    back: "Kembali",
    loading: "Memuat...",
    empty: "Belum ada data",
    required: "Wajib diisi",
  },
  nav: {
    collection: "Collection",
    services: "Services",
    portfolio: "Portfolio",
    about: "About",
    pricing: "Pricing",
    blog: "Blog",
    contact: "Contact",
  },
  actions: {
    explore: "Jelajahi Collection",
    order: "Pesan Project",
    addToCart: "Tambah ke keranjang",
    buyNow: "Beli sekarang",
    checkout: "Lanjut ke checkout",
    login: "Masuk",
    dashboard: "Dashboard",
    viewAll: "Lihat semua",
    readMore: "Baca selengkapnya",
  },
  cart: {
    title: "Keranjang",
    empty: "Keranjang masih kosong",
    subtotal: "Subtotal",
    discount: "Diskon",
    total: "Total",
    coupon: "Kode kupon",
  },
  footer: {
    newsletter: "Dapatkan insight produk & promo terkurasi. Tanpa spam.",
    subscribe: "Berlangganan",
    rights: "Seluruh hak dilindungi.",
  },
} as const;

export type Messages = typeof id;
