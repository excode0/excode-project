import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PortfolioGrid } from "@/components/marketing/portfolio-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { getPortfolio } from "@/services/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Studi kasus project Excode: web app, mobile app, UI/UX, branding, dan pendampingan akademik dengan hasil yang terukur.",
};

export default async function PortfolioPage() {
  const portfolio = await getPortfolio();
  const featured = portfolio.filter((item) => item.featured).slice(0, 2);

  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Portfolio" }]} />
      <div className="mt-6 max-w-3xl">
        <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold-400">Selected work</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-cream-50 md:text-5xl">
          Kerja yang diukur dari <span className="gold-text">dampaknya.</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
          Setiap project punya konteks, tantangan, dan keputusan yang perlu dijelaskan. Bukan sekadar
          galeri cantik — ini cara kami menyelesaikan masalah.
        </p>
      </div>

      <div className="mt-10">
        <PortfolioGrid items={portfolio} />
      </div>

      <section className="mt-20" aria-labelledby="studi-kasus">
        <SectionHeading
          eyebrow="Studi kasus"
          title={<span id="studi-kasus">Lebih dekat ke detailnya</span>}
          description="Dua project dengan dampak paling terasa bagi klien."
        />
        <div className="mt-8 space-y-8">
          {featured.map((item, index) => (
            <article
              key={item.id}
              id={item.slug}
              className="grid gap-6 rounded-2xl border border-line bg-surface-2/50 p-6 md:grid-cols-[1fr_1.15fr] md:p-8"
            >
              <div className={`relative min-h-56 overflow-hidden rounded-xl border border-line bg-gradient-to-br ${item.accent}`}>
                <div className="noise absolute inset-0 opacity-30" />
                <div className="relative flex h-full flex-col justify-between p-5">
                  <span className="font-mono text-[0.58rem] uppercase tracking-wider text-gold-300">
                    {item.category} · {item.year}
                  </span>
                  <div>
                    <p className="font-display text-2xl font-bold tracking-tight text-cream-50">{item.metrics[0]?.value}</p>
                    <p className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">{item.metrics[0]?.label}</p>
                  </div>
                </div>
              </div>
              <div>
                <span className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">
                  {String(index + 1).padStart(2, "0")} · {item.client}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-fg">{item.title}</h3>
                <div className="mt-4 space-y-3">
                  <div>
                    <p className="font-mono text-[0.55rem] uppercase tracking-wider text-gold-500">Tantangan</p>
                    <p className="mt-1 text-xs leading-relaxed text-fg-muted">{item.challenge}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.55rem] uppercase tracking-wider text-gold-500">Solusi</p>
                    <p className="mt-1 text-xs leading-relaxed text-fg-muted">{item.solution}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.55rem] uppercase tracking-wider text-gold-500">Hasil</p>
                    <p className="mt-1 text-xs leading-relaxed text-fg-muted">{item.result}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.55rem] text-fg-subtle">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-gold-500/20 bg-gradient-to-br from-ink-800 to-ink-950 p-8 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold text-cream-50">Project-mu bisa jadi studi kasus berikutnya.</h2>
          <p className="mt-2 max-w-xl text-sm text-fg-muted">
            Ceritakan kebutuhanmu. Kami akan menilai apakah cara kerja Excode cocok dengan tujuanmu.
          </p>
        </div>
        <Link href="/services#request" className={buttonVariants({ size: "lg" })}>
          Mulai diskusi <ArrowUpRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}
