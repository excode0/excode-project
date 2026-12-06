"use client";

import { useState } from "react";
import { Eye, FileText, LayoutTemplate, Pencil, Plus, Save, Sparkles, Star } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Field, Textarea } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { faqs, blogPosts } from "@/mocks/content";
import { formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";

const sections = [
  { id: "hero", title: "Hero homepage", description: "Headline, subcopy, dan CTA utama." },
  { id: "featured", title: "Featured collection", description: "Kurasi produk unggulan bulan ini." },
  { id: "services", title: "Services highlight", description: "Tiga kartu layanan inti." },
  { id: "testimonials", title: "Testimonials", description: "Testimoni terpilih untuk homepage." },
  { id: "cta", title: "Closing CTA", description: "Banner ajakan di akhir halaman." },
];

export default function ContentPage() {
  const [tab, setTab] = useState<"home" | "faq" | "blog" | "banner">("home");
  const [enabled, setEnabled] = useState<Record<string, boolean>>({ hero: true, featured: true, services: true, testimonials: true, cta: true });
  const [faqState, setFaqState] = useState(faqs.map((faq) => ({ ...faq, published: true })));

  return (
    <div>
      <PageHeader
        eyebrow="CMS"
        title="Content"
        description="Kelola konten marketing: homepage, FAQ, blog, dan banner."
        actions={
          <Button size="sm" onClick={() => toast.success("Konten disimpan", { description: "Perubahan dipublikasikan (demo)." })}>
            <Save className="size-3.5" /> Simpan & publikasikan
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap gap-1 rounded-xl border border-line bg-surface-2/50 p-1">
        {[
          { id: "home" as const, label: "Homepage", icon: LayoutTemplate },
          { id: "faq" as const, label: "FAQ", icon: FileText },
          { id: "blog" as const, label: "Blog", icon: Pencil },
          { id: "banner" as const, label: "Banners", icon: Sparkles },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[0.68rem] transition-colors",
              tab === item.id ? "bg-elevated text-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            <item.icon className="size-3.5" /> {item.label}
          </button>
        ))}
      </div>

      {tab === "home" ? (
        <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
          <Panel title="Section homepage" description="Aktifkan atau nonaktifkan blok konten">
            <ul className="space-y-2">
              {sections.map((section) => (
                <li key={section.id} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3.5 py-3">
                  <div>
                    <p className="text-[0.7rem] font-medium text-fg">{section.title}</p>
                    <p className="mt-0.5 text-[0.62rem] text-fg-muted">{section.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={enabled[section.id]} onCheckedChange={(checked) => setEnabled({ ...enabled, [section.id]: checked })} />
                    <button type="button" aria-label={`Edit ${section.title}`} onClick={() => toast.info("Editor section", { description: section.title })} className="text-fg-subtle hover:text-gold-300">
                      <Pencil className="size-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Preview konten" description="Ringkasan tampilan hero saat ini">
            <div className="rounded-xl border border-line bg-ink-950 p-5">
              <p className="font-display text-[0.55rem] uppercase tracking-[0.28em] text-gold-400">Build · Learn · Innovate</p>
              <p className="mt-3 font-display text-2xl font-extrabold leading-tight text-cream-50">
                Build. Learn. <span className="gold-text">Innovate.</span>
              </p>
              <p className="mt-2 text-[0.65rem] leading-relaxed text-cream-400">
                Aset digital premium dan studio pengembangan project untuk developer, kreator, dan mahasiswa.
              </p>
              <div className="mt-4 flex gap-2">
                <span className="rounded-md gold-gradient px-2.5 py-1 font-display text-[0.55rem] font-semibold text-ink-950">Jelajahi</span>
                <span className="rounded-md border border-line px-2.5 py-1 font-display text-[0.55rem] text-cream-100">Pesan project</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="mt-3 w-full" onClick={() => toast.info("Membuka preview homepage")}>
              <Eye className="size-3.5" /> Lihat homepage
            </Button>
          </Panel>
        </div>
      ) : null}

      {tab === "faq" ? (
        <Panel title="FAQ" description={`${faqState.length} pertanyaan`} action={<Button size="sm" variant="outline" onClick={() => toast.info("Tambah FAQ")}><Plus className="size-3" /> Tambah</Button>} bodyClassName="p-0">
          <ul className="divide-y divide-line/60">
            {faqState.map((faq, index) => (
              <li key={faq.question} className="flex items-start gap-3 px-4 py-3">
                <span className="mt-0.5 font-mono text-[0.55rem] text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.7rem] text-fg">{faq.question}</p>
                  <p className="mt-0.5 line-clamp-1 text-[0.62rem] text-fg-muted">{faq.answer}</p>
                  <Badge tone="outline" className="mt-1">{faq.category}</Badge>
                </div>
                <Switch
                  checked={faq.published}
                  onCheckedChange={(checked) => setFaqState((prev) => prev.map((item) => (item.question === faq.question ? { ...item, published: checked } : item)))}
                  label=""
                />
                <button type="button" aria-label="Edit FAQ" onClick={() => toast.info("Edit FAQ")} className="text-fg-subtle hover:text-gold-300"><Pencil className="size-3.5" /></button>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}

      {tab === "blog" ? (
        <Panel title="Blog posts" description={`${blogPosts.length} artikel`} action={<Button size="sm" onClick={() => toast.info("Tulis artikel baru")}><Plus className="size-3" /> Artikel baru</Button>} bodyClassName="p-0">
          <ul className="divide-y divide-line/60">
            {blogPosts.map((post) => (
              <li key={post.slug} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.7rem] text-fg">{post.title}</p>
                  <p className="mt-0.5 font-mono text-[0.52rem] text-fg-subtle">{post.author} · {formatShortDate(post.date)} · {post.readingTime} menit</p>
                </div>
                <Badge tone="outline">{post.category}</Badge>
                <Badge tone="success">Published</Badge>
                <button type="button" aria-label="Edit artikel" onClick={() => toast.info("Edit artikel", { description: post.title })} className="text-fg-subtle hover:text-gold-300"><Pencil className="size-3.5" /></button>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}

      {tab === "banner" ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {[
            { title: "Promo akhir tahun", subtitle: "Diskon 25% untuk semua UI kit sampai 31 Desember.", tone: "gold" },
            { title: "Pendampingan akademik", subtitle: "Slot terbatas untuk bimbingan skripsi semester ini.", tone: "cream" },
          ].map((banner) => (
            <Panel key={banner.title} title={banner.title} description="Banner aktif di homepage" action={<Badge tone={banner.tone === "gold" ? "gold" : "neutral"}>Aktif</Badge>}>
              <Field label="Judul" htmlFor={`banner-${banner.title}`}>
                <Input id={`banner-${banner.title}`} defaultValue={banner.title} />
              </Field>
              <Field label="Subjudul" htmlFor={`banner-sub-${banner.title}`} className="mt-3">
                <Textarea id={`banner-sub-${banner.title}`} defaultValue={banner.subtitle} rows={2} />
              </Field>
              <Button size="sm" variant="outline" className="mt-3" onClick={() => toast.success("Banner disimpan")}>Simpan banner</Button>
            </Panel>
          ))}
        </div>
      ) : null}

      <p className="mt-4 flex items-center gap-1.5 font-mono text-[0.55rem] text-fg-subtle">
        <Star className="size-3 text-gold-500" /> Perubahan konten pada demo ini tidak memengaruhi database.
      </p>
    </div>
  );
}
