"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Building2,
  CreditCard,
  Landmark,
  Loader2,
  Lock,
  QrCode,
  Tag,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { Input, Textarea, Field } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductArt } from "@/components/marketing/product-art";
import { checkoutSchema, type CheckoutValues } from "@/types/schemas";
import { PAYMENT_METHODS } from "@/lib/constants";
import { formatIDR } from "@/lib/format";
import { useCart } from "@/stores/cart";
import { createOrder, validateCoupon } from "@/services/checkout";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";

const paymentIcons = {
  QrCode,
  Landmark,
  Wallet,
  Building2,
  CreditCard,
} as const;

export function CheckoutClient() {
  const router = useRouter();
  const mounted = useHydrated();
  const items = useCart((state) => state.items);
  const clear = useCart((state) => state.clear);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponMessage, setCouponMessage] = useState<{ text: string; valid: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", email: "", whatsapp: "", city: "", payment: "qris", coupon: "", notes: "" },
  });

  const payment = watch("payment");
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = Math.max(0, subtotal - discount);

  async function applyCoupon() {
    if (!coupon.trim()) return;
    setCouponLoading(true);
    const result = await validateCoupon(coupon, subtotal);
    setCouponLoading(false);
    setDiscount(result.discount);
    setCouponMessage({ text: result.message, valid: result.valid });
    if (result.valid) toast.success(result.message);
    else toast.error(result.message);
  }

  async function onSubmit(values: CheckoutValues) {
    setSubmitting(true);
    try {
      const order = await createOrder({
        items,
        customer: { name: values.name, email: values.email, whatsapp: values.whatsapp },
        paymentMethod: PAYMENT_METHODS.find((method) => method.id === values.payment)?.name ?? values.payment,
        discount,
      });
      clear();
      toast.success("Order dibuat", { description: "Selesaikan pembayaran untuk mengakses produk." });
      router.push(`/checkout/success?code=${order.code}&total=${order.total}`);
    } catch {
      setSubmitting(false);
      toast.error("Gagal membuat order. Coba lagi.");
    }
  }

  if (!mounted) return <div className="skeleton h-96 rounded-2xl" />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={Tag}
        title="Tidak ada produk untuk di-checkout"
        description="Keranjangmu kosong. Pilih produk terlebih dahulu, lalu kembali ke halaman ini."
        action={<Link href="/collection" className={buttonVariants()}>Jelajahi collection</Link>}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
      <div className="space-y-5">
        <section className="rounded-2xl border border-line bg-surface-2/50 p-5 md:p-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <h2 className="font-display text-base font-semibold text-fg">Data pembeli</h2>
            <span className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">Langkah 1 / 2</span>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Nama lengkap" htmlFor="checkout-name" error={errors.name?.message} required>
              <Input id="checkout-name" placeholder="Nama kamu" {...register("name")} aria-invalid={Boolean(errors.name)} />
            </Field>
            <Field label="Email" htmlFor="checkout-email" error={errors.email?.message} hint="Unduhan & invoice dikirim ke email ini." required>
              <Input id="checkout-email" type="email" placeholder="nama@email.com" {...register("email")} aria-invalid={Boolean(errors.email)} />
            </Field>
            <Field label="WhatsApp" htmlFor="checkout-whatsapp" error={errors.whatsapp?.message} required>
              <Input id="checkout-whatsapp" placeholder="0812 3456 7890" {...register("whatsapp")} aria-invalid={Boolean(errors.whatsapp)} />
            </Field>
            <Field label="Kota" htmlFor="checkout-city" error={errors.city?.message} required>
              <Input id="checkout-city" placeholder="Yogyakarta" {...register("city")} aria-invalid={Boolean(errors.city)} />
            </Field>
          </div>
          <Field label="Catatan (opsional)" htmlFor="checkout-notes" className="mt-4">
            <Textarea id="checkout-notes" rows={3} placeholder="Instruksi khusus, kebutuhan invoice, dll." {...register("notes")} />
          </Field>
        </section>

        <section className="rounded-2xl border border-line bg-surface-2/50 p-5 md:p-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <h2 className="font-display text-base font-semibold text-fg">Metode pembayaran</h2>
            <span className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">Langkah 2 / 2</span>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {PAYMENT_METHODS.map((method) => {
              const Icon = paymentIcons[method.icon as keyof typeof paymentIcons] ?? CreditCard;
              const selected = payment === method.id;
              return (
                <label
                  key={method.id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors",
                    selected ? "border-gold-500/60 bg-gold-500/[0.06]" : "border-line bg-surface hover:border-line-strong",
                  )}
                >
                  <input type="radio" value={method.id} {...register("payment")} className="sr-only" />
                  <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg border", selected ? "border-gold-500/40 bg-gold-500/15 text-gold-300" : "border-line text-fg-muted")}>
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xs font-semibold text-fg">{method.name}</span>
                    <span className="mt-0.5 block text-[0.65rem] text-fg-muted">{method.description}</span>
                  </span>
                </label>
              );
            })}
          </div>
          {errors.payment ? <p className="mt-2 text-xs text-danger">{errors.payment.message}</p> : null}
          <p className="mt-4 flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 font-mono text-[0.6rem] text-fg-subtle">
            <Lock className="size-3 shrink-0 text-gold-500" /> Pembayaran diproses oleh gateway tersertifikasi. Kami tidak menyimpan data kartu.
          </p>
        </section>

        <div className="flex items-center justify-between">
          <Link href="/cart" className="inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-gold-300">
            <ArrowLeft className="size-3.5" /> Kembali ke keranjang
          </Link>
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-3.5" />}
            {submitting ? "Memproses..." : "Buat order"}
          </Button>
        </div>
      </div>

      <aside className="rounded-2xl border border-line bg-surface-2/60 p-5 lg:sticky lg:top-24">
        <h2 className="font-display text-base font-semibold text-fg">Order kamu</h2>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={`${item.productId}-${item.licenseId}`} className="flex gap-3">
              <div className="w-12 shrink-0 overflow-hidden rounded-md">
                <ProductArt seed={item.productId} category={item.category} compact className="aspect-square" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-[0.7rem] font-medium leading-snug text-fg">{item.name}</p>
                <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">
                  {item.licenseName} × {item.quantity}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[0.68rem] text-gold-300">{formatIDR(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 border-t border-line pt-4">
          <label htmlFor="checkout-coupon" className="mb-1.5 block font-display text-xs font-medium text-fg-muted">Kupon</label>
          <div className="flex gap-2">
            <input
              id="checkout-coupon"
              value={coupon}
              onChange={(event) => setCoupon(event.target.value.toUpperCase())}
              placeholder="Kode promo"
              className="h-9 flex-1 rounded-lg border border-line bg-surface px-3 font-mono text-[0.68rem] uppercase text-fg placeholder:text-fg-subtle focus:border-gold-500/60 focus:outline-none"
            />
            <Button type="button" variant="outline" size="sm" onClick={applyCoupon} disabled={couponLoading || !coupon}>
              {couponLoading ? <Loader2 className="size-3 animate-spin" /> : "Pakai"}
            </Button>
          </div>
          {couponMessage ? (
            <p className={cn("mt-1.5 text-[0.65rem]", couponMessage.valid ? "text-success" : "text-danger")}>{couponMessage.text}</p>
          ) : null}
        </div>

        <dl className="mt-4 space-y-2 border-t border-line pt-4 text-xs">
          <div className="flex justify-between text-fg-muted">
            <dt>Subtotal</dt>
            <dd className="font-mono text-fg">{formatIDR(subtotal)}</dd>
          </div>
          {discount > 0 ? (
            <div className="flex justify-between text-success">
              <dt>Diskon</dt>
              <dd className="font-mono">-{formatIDR(discount)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between text-fg-muted">
            <dt>Biaya layanan</dt>
            <dd className="font-mono text-success">Gratis</dd>
          </div>
          <div className="flex items-center justify-between border-t border-line pt-3">
            <dt className="font-display text-sm font-semibold text-fg">Total</dt>
            <dd className="font-mono text-lg font-bold text-gold-300">{formatIDR(total)}</dd>
          </div>
        </dl>
        <p className="mt-3 font-mono text-[0.55rem] leading-relaxed text-fg-subtle">
          Dengan menyelesaikan order, kamu menyetujui Syarat & Ketentuan serta Kebijakan Lisensi Excode Project.
        </p>
      </aside>
    </form>
  );
}
