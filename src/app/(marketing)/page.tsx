import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Compass,
  Layers,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Hero } from "@/components/marketing/hero";
import { FeaturedCarousel } from "@/components/marketing/featured-carousel";
import { TestimonialsCarousel } from "@/components/marketing/testimonials-carousel";
import { ProductCard } from "@/components/marketing/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CountUp } from "@/components/shared/count-up";
import { Accordion } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { Rating } from "@/components/ui/rating";
import { CATEGORIES, LICENSE_TIERS, SERVICES } from "@/lib/constants";
import { formatIDR } from "@/lib/format";
import { getFeaturedProducts, getProducts } from "@/services/products";
import { getFaqs, getHomeContent, getServices } from "@/services/content";

const process = [
  {
    step: "01",
    title: "Pilih atau ceritakan",
    description: "Jelajahi aset digital, atau kirim brief project dengan kebutuhan dan targetmu.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Kami susun ruang lingkup",
    description: "Tim menyiapkan rekomendasi, estimasi, dan timeline yang transparan sebelum mulai.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Eksekusi & review",
    description: "Pengerjaan bertahap dengan preview yang bisa dicoba dan revisi terarah.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Serah terima & dukungan",
    description: "Source code, dokumentasi, dan pendampingan setelah rilis agar semuanya berjalan.",
    icon: Rocket,
  },
];

export default async function HomePage() {
  const [featured, bestSellers, home, services, faqs] = await Promise.all([
    getFeaturedProducts(8),
    getProducts({ sort: "terlaris" }),
    getHomeContent(),
    getServices(),
    getFaqs(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Excode Project",
    url: "https://excodeproject.com",
    logo: "https://excodeproject.com/brand/pp.png",
    description:
      "Marketplace aset digital premium dan studio pengembangan project, desain UI/UX, serta pendampingan karya ilmiah.",
    sameAs: [
      "https://instagram.com/excodeproject",
      "https://github.com/excodeproject",
      "https://linkedin.com/company/excodeproject",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "hello@excodeproject.com",
      availableLanguage: ["id", "en"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero products={bestSellers.slice(0, 3)} />

      {/* Categories */}
      <section className="container-page py-16 md:py-24" aria-labelledby="categories-title">
        <SectionHeading
          eyebrow="Kategori"
          title={
            <span id="categories-title">
              Semua yang dibutuhkan untuk <span className="gold-text">membangun lebih cepat</span>
            </span>
          }
          description="Tujuh kategori aset digital yang dirancang dengan standar produksi, bukan sekadar file mentah."
          action={
            <Link href="/collection" className={buttonVariants({ variant: "outline", size: "sm" })}>
              Lihat semua aset <ArrowUpRight className="size-3.5" />
            </Link>
          }
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <Reveal key={category.slug} delay={index * 0.04}>
                <Link
                  href={`/collection?category=${category.slug}`}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface-2/60 p-5 transition-all duration-400 ease-brand hover:-translate-y-1 hover:border-gold-500/40 ${
                    index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="pointer-events-none absolute right-0 top-0 size-32 rounded-full bg-gold-500/5 blur-2xl transition-opacity group-hover:bg-gold-500/10" />
                  <div className="flex items-start justify-between">
                    <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-gold-400">
                      <Icon className="size-4.5" />
                    </span>
                    <span className="font-mono text-[0.6rem] text-fg-subtle">{category.count} aset</span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-base font-semibold text-fg">{category.name}</h3>
                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-fg-muted">{category.description}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-display text-[0.62rem] uppercase tracking-[0.18em] text-gold-500 opacity-0 transition-opacity group-hover:opacity-100">
                    Jelajahi <ArrowRight className="size-3" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={0.28}>
            <Link
              href="/collection"
              className="group flex h-full min-h-36 flex-col items-start justify-between rounded-2xl border border-dashed border-line p-5 transition-colors hover:border-gold-500/40"
            >
              <span className="grid size-10 place-items-center rounded-xl border border-gold-500/30 bg-gold-500/10 text-gold-400">
                <ArrowUpRight className="size-4.5" />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-fg">Lihat seluruh katalog</h3>
                <p className="mt-1 text-xs text-fg-muted">30+ produk siap unduh.</p>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured collection */}
      <section className="border-y border-line/70 bg-ink-900/40 py-16 md:py-24" aria-labelledby="featured-title">
        <div className="container-page">
          <SectionHeading
            eyebrow="Featured"
            title={<span id="featured-title">Koleksi pilihan bulan ini</span>}
            description="Produk yang paling sering dipakai tim produk dan developer untuk memulai lebih cepat."
            action={
              <Link href="/collection" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                Semua produk <ChevronRight className="size-3.5" />
              </Link>
            }
          />
          <div className="mt-8">
            <FeaturedCarousel products={featured} />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-page py-16 md:py-24" aria-labelledby="process-title">
        <SectionHeading
          eyebrow="Cara kerja"
          title={<span id="process-title">Dari brief sampai rilis, tanpa kejutan</span>}
          description="Proses yang sama kami pakai untuk aset digital maupun project custom: jelas, terukur, dan terdokumentasi."
          align="center"
        />
        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute top-6 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent lg:block" aria-hidden="true" />
          {process.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={index * 0.08} className="relative">
                <div className="relative z-10 mb-5 flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full border border-gold-500/30 bg-ink-950 text-gold-400">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-gold-600">{item.step}</span>
                </div>
                <h3 className="font-display text-sm font-semibold text-fg">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-line/70 bg-ink-900/40 py-16 md:py-24" aria-labelledby="services-title">
        <div className="container-page">
          <SectionHeading
            eyebrow="Layanan"
            title={<span id="services-title">Butuh tim, bukan sekadar file?</span>}
            description="Tiga layanan inti Excode untuk membawa idemu dari konsep menjadi produk yang bisa dipakai."
            action={
              <Link href="/services" className={buttonVariants({ variant: "outline", size: "sm" })}>
                Lihat detail layanan <ArrowUpRight className="size-3.5" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {services.map((service, index) => {
              const config = SERVICES[index];
              const Icon = config?.icon ?? Sparkles;
              return (
                <Reveal key={service.slug} delay={index * 0.06}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-2/70 p-6 transition-all duration-400 ease-brand hover:-translate-y-1 hover:border-gold-500/45 md:p-7"
                  >
                    <div className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${config?.accent ?? "from-gold-500/15"} to-transparent opacity-60`} />
                    <div className="relative flex items-start justify-between">
                      <span className="grid size-11 place-items-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-300">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="relative mt-8 font-display text-xl font-semibold text-fg">{service.name}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-fg-muted">{service.hero}</p>
                    <ul className="relative mt-5 space-y-2">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-fg-muted">
                          <Check className="size-3.5 shrink-0 text-gold-500" /> {item}
                        </li>
                      ))}
                    </ul>
                    <div className="relative mt-auto flex items-end justify-between pt-7">
                      <div>
                        <p className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">Mulai dari</p>
                        <p className="font-mono text-sm font-semibold text-gold-300">{formatIDR(service.startingPrice)}</p>
                      </div>
                      <span className="grid size-9 place-items-center rounded-full border border-line text-fg-muted transition-all group-hover:border-gold-500/50 group-hover:text-gold-300">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-page py-16 md:py-20" aria-label="Statistik Excode">
        <div className="relative overflow-hidden rounded-3xl border border-gold-500/20 bg-gradient-to-br from-surface-2 to-ink-950 p-8 md:p-12">
          <div className="pointer-events-none absolute inset-0 radial-gold" />
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Aset digital terkurasi", value: 489, suffix: "+" },
              { label: "Project terselesaikan", value: 214, suffix: "+" },
              { label: "Klien & mahasiswa", value: 3200, suffix: "+" },
              { label: "Rating rata-rata", value: 4.9, suffix: "/5", decimals: 1 },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold tracking-tight text-cream-50 md:text-4xl">
                  <CountUp to={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
                </p>
                <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-fg-subtle">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="relative mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <span className="flex items-center gap-1.5 text-xs text-fg-muted">
              <ShieldCheck className="size-3.5 text-gold-500" /> Garansi kualitas
            </span>
            <span className="flex items-center gap-1.5 text-xs text-fg-muted">
              <MessagesSquare className="size-3.5 text-gold-500" /> Dukungan responsif
            </span>
            <span className="flex items-center gap-1.5 text-xs text-fg-muted">
              <Users className="size-3.5 text-gold-500" /> Tim lintas disiplin
            </span>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="container-page py-8 md:py-14" aria-labelledby="portfolio-title">
        <SectionHeading
          eyebrow="Portfolio"
          title={<span id="portfolio-title">Kerja yang berbicara lewat hasil</span>}
          description="Beberapa project pilihan dari tim Excode. Setiap studi kasus memuat tantangan, solusi, dan dampaknya."
          action={
            <Link href="/portfolio" className={buttonVariants({ variant: "outline", size: "sm" })}>
              Semua portfolio <ArrowUpRight className="size-3.5" />
            </Link>
          }
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {home.portfolio.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <Link
                href={`/portfolio#${item.slug}`}
                className={`group relative block overflow-hidden rounded-2xl border border-line bg-gradient-to-br ${item.accent} p-6 transition-all duration-400 hover:-translate-y-1 hover:border-gold-500/40`}
              >
                <div className="noise absolute inset-0 opacity-30" />
                <div className="relative flex h-full min-h-64 flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-wider text-gold-300">
                    <span>{item.category}</span>
                    <span>{item.year}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-cream-50">{item.title}</h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-fg-muted">{item.summary}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">
                        {item.client}
                      </span>
                      <span className="grid size-8 place-items-center rounded-full border border-white/15 text-cream-100 transition-colors group-hover:bg-gold-500 group-hover:text-ink-950">
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="container-page py-16 md:py-24" aria-labelledby="team-title">
        <SectionHeading
          eyebrow="Tim"
          title={<span id="team-title">Orang-orang di balik Excode</span>}
          description="Tim kecil dengan keahlian yang saling melengkapi. Bekerja langsung dengan orang yang mengerjakan project-mu."
          action={
            <Link href="/about" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              Tentang kami <ChevronRight className="size-3.5" />
            </Link>
          }
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {home.team.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.04}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface-2/60 p-5">
                <div className="flex items-center gap-3.5">
                  <span
                    className="grid size-14 shrink-0 place-items-center rounded-full border border-white/10 font-display text-lg font-bold text-ink-950"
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
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3.5">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-line/70 bg-ink-900/40 py-16 md:py-24" aria-labelledby="testimonials-title">
        <div className="container-page">
          <SectionHeading
            eyebrow="Testimoni"
            title={<span id="testimonials-title">Dipercaya oleh yang sudah mencoba</span>}
            description="Dari founder dan product manager sampai mahasiswa yang sedang menyelesaikan studinya."
            align="center"
          />
          <div className="mt-8">
            <TestimonialsCarousel items={home.testimonials} />
          </div>
          <div className="mt-6 flex items-center justify-center gap-2">
            <Rating value={4.9} />
            <span className="text-xs text-fg-muted">dari 2.400+ ulasan terverifikasi</span>
          </div>
        </div>
      </section>

      {/* License teaser */}
      <section className="container-page py-16 md:py-24" aria-labelledby="license-title">
        <SectionHeading
          eyebrow="Lisensi"
          title={<span id="license-title">Lisensi yang jelas, tanpa ambiguitas</span>}
          description="Pilih tingkat penggunaan sesuai kebutuhan. Semua lisensi menyertakan update minor dan akses library."
          action={
            <Link href="/pricing" className={buttonVariants({ variant: "outline", size: "sm" })}>
              Bandingkan lisensi <ArrowUpRight className="size-3.5" />
            </Link>
          }
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {LICENSE_TIERS.map((tier, index) => (
            <Reveal key={tier.id} delay={index * 0.06}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-6 ${
                  index === 1 ? "gold-hairline" : "border-line bg-surface-2/60"
                }`}
              >
                {index === 1 ? (
                  <span className="absolute -top-2.5 left-6 rounded-full gold-gradient px-2.5 py-0.5 font-mono text-[0.55rem] font-bold uppercase tracking-wider text-ink-950">
                    Paling populer
                  </span>
                ) : null}
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-fg">{tier.name}</h3>
                  <span className="font-mono text-[0.6rem] text-gold-500">×{tier.multiplier}</span>
                </div>
                <p className="mt-1 text-xs text-fg-muted">{tier.description}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs text-fg-muted">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-gold-500" /> {feature}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 rounded-lg border border-line bg-surface px-3 py-2 font-mono text-[0.6rem] text-fg-subtle">
                  Harga mengikuti produk · mulai dari lisensi personal
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="container-page pb-16 md:pb-24" aria-labelledby="bestseller-title">
        <SectionHeading
          eyebrow="Terlaris"
          title={<span id="bestseller-title">Yang paling banyak dibeli</span>}
          description="Pilihan aman jika kamu ingin mulai dari produk yang sudah terbukti."
          action={
            <Link href="/collection?sort=terlaris" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              Semua terlaris <ChevronRight className="size-3.5" />
            </Link>
          }
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page pb-16 md:pb-24" aria-labelledby="faq-title">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title={<span id="faq-title">Pertanyaan yang sering muncul</span>}
              description="Belum menemukan jawaban? Tim kami biasanya merespons dalam satu hari kerja."
            />
            <Link href="/contact" className={buttonVariants({ variant: "outline", size: "sm", className: "mt-6" })}>
              Hubungi kami <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <Accordion items={faqs.slice(0, 5)} defaultOpen={0} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-page pb-4" aria-labelledby="cta-title">
        <div className="relative overflow-hidden rounded-3xl border border-gold-500/25 bg-gradient-to-br from-ink-800 via-ink-950 to-ink-950 px-6 py-14 text-center md:px-12 md:py-20">
          <div className="pointer-events-none absolute inset-0 radial-gold" />
          <div className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[80%] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.35em] text-gold-400">
              Build · Learn · Innovate
            </p>
            <h2 id="cta-title" className="mt-4 font-display text-3xl font-bold leading-tight text-cream-50 md:text-4xl">
              Siap membangun sesuatu yang <span className="gold-text">layak dipakai?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-fg-muted">
              Mulai dari aset digital yang siap unduh, atau ceritakan project-mu dan kami bantu menyusun langkahnya.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
              <Link href="/collection" className={buttonVariants({ size: "lg" })}>
                Mulai dari Collection <ArrowUpRight className="size-4" />
              </Link>
              <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Diskusikan project
              </Link>
            </div>
            <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-fg-subtle">
              Respons rata-rata &lt; 1 hari kerja
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
