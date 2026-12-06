import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckoutSuccessClient } from "@/components/marketing/checkout-success-client";

export const metadata: Metadata = {
  title: "Order berhasil",
  description: "Order Excode Project berhasil dibuat. Selesaikan pembayaran untuk mengakses produk.",
};

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="container-page py-20"><div className="skeleton mx-auto h-80 max-w-xl rounded-2xl" /></div>}>
      <CheckoutSuccessClient />
    </Suspense>
  );
}
