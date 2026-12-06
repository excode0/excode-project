import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CheckoutClient } from "@/components/marketing/checkout-client";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Selesaikan pembelian produk digital Excode Project dengan pembayaran aman.",
};

export default function CheckoutPage() {
  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-cream-50 md:text-4xl">Checkout</h1>
      <p className="mt-2 text-sm text-fg-muted">Lengkapi data dan pilih metode pembayaran.</p>
      <div className="mt-8">
        <CheckoutClient />
      </div>
    </div>
  );
}
