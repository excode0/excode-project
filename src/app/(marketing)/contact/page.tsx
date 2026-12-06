import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ContactForm } from "@/components/marketing/contact-form";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Hubungi tim Excode Project melalui email, WhatsApp, atau Telegram untuk pertanyaan produk dan project.",
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    note: "Untuk brief, proposal, dan pertanyaan detail.",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: SITE.phone,
    href: SITE.whatsapp,
    note: "Respons cepat pada jam kerja.",
  },
  {
    icon: Send,
    label: "Telegram",
    value: "@excodeproject",
    href: SITE.telegram,
    note: "Diskusi teknis dan koordinasi project.",
  },
];

export default function ContactPage() {
  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <div className="mt-6 max-w-2xl">
        <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold-400">Contact</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-cream-50 md:text-5xl">
          Mari bicara tentang <span className="gold-text">yang ingin kamu bangun.</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
          Pertanyaan produk, rencana project, atau kebutuhan akademik — pilih kanal yang paling nyaman.
          Kami hanya butuh sedikit konteks untuk memberi jawaban yang berguna.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div>
          <div className="space-y-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="group flex items-start gap-3.5 rounded-xl border border-line bg-surface-2/50 p-4 transition-colors hover:border-gold-500/40"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-gold-500/25 bg-gold-500/10 text-gold-300">
                  <channel.icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.56rem] uppercase tracking-wider text-fg-subtle">{channel.label}</p>
                  <p className="mt-0.5 truncate font-display text-sm font-medium text-fg group-hover:text-gold-300">{channel.value}</p>
                  <p className="mt-1 text-[0.68rem] text-fg-muted">{channel.note}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-line bg-surface-2/50 p-4">
            <p className="flex items-center gap-2 font-display text-xs font-semibold text-fg">
              <MapPin className="size-3.5 text-gold-500" /> {SITE.location}
            </p>
            <p className="mt-1.5 text-[0.68rem] leading-relaxed text-fg-muted">
              Studio kami berbasis di Yogyakarta. Pertemuan tatap muka dapat dijadwalkan dengan reservasi
              terlebih dahulu.
            </p>
            <p className="mt-3 flex items-center gap-2 border-t border-line pt-3 font-mono text-[0.6rem] text-fg-subtle">
              <Clock className="size-3 text-gold-500" /> Senin–Jumat · 09.00–18.00 WIB
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-gold-500/20 bg-gold-500/[0.04] p-4">
            <p className="font-display text-xs font-semibold text-gold-300">Ingin langsung mulai project?</p>
            <p className="mt-1 text-[0.68rem] leading-relaxed text-fg-muted">
              Gunakan form request layanan untuk memberikan brief terstruktur. Estimasi awal biasanya
              dikirim dalam 1 hari kerja.
            </p>
            <Link href="/services#request" className="mt-2 inline-block text-xs text-gold-400 hover:text-gold-300">
              Buka form request →
            </Link>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
