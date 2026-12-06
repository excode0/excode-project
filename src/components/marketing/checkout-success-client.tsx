"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Download, Mail, Wallet } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { formatIDR } from "@/lib/format";

export function CheckoutSuccessClient() {
  const params = useSearchParams();
  const code = params.get("code") ?? "EXC-000000";
  const total = Number(params.get("total") ?? 0);

  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-16">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-gold-500/25 bg-surface-2/70 p-7 text-center md:p-10">
        <div className="pointer-events-none absolute inset-0 radial-gold" />
        <div className="relative">
          <span className="mx-auto grid size-16 place-items-center rounded-full border border-success/30 bg-success/10 text-success">
            <CheckCircle2 className="size-8" />
          </span>
          <p className="mt-5 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gold-400">Order dibuat</p>
          <h1 className="mt-3 font-display text-2xl font-bold text-cream-50 md:text-3xl">
            Tinggal satu langkah lagi
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-fg-muted">
            Selesaikan pembayaran untuk membuka akses unduhan. Instruksi juga dikirim ke emailmu.
          </p>

          <div className="mt-6 rounded-xl border border-line bg-surface p-4 text-left">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">Kode order</span>
              <span className="font-mono text-sm font-semibold text-gold-300">{code}</span>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">Total</span>
              <span className="font-mono text-base font-semibold text-fg">
                {total > 0 ? formatIDR(total) : "Sesuai invoice"}
              </span>
            </div>
          </div>

          <ol className="mt-6 space-y-3 text-left">
            {[
              { icon: Wallet, title: "Selesaikan pembayaran", text: "Buka dashboard → Orders & Invoices untuk melanjutkan pembayaran." },
              { icon: Download, title: "Akses langsung", text: "Setelah terverifikasi, produk tersedia di My Library beserta license key." },
              { icon: Mail, title: "Invoice via email", text: "Invoice dan tautan unduhan dikirim ke email yang kamu gunakan." },
            ].map((item) => (
              <li key={item.title} className="flex items-start gap-3 rounded-lg border border-line bg-surface-2/60 p-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-gold-500/25 bg-gold-500/10 text-gold-400">
                  <item.icon className="size-3.5" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-fg">{item.title}</p>
                  <p className="mt-0.5 text-[0.68rem] leading-relaxed text-fg-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row">
            <Link href="/dashboard/orders" className={buttonVariants({ className: "flex-1" })}>
              Lihat order <ArrowRight className="size-3.5" />
            </Link>
            <Link href="/collection" className={buttonVariants({ variant: "outline", className: "flex-1" })}>
              Lanjut belanja
            </Link>
          </div>
          <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">
            Butuh bantuan? {""}
            <Link href="/contact" className="text-gold-400 hover:text-gold-300">Hubungi support</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
