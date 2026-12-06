"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Play, ShieldCheck, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ProductArt } from "@/components/marketing/product-art";
import { Rating } from "@/components/ui/rating";
import { formatIDR } from "@/lib/format";
import type { Product } from "@/types";

export function Hero({ products }: { products: Product[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const y = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const layer1X = useTransform(x, [-0.5, 0.5], [-14, 14]);
  const layer1Y = useTransform(y, [-0.5, 0.5], [-10, 10]);
  const layer2X = useTransform(x, [-0.5, 0.5], [22, -22]);
  const layer2Y = useTransform(y, [-0.5, 0.5], [16, -16]);
  const layer3X = useTransform(x, [-0.5, 0.5], [-30, 30]);
  const layer3Y = useTransform(y, [-0.5, 0.5], [-18, 18]);

  function onMouseMove(event: React.MouseEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  const [, secondary, tertiary] = products;

  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative overflow-hidden border-b border-line/60"
    >
      <div className="pointer-events-none absolute inset-0 radial-gold" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 noise opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] size-[520px] rounded-full bg-gold-600/10 blur-[120px]" aria-hidden="true" />

      <div className="container-page relative grid items-center gap-14 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24 lg:pt-24">
        <div className="relative z-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/5 px-3 py-1.5"
          >
            <Sparkles className="size-3 text-gold-400" />
            <span className="font-display text-[0.6rem] font-medium uppercase tracking-[0.24em] text-gold-300">
              Digital assets & studio
            </span>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[clamp(2.6rem,6.2vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-cream-50"
          >
            Build. Learn.
            <br />
            <span className="gold-text">Innovate.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-sm leading-relaxed text-fg-muted sm:text-base"
          >
            Aset digital premium dan studio pengembangan project. Beli source code, UI kit, dan template
            terkurasi — atau percayakan project, desain, dan pendampingan karya ilmiahmu pada tim Excode.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-2.5 sm:flex-row"
          >
            <Link href="/collection" className={buttonVariants({ size: "lg" })}>
              Jelajahi Collection <ArrowUpRight className="size-4" />
            </Link>
            <Link href="/services" className={buttonVariants({ variant: "outline", size: "lg" })}>
              <Play className="size-3.5 text-gold-400" /> Pesan Project
            </Link>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line/70 pt-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["NR", "SP", "BP", "AM"].map((person, index) => (
                  <span
                    key={person}
                    className="grid size-8 place-items-center rounded-full border-2 border-ink-950 font-display text-[0.55rem] font-semibold text-ink-950"
                    style={{
                      background: ["#F1D58D", "#E4BC63", "#D4A84A", "#B38A36"][index],
                    }}
                  >
                    {person}
                  </span>
                ))}
              </div>
              <div>
                <Rating value={4.9} />
                <p className="font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">
                  Dari 2.400+ ulasan
                </p>
              </div>
            </div>
            <div className="hidden h-8 w-px bg-line sm:block" />
            <div className="flex items-center gap-2 text-xs text-fg-muted">
              <ShieldCheck className="size-4 text-gold-500" />
              Lisensi jelas, pembayaran aman
            </div>
          </motion.div>
        </div>

        <div className="relative min-h-[360px] sm:min-h-[440px] lg:min-h-[520px]" aria-hidden="true">
          <div className="absolute inset-x-6 top-8 bottom-8 rounded-[2rem] border border-gold-500/15 bg-gradient-to-br from-surface-2/60 to-transparent" />
          <div className="absolute left-[8%] top-[6%] h-[78%] w-[62%] rotate-[-6deg] rounded-[1.6rem] border border-line bg-ink-900 p-3 shadow-2xl">
            <div className="flex items-center justify-between pb-2">
              <span className="font-mono text-[0.55rem] uppercase tracking-widest text-gold-500">Preview</span>
              <span className="flex gap-1">
                <i className="size-1.5 rounded-full bg-line-strong" />
                <i className="size-1.5 rounded-full bg-line-strong" />
                <i className="size-1.5 rounded-full bg-gold-500" />
              </span>
            </div>
            <div className="h-[calc(100%-1.5rem)] overflow-hidden rounded-xl border border-line">
              <ProductArt seed="hero-preview" category="source-code" className="h-full w-full" label="Next.js Storefront" />
            </div>
          </div>

          <motion.div style={reduce ? undefined : { x: layer2X, y: layer2Y }} className="absolute right-[2%] top-[14%] w-[52%]">
            <div className="rounded-2xl border border-gold-500/25 bg-surface/95 p-3 shadow-2xl backdrop-blur">
              {tertiary ? (
                <div className="flex items-center gap-2.5">
                  <div className="size-11 shrink-0 overflow-hidden rounded-lg">
                    <ProductArt seed={tertiary.slug} category={tertiary.category} compact className="size-full" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-[0.62rem] font-medium text-fg">{tertiary.name}</p>
                    <p className="font-mono text-[0.58rem] text-gold-300">{formatIDR(tertiary.price)}</p>
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>

          <motion.div style={reduce ? undefined : { x: layer3X, y: layer3Y }} className="absolute bottom-[9%] right-[3%] w-[56%]">
            <div className="rounded-2xl border border-line bg-surface/95 p-4 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-fg-subtle">Project health</span>
                <span className="rounded-full bg-success/10 px-1.5 py-0.5 font-mono text-[0.52rem] text-success">On track</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {[
                  { label: "Design system", value: 100 },
                  { label: "Implementation", value: 72 },
                  { label: "Handover", value: 30 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-[0.55rem] text-fg-muted">
                      <span>{item.label}</span>
                      <span className="font-mono">{item.value}%</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-elevated">
                      <div className="h-full rounded-full gold-gradient" style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div style={reduce ? undefined : { x: layer1X, y: layer1Y }} className="absolute bottom-[4%] left-[2%] w-[46%]">
            <div className="rounded-2xl border border-line bg-surface/95 p-3.5 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-full bg-gold-500/15 text-gold-400">
                  <ShieldCheck className="size-3.5" />
                </span>
                <div>
                  <p className="font-display text-[0.62rem] font-medium text-fg">Lisensi Extended</p>
                  <p className="font-mono text-[0.52rem] text-fg-subtle">Siap untuk client work</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="absolute -bottom-2 left-1/2 h-24 w-[70%] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />

          {secondary ? (
            <motion.div style={reduce ? undefined : { x: layer1X, y: layer3Y }} className="absolute right-[-2%] bottom-[38%] hidden w-[38%] sm:block">
              <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
                <ProductArt seed={secondary.slug} category={secondary.category} compact className="aspect-[4/3]" />
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>

      <div className="container-page relative grid grid-cols-2 gap-px overflow-hidden rounded-t-2xl border border-b-0 border-line bg-line/70 sm:grid-cols-4">
        {[
          { value: "489+", label: "Aset digital" },
          { value: "214+", label: "Project selesai" },
          { value: "4.9/5", label: "Rating rata-rata" },
          { value: "3.200+", label: "Klien & mahasiswa" },
        ].map((stat) => (
          <div key={stat.label} className="bg-ink-950/90 px-5 py-4">
            <p className="font-display text-xl font-bold text-cream-50 md:text-2xl">{stat.value}</p>
            <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.15em] text-fg-subtle">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
