import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { formatShortDate } from "@/lib/format";
import { blogPosts } from "@/mocks/content";
import { getBlogPostBySlug, getBlogPosts } from "@/services/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Artikel tidak ditemukan" };
  return { title: post.title, description: post.excerpt };
}

function slugifyHeading(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();
  const posts = await getBlogPosts();
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
      />
      <Link href="/blog" className="mt-6 inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-gold-300">
        <ArrowLeft className="size-3.5" /> Semua artikel
      </Link>

      <div className="mx-auto mt-6 max-w-3xl">
        <Badge tone="gold">{post.category}</Badge>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-cream-50 md:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-fg-muted">{post.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-line py-4">
          <div className="flex items-center gap-2.5">
            <Avatar initials={post.author.split(" ").map((part) => part[0]).join("")} size="sm" />
            <div>
              <p className="font-display text-xs font-semibold text-fg">{post.author}</p>
              <p className="font-mono text-[0.55rem] text-fg-subtle">Excode Project</p>
            </div>
          </div>
          <span className="font-mono text-[0.62rem] text-fg-subtle">{formatShortDate(post.date)}</span>
          <span className="flex items-center gap-1 font-mono text-[0.62rem] text-fg-subtle">
            <Clock className="size-3" /> {post.readingTime} menit baca
          </span>
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[0.35fr_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-fg-subtle">Daftar isi</p>
          <nav aria-label="Daftar isi artikel" className="mt-3 space-y-1 border-l border-line">
            {post.content.map((section) => (
              <a
                key={section.heading}
                href={`#${slugifyHeading(section.heading)}`}
                className="block border-l border-transparent py-1.5 pl-3 text-xs text-fg-muted transition-colors hover:border-gold-500 hover:text-gold-300"
              >
                {section.heading}
              </a>
            ))}
          </nav>
          <div className="mt-6 rounded-xl border border-line bg-surface-2/60 p-4">
            <p className="font-mono text-[0.55rem] uppercase tracking-wider text-gold-500">Tags</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.55rem] text-fg-subtle">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>

        <article className="min-w-0">
          {post.content.map((section) => (
            <section key={section.heading} id={slugifyHeading(section.heading)} className="scroll-mt-24 [&+section]:mt-8">
              <h2 className="font-display text-xl font-bold text-cream-50">{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="mt-3 text-sm leading-[1.8] text-fg-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-gold-500/20 bg-gold-500/[0.04] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-sm font-semibold text-fg">Butuh bantuan menerapkan ini?</p>
              <p className="mt-1 text-xs text-fg-muted">Tim Excode siap mendiskusikan konteks project-mu.</p>
            </div>
            <Link href="/contact" className="inline-flex items-center gap-1 text-xs font-medium text-gold-300 hover:text-gold-200">
              Diskusi <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </article>
      </div>

      <section className="mt-16 border-t border-line pt-10">
        <h2 className="font-display text-lg font-semibold text-fg">Artikel lain</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="group rounded-xl border border-line bg-surface-2/50 p-4 transition-colors hover:border-gold-500/40"
            >
              <span className="font-mono text-[0.55rem] uppercase tracking-wider text-gold-500">{item.category}</span>
              <h3 className="mt-2 font-display text-sm font-semibold leading-snug text-fg group-hover:text-cream-50">{item.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-fg-muted">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
