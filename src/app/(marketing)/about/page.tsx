import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Logo } from "@/components/brand/logo";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";
import { getTeam } from "@/services/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Cerita, visi, misi, dan tim di balik Excode Project — studio digital asal Yogyakarta yang membangun produk sekaligus berbagi pengetahuan.",
};

const values = [
  { icon: Target, title: "Hasil di atas kesan", text: "Kami mengukur keberhasilan dari dampak nyata pada pengguna dan bisnis klien." },
  { icon: ShieldCheck, title: "Jelas sejak awal", text: "Ruang lingkup, lisensi, dan biaya dituliskan agar tidak ada kejutan di tengah jalan." },
  { icon: HeartHandshake, title: "Etika tidak dinegosiasikan", text: "Terutama pada pendampingan akademik: kami membimbing, bukan menggantikan proses belajar." },
  { icon: Lightbulb, title: "Berbagi pengetahuan", text: "Setiap project menyisakan dokumentasi dan pelajaran yang kami bagikan terbuka." },
];

const timeline = [
  { year: "2023", title: "Dimulai dari satu repo", text: "Excode lahir dari kebiasaan menulis starter kit internal dan membagikannya ke komunitas kampus." },
  { year: "2024", title: "Marketplace pertama", text: "Produk digital pertama diluncurkan: template admin dashboard dan UI kit untuk developer lokal." },
  { year: "2025", title: "Studio berkembang", text: "Tim bertambah ke enam orang dengan layanan project development dan design end-to-end." },
  { year: "2026", title: "Mentorship akademik", text: "Program pendampingan karya ilmiah berjalan terstruktur dengan 120+ mahasiswa terbantu." },
];

export default async function AboutPage() {
  const team = await getTeam();

  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold-400">Tentang Excode</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-cream-50 md:text-5xl">
            Studio kecil dengan <span className="gold-text">standar besar.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-fg-muted sm:text-base">
            Excode Project adalah marketplace aset digital dan studio pengembangan yang berpusat di
            Yogyakarta. Kami membuat produk yang kami gunakan sendiri, lalu membagikannya — dan mengerjakan
            project dengan proses yang sama rapi.
          </p>
          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/services" className={buttonVariants({ size: "lg" })}>
              Lihat layanan <ArrowUpRight className="size-4" />
            </Link>
            <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Hubungi kami
            </Link>
          </div>
        </div>
        <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-3xl border border-gold-500/20 bg-ink-900 p-10">
          <div className="pointer-events-none absolute inset-0 radial-gold" />
          <div className="pointer-events-none absolute inset-0 noise opacity-30" />
          <div className="relative scale-125">
            <Logo />
          </div>
          <span className="absolute bottom-5 left-5 font-mono text-[0.55rem] uppercase tracking-[0.25em] text-fg-subtle">
            Est. 2023 · Yogyakarta
          </span>
        </div>
      </section>

      <section className="mt-16 grid gap-4 md:grid-cols-3" aria-labelledby="visi-misi">
        <div className="rounded-2xl border border-line bg-surface-2/60 p-6 md:col-span-1">
          <Compass className="size-5 text-gold-400" />
          <h2 id="visi-misi" className="mt-4 font-display text-lg font-semibold text-fg">Visi</h2>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">
            Menjadi rumah bagi developer dan kreator Indonesia untuk membangun produk berkualitas tanpa
            memulai dari nol setiap kali.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface-2/60 p-6 md:col-span-2">
          <Target className="size-5 text-gold-400" />
          <h2 className="mt-4 font-display text-lg font-semibold text-fg">Misi</h2>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {[
              "Menghadirkan aset digital dengan standar produksi dan dokumentasi jelas.",
              "Mengerjakan project dengan ruang lingkup dan timeline transparan.",
              "Mendampingi pembelajaran akademik secara etis dan terstruktur.",
              "Membangun komunitas yang berbagi pengetahuan secara terbuka.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-fg-muted">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-gold-500" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="nilai">
        <SectionHeading eyebrow="Nilai" title={<span id="nilai">Empat prinsip yang kami jaga</span>} />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.05}>
              <div className="h-full rounded-xl border border-line bg-surface-2/50 p-5">
                <value.icon className="size-5 text-gold-400" />
                <h3 className="mt-3.5 font-display text-sm font-semibold text-fg">{value.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{value.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="perjalanan">
        <SectionHeading eyebrow="Perjalanan" title={<span id="perjalanan">Tumbuh bertahap, tetap terarah</span>} />
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {timeline.map((item, index) => (
            <li key={item.year} className="relative rounded-xl border border-line bg-surface-2/50 p-5">
              <span className="font-mono text-xs text-gold-400">{item.year}</span>
              <h3 className="mt-2 font-display text-sm font-semibold text-fg">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{item.text}</p>
              {index < timeline.length - 1 ? (
                <span className="absolute top-1/2 -right-4 hidden h-px w-4 bg-gold-500/40 md:block" aria-hidden="true" />
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16" aria-labelledby="tim-excode">
        <SectionHeading
          eyebrow="Tim"
          title={<span id="tim-excode">Enam orang, satu standar</span>}
          description="Senior dan generalis yang terbiasa bekerja langsung dengan klien."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div key={member.id} className="rounded-2xl border border-line bg-surface-2/60 p-5">
              <div className="flex items-center gap-3.5">
                <span
                  className="grid size-14 place-items-center rounded-full border border-white/10 font-display text-lg font-bold text-ink-950"
                  style={{ background: `linear-gradient(135deg, ${member.accent}, #8A6A28)` }}
                >
                  {member.initials}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-fg">{member.name}</h3>
                  <p className="font-mono text-[0.6rem] uppercase tracking-wider text-gold-500">{member.role}</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-fg-muted">{member.bio}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {member.skills.map((skill) => (
                  <span key={skill} className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.55rem] text-fg-subtle">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-line bg-ink-900/50 p-6 md:p-10" aria-labelledby="tools">
        <SectionHeading eyebrow="Tools" title={<span id="tools">Teknologi yang kami pakai sehari-hari</span>} />
        <div className="mt-6 flex flex-wrap gap-2">
          {["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "Flutter", "Supabase", "PostgreSQL", "Prisma", "Figma", "Framer Motion", "Playwright", "Docker", "Vercel"].map((tool) => (
            <span key={tool} className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[0.65rem] text-fg-muted">
              {tool}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
