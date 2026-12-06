import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LICENSE_TIERS } from "@/lib/constants";
import { formatIDR } from "@/lib/format";
import { getFaqs, getServices } from "@/services/content";

export const metadata: Metadata = {
  title: "Pricing & Lisensi",
  description:
    "Perbandingan lisensi produk digital dan paket layanan Excode Project. Harga transparan, ruang lingkup jelas.",
};

const comparison = [
  { label: "Jumlah project", personal: "1 pribadi", commercial: "1 komersial", extended: "Unlimited client work" },
  { label: "Update minor", personal: true, commercial: true, extended: true },
  { label: "Akses source code", personal: true, commercial: true, extended: true },
  { label: "Hak distribusi ulang", personal: false, commercial: false, extended: false },
  { label: "Anggota tim", personal: "1 orang", commercial: "3 orang", extended: "10 orang" },
  { label: "Dukungan email", personal: "Komunitas", commercial: "30 hari", extended: "Priority 12 bulan" },
  { label: "Konsultasi teknis", personal: false, commercial: false, extended: true },
  { label: "Figma source (bila ada)", personal: true, commercial: true, extended: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <Check className="mx-auto size-4 text-gold-400" aria-label="Termasuk" />;
  if (value === false) return <Minus className="mx-auto size-4 text-line-strong" aria-label="Tidak termasuk" />;
  return <span className="text-xs text-fg-muted">{value}</span>;
}

export default async function PricingPage() {
  const [services, faqs] = await Promise.all([getServices(), getFaqs()]);

  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />
      <div className="mt-6 max-w-2xl">
        <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold-400">Pricing</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-cream-50 md:text-5xl">
          Harga yang bisa <span className="gold-text">dipahami.</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
          Tidak ada paket tersembunyi. Lisensi produk dihitung dari harga dasar, layanan dihitung dari
          ruang lingkup yang disepakati dalam proposal.
        </p>
      </div>

      <section className="mt-12" aria-labelledby="lisensi">
        <SectionHeading eyebrow="Produk digital" title={<span id="lisensi">Pilih lisensi sesuai penggunaan</span>} action={<Badge tone="gold">Harga dalam IDR</Badge>} />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {LICENSE_TIERS.map((tier, index) => (
            <div
              key={tier.id}
              className={`relative flex h-full flex-col rounded-2xl border p-6 ${index === 1 ? "gold-hairline" : "border-line bg-surface-2/60"}`}
            >
              {index === 1 ? (
                <span className="absolute -top-2.5 left-6 rounded-full gold-gradient px-2.5 py-0.5 font-mono text-[0.55rem] font-bold uppercase tracking-wider text-ink-950">
                  Paling populer
                </span>
              ) : null}
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-fg">{tier.name}</h3>
                <span className="font-mono text-xs text-gold-500">×{tier.multiplier} harga dasar</span>
              </div>
              <p className="mt-1 text-xs text-fg-muted">{tier.description}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs text-fg-muted">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-gold-500" /> {feature}
                  </li>
                ))}
              </ul>
              <Link href="/collection" className={buttonVariants({ variant: index === 1 ? "gold" : "outline", className: "mt-6 w-full" })}>
                Jelajahi produk
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface-2/50">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider text-fg-muted">
                  Perbandingan
                </th>
                {LICENSE_TIERS.map((tier) => (
                  <th key={tier.id} scope="col" className="px-4 py-4 text-center font-display text-xs font-semibold text-fg">
                    {tier.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-line/60 last:border-0">
                  <th scope="row" className="px-5 py-3 text-left text-xs font-normal text-fg-muted">{row.label}</th>
                  <td className="px-4 py-3 text-center"><Cell value={row.personal} /></td>
                  <td className="px-4 py-3 text-center"><Cell value={row.commercial} /></td>
                  <td className="px-4 py-3 text-center"><Cell value={row.extended} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-mono text-[0.6rem] text-fg-subtle">
          * Harga final tertera pada halaman produk. Lisensi Extended tersedia untuk semua aset, kecuali produk gratis.
        </p>
      </section>

      <section className="mt-20" aria-labelledby="layanan-pricing">
        <SectionHeading
          eyebrow="Layanan"
          title={<span id="layanan-pricing">Paket layanan per kebutuhan</span>}
          description="Harga paket adalah titik awal. Ruang lingkup final ditentukan setelah discovery singkat."
        />
        <div className="mt-8 space-y-6">
          {services.map((service) => (
            <div key={service.slug} className="rounded-2xl border border-line bg-surface-2/50 p-5 md:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-fg">{service.name}</h3>
                  <p className="mt-1 max-w-xl text-xs text-fg-muted">{service.hero}</p>
                </div>
                <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-1 text-xs text-gold-400 hover:text-gold-300">
                  Detail layanan <ArrowUpRight className="size-3" />
                </Link>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {service.packages.map((pack) => (
                  <div key={pack.id} className="rounded-xl border border-line bg-surface p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-display text-sm font-semibold text-fg">{pack.name}</p>
                      {pack.popular ? <Badge tone="gold">Populer</Badge> : null}
                    </div>
                    <p className="mt-2 font-mono text-base font-semibold text-gold-300">{formatIDR(pack.price)}</p>
                    <p className="mt-1 font-mono text-[0.58rem] text-fg-subtle">{pack.timeline}</p>
                    <ul className="mt-3 space-y-1.5">
                      {pack.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-1.5 text-[0.68rem] text-fg-muted">
                          <Check className="mt-0.5 size-3 shrink-0 text-gold-500" /> {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="faq-pricing">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title={<span id="faq-pricing">Pertanyaan harga & lisensi</span>} />
          <Accordion items={faqs.filter((faq) => faq.category === "Lisensi" || faq.category === "Pembayaran")} defaultOpen={0} />
        </div>
      </section>

      <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-gold-500/20 bg-gradient-to-br from-ink-800 to-ink-950 p-8 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold text-cream-50">Butuh penawaran khusus?</h2>
          <p className="mt-2 max-w-xl text-sm text-fg-muted">
            Untuk project besar, tim, atau kebutuhan akademik berkelanjutan, kami menyusun proposal khusus.
          </p>
        </div>
        <Link href="/contact" className={buttonVariants({ size: "lg" })}>
          Minta penawaran <ArrowUpRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}
