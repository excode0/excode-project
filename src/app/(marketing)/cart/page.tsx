import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CartPageClient } from "@/components/marketing/cart-page-client";

export const metadata: Metadata = {
  title: "Keranjang",
  description: "Tinjau produk digital yang kamu pilih sebelum melanjutkan ke checkout.",
};

export default function CartPage() {
  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-cream-50 md:text-4xl">Keranjang</h1>
      <p className="mt-2 text-sm text-fg-muted">Periksa lisensi dan jumlah sebelum melanjutkan.</p>
      <div className="mt-8">
        <CartPageClient />
      </div>
    </div>
  );
}
