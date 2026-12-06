import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { formatShortDate } from "@/lib/format";
import { getBlogPosts } from "@/services/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Catatan tim Excode tentang product, design, engineering, akademik, dan bisnis produk digital.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const rest = posts.filter((post) => post.slug !== featured.slug);

  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <div className="mt-6 max-w-2xl">
        <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold-400">Journal</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-cream-50 md:text-5xl">
          Catatan dari <span className="gold-text">dalam proses.</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
          Yang kami pelajari saat membangun produk, mengerjakan project, dan mendampingi pembelajaran.
        </p>
      </div>

      <Link
        href={`/blog/${featured.slug}`}
        className="group mt-10 grid overflow-hidden rounded-2xl border border-line bg-surface-2/60 transition-colors hover:border-gold-500/40 md:grid-cols-[1.1fr_1fr]"
      >
        <div className={`relative min-h-56 overflow-hidden bg-gradient-to-br ${featured.category === "Design" ? "from-gold-500/25" : featured.category === "Engineering" ? "from-cream-100/10" : "from-gold-700/30"} via-ink-900 to-ink-950 p-7`}>
          <div className="noise absolute inset-0 opacity-30" />
          <div className="relative flex h-full flex-col justify-between">
            <Badge tone="gold">{featured.category}</Badge>
            <div>
              <p className="font-display text-[0.6rem] uppercase tracking-[0.3em] text-gold-400">Featured</p>
              <p className="mt-2 font-display text-xl font-semibold text-cream-50">{featured.title}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center p-6 md:p-8">
          <div className="flex items-center gap-3 font-mono text-[0.6rem] text-fg-subtle">
            <span>{featured.author}</span>
            <span className="size-0.5 rounded-full bg-line-strong" />
            <span>{formatShortDate(featured.date)}</span>
            <span className="flex items-center gap-1"><Clock className="size-2.5" /> {featured.readingTime} menit</span>
          </div>
          <h2 className="mt-3 font-display text-xl font-bold leading-snug text-fg group-hover:text-cream-50 md:text-2xl">
            {featured.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">{featured.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-gold-400">
            Baca artikel <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </Link>

      <section className="mt-14" aria-labelledby="artikel">
        <SectionHeading eyebrow="Semua artikel" title={<span id="artikel">Terbaru dari tim</span>} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface-2/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40"
            >
              <div className="flex items-center justify-between">
                <Badge tone="outline">{post.category}</Badge>
                <span className="flex items-center gap-1 font-mono text-[0.55rem] text-fg-subtle">
                  <Clock className="size-2.5" /> {post.readingTime} menit
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-semibold leading-snug text-fg group-hover:text-cream-50">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-fg-muted">{post.excerpt}</p>
              <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
                <span className="font-mono text-[0.58rem] text-fg-subtle">{post.author}</span>
                <span className="font-mono text-[0.58rem] text-fg-subtle">{formatShortDate(post.date)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
