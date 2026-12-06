import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardList,
  Clock,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Accordion } from "@/components/ui/accordion";
import { ServiceRequestForm } from "@/components/marketing/service-request-form";
import { buttonVariants } from "@/components/ui/button";
import { SERVICES } from "@/lib/constants";
import { formatIDR } from "@/lib/format";
import { getFaqs, getServices } from "@/services/content";

export const metadata: Metadata = {
  title: "Services — Project Development, UI/UX & Pendampingan",
  description:
    "Layanan pengembangan project, desain UI/UX, dan pendampingan project & karya ilmiah. Ruang lingkup jelas, timeline transparan, dan deliverables terukur.",
};

export default async function ServicesPage() {
  const [services, faqs] = await Promise.all([getServices(), getFaqs()]);

  return (
    <div className="container-page pb-20 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

      <section className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold-400">
            Excode Studio
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-cream-50 md:text-5xl">
            Dari ide menjadi produk yang <span className="gold-text">benar-benar dipakai.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-fg-muted sm:text-base">
            Tiga layanan inti dengan proses yang sama: scoping jelas, eksekusi bertahap, dan handover yang
            terdokumentasi. Tanpa biaya kejutan, tanpa ruang lingkup kabur.
          </p>
          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Link href="#request" className={buttonVariants({ size: "lg" })}>
              Mulai request <ArrowRight className="size-4" />
            </Link>
            <Link href="/portfolio" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Lihat hasil kerja <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: ClipboardList, title: "Scoping transparan", text: "Ruang lingkup & estimasi tertulis sebelum mulai." },
            { icon: Clock, title: "Update berkala", text: "Preview dapat dicoba di setiap sprint." },
            { icon: MessageSquare, title: "Komunikasi jelas", text: "Satu kanal, satu penanggung jawab." },
            { icon: ShieldCheck, title: "Handover lengkap", text: "Kode, dokumentasi, dan sesi serah terima." },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface-2/60 p-4">
              <item.icon className="size-4 text-gold-400" />
              <p className="mt-2.5 font-display text-xs font-semibold text-fg">{item.title}</p>
              <p className="mt-1 text-[0.68rem] leading-relaxed text-fg-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 md:mt-20" aria-labelledby="layanan-inti">
        <SectionHeading eyebrow="Layanan inti" title={<span id="layanan-inti">Pilih jalur yang paling sesuai</span>} />
        <div className="mt-8 space-y-4">
          {services.map((service, index) => {
            const config = SERVICES[index];
            const Icon = config?.icon ?? ClipboardList;
            return (
              <Reveal key={service.slug}>
                <article className="group grid gap-6 rounded-2xl border border-line bg-surface-2/60 p-6 transition-colors hover:border-gold-500/40 md:grid-cols-[auto_1.3fr_1fr_auto] md:items-center md:p-7">
                  <span className="grid size-14 place-items-center rounded-2xl border border-gold-500/25 bg-gold-500/10 text-gold-300">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-fg">{service.name}</h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-fg-muted">{service.hero}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">Mulai dari</p>
                    <p className="font-mono text-sm font-semibold text-gold-300">{formatIDR(service.startingPrice)}</p>
                    <p className="mt-1 font-mono text-[0.6rem] text-fg-subtle">Estimasi {service.turnaround}</p>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    Detail <ArrowUpRight className="size-3.5" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-line bg-ink-900/50 p-6 md:mt-20 md:p-10" aria-labelledby="proses">
        <SectionHeading eyebrow="Proses" title={<span id="proses">Empat tahap yang selalu kami jalankan</span>} />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Discovery", text: "Memahami tujuan, pengguna, batasan, dan kriteria sukses.", duration: "2–3 hari" },
            { step: "02", title: "Proposal", text: "Ruang lingkup, biaya, timeline, dan pembagian tanggung jawab.", duration: "2–4 hari" },
            { step: "03", title: "Eksekusi", text: "Sprint bertahap dengan preview dan review terarah.", duration: "1–8 minggu" },
            { step: "04", title: "Handover", text: "Dokumentasi, pelatihan singkat, dan serah terima aset.", duration: "3–7 hari" },
          ].map((item) => (
            <div key={item.step} className="relative border-t border-line pt-4">
              <span className="absolute -top-px left-0 h-px w-10 gold-gradient" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.6rem] text-gold-500">{item.step}</span>
                <span className="font-mono text-[0.55rem] text-fg-subtle">{item.duration}</span>
              </div>
              <h3 className="mt-2 font-display text-sm font-semibold text-fg">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="request" className="mt-16 scroll-mt-24 md:mt-20" aria-labelledby="request-title">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Request project"
              title={<span id="request-title">Ceritakan, kami susun langkahnya</span>}
              description="Isi form singkat ini. Tim akan meninjau kebutuhan dan mengirim proposal awal dalam satu hari kerja."
            />
            <ul className="mt-6 space-y-3">
              {[
                "Konsultasi awal gratis, tanpa komitmen.",
                "Proposal berisi ruang lingkup, timeline, dan biaya.",
                "NDA tersedia untuk project yang bersifat rahasia.",
                "Pembayaran dua tahap setelah proposal disetujui.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-fg-muted">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-gold-500" /> {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-line bg-surface-2/60 p-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">Butuh diskusi cepat?</p>
              <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                Kirim pesan lewat WhatsApp atau email, kami balas pada hari kerja.
              </p>
              <Link href="/contact" className="mt-3 inline-flex items-center gap-1 text-xs text-gold-400 hover:text-gold-300">
                Hubungi tim <ArrowRight className="size-3" />
              </Link>
            </div>
          </div>
          <ServiceRequestForm services={services} />
        </div>
      </section>

      <section className="mt-16 md:mt-20" aria-labelledby="faq-layanan">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title={<span id="faq-layanan">Sebelum memulai</span>} description="Pertanyaan umum seputar layanan project." />
          <Accordion items={faqs.filter((faq) => faq.category === "Layanan")} defaultOpen={0} />
        </div>
      </section>
    </div>
  );
}
