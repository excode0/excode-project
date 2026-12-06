import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Clock, Layers, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { SERVICES, type ServiceSlug } from "@/lib/constants";
import { formatIDR } from "@/lib/format";
import { serviceDetails } from "@/mocks/content";
import { getServiceBySlug } from "@/services/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug as ServiceSlug);
  if (!service) return { title: "Layanan tidak ditemukan" };
  return {
    title: service.name,
    description: service.hero,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug as ServiceSlug);
  if (!service) notFound();
  const config = SERVICES.find((item) => item.slug === service.slug);
  const Icon = config?.icon ?? Layers;
  const otherServices = serviceDetails.filter((item) => item.slug !== service.slug);

  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />

      <section className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl border border-gold-500/25 bg-gold-500/10 text-gold-300">
              <Icon className="size-5" />
            </span>
            <div>
              <Badge tone="gold">Service</Badge>
              <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">
                Estimasi {service.turnaround}
              </p>
            </div>
          </div>
          <h1 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight text-cream-50 md:text-4xl">
            {service.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fg-muted sm:text-base">{service.overview}</p>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/services#request" className={buttonVariants({ size: "lg" })}>
              Request layanan ini <ArrowRight className="size-4" />
            </Link>
            <Link href="/portfolio" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Lihat portfolio
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Mulai dari", value: formatIDR(service.startingPrice) },
              { label: "Estimasi", value: service.turnaround },
              { label: "Revisi", value: "Terjadwal & transparan" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-line bg-surface-2/60 p-4">
                <p className="font-mono text-[0.56rem] uppercase tracking-wider text-fg-subtle">{item.label}</p>
                <p className="mt-1 font-display text-sm font-semibold text-fg">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gold-500/20 bg-surface-2/70 p-6 glow-gold">
          <h2 className="font-display text-base font-semibold text-fg">Yang kamu terima</h2>
          <ul className="mt-4 space-y-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                <Check className="mt-0.5 size-4 shrink-0 text-gold-500" /> {item}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
            {service.tools.map((tool) => (
              <span key={tool} className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.58rem] text-fg-subtle">
                {tool}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[0.65rem] text-fg-muted">
            <ShieldCheck className="size-3.5 shrink-0 text-gold-500" /> Source code & aset menjadi milikmu setelah pelunasan.
          </div>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="proses-layanan">
        <SectionHeading eyebrow="Proses" title={<span id="proses-layanan">Bagaimana kami mengerjakannya</span>} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.05}>
              <div className="relative h-full rounded-xl border border-line bg-surface-2/50 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-gold-500">0{index + 1}</span>
                  <span className="flex items-center gap-1 font-mono text-[0.55rem] text-fg-subtle">
                    <Clock className="size-2.5" /> {step.duration}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-fg">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="paket-layanan">
        <SectionHeading
          eyebrow="Paket"
          title={<span id="paket-layanan">Pilih Skala yang Sesuai</span>}
          description="Semua paket mencakup scoping, eksekusi, dan handover. Perbedaan utama ada pada cakupan dan durasi."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {service.packages.map((pack) => (
            <div
              key={pack.id}
              className={`relative flex h-full flex-col rounded-2xl border p-6 ${
                pack.popular ? "gold-hairline" : "border-line bg-surface-2/60"
              }`}
            >
              {pack.popular ? (
                <span className="absolute -top-2.5 left-6 rounded-full gold-gradient px-2.5 py-0.5 font-mono text-[0.55rem] font-bold uppercase tracking-wider text-ink-950">
                  Paling dipilih
                </span>
              ) : null}
              <div className="flex items-start justify-between">
                <h3 className="font-display text-lg font-semibold text-fg">{pack.name}</h3>
                <span className="font-mono text-[0.58rem] text-fg-subtle">{pack.timeline}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">{pack.description}</p>
              <p className="mt-4 font-mono text-xl font-semibold text-gold-300">{formatIDR(pack.price)}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {pack.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs text-fg-muted">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-gold-500" /> {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/services#request"
                className={buttonVariants({ variant: pack.popular ? "gold" : "outline", className: "mt-6 w-full" })}
              >
                Pilih {pack.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="faq-detail">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHeading
            eyebrow="FAQ"
            title={<span id="faq-detail">Pertanyaan seputar layanan</span>}
            description="Belum menemukan jawaban? Hubungi kami untuk diskusi lebih detail."
          />
          <Accordion items={service.faqs} defaultOpen={0} />
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-gold-500/20 bg-gradient-to-br from-ink-800 to-ink-950 p-8 md:p-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-[0.6rem] uppercase tracking-[0.3em] text-gold-400">Langkah berikutnya</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-cream-50 md:text-3xl">
              Siap memulai {service.name.toLowerCase()}?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-fg-muted">
              Kirim brief singkat. Kami akan menghubungi dengan pertanyaan lanjutan dan estimasi awal.
            </p>
          </div>
          <Link href="/services#request" className={buttonVariants({ size: "lg" })}>
            Mulai request <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Layanan lain" title="Jelajahi layanan lainnya" />
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {otherServices.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="group flex items-center justify-between rounded-xl border border-line bg-surface-2/50 p-5 transition-colors hover:border-gold-500/40"
            >
              <div>
                <h3 className="font-display text-sm font-semibold text-fg">{item.name}</h3>
                <p className="mt-1 text-xs text-fg-muted">{item.hero}</p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-fg-subtle transition-colors group-hover:text-gold-300" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
