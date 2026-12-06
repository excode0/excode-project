import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Download,
  FileArchive,
  History,
  Layers,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { ProductGallery } from "@/components/marketing/product-gallery";
import { ProductPurchase } from "@/components/marketing/product-purchase";
import { ProductCard } from "@/components/marketing/product-card";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Tabs } from "@/components/ui/tabs";
import { Rating } from "@/components/ui/rating";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Accordion } from "@/components/ui/accordion";
import { CodeBlock } from "@/components/ui/code-block";
import { SectionHeading } from "@/components/shared/section-heading";
import { PRODUCT_CATEGORY_LABELS } from "@/lib/messages";
import { formatCompact, formatShortDate } from "@/lib/format";
import { getProductBySlug, getRelatedProducts } from "@/services/products";
import { products } from "@/mocks/products";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produk tidak ditemukan" };
  return {
    title: product.name,
    description: product.tagline,
    openGraph: {
      title: product.name,
      description: product.tagline,
      images: [{ url: "/brand/bg.png", width: 1536, height: 512 }],
    },
  };
}

const productFaqs = [
  {
    question: "Bagaimana cara mengunduh file setelah membeli?",
    answer: "Setelah pembayaran terverifikasi, file langsung tersedia di My Library pada dashboard. Tautan unduhan aman juga dikirim ke emailmu.",
  },
  {
    question: "Apakah saya mendapat update versi berikutnya?",
    answer: "Ya. Update minor dan patch gratis sesuai lisensi. Versi baru otomatis muncul di library dengan penanda update.",
  },
  {
    question: "Bisakah produk dipakai untuk lebih dari satu project?",
    answer: "Tergantung lisensi. Personal untuk satu project pribadi, Commercial untuk satu produk komersial, dan Extended untuk kebutuhan client work serta tim.",
  },
  {
    question: "Apakah tersedia dukungan teknis?",
    answer: "Dukungan email tersedia 30 hari untuk lisensi Commercial dan priority support untuk Extended. Kami juga punya kanal komunitas.",
  },
];

const reviewSamples = [
  { name: "Dinda Arisanti", initials: "DA", rating: 5, date: "2026-11-28", comment: "Kualitasnya sesuai deskripsi dan dokumentasinya sangat membantu. Setup pertama saya selesai kurang dari 30 menit." },
  { name: "Fajar Nugroho", initials: "FN", rating: 5, date: "2026-11-14", comment: "Struktur filenya rapi, mudah dikustomisasi. Cocok untuk mempercepat project client." },
  { name: "Clara Wijaya", initials: "CW", rating: 4, date: "2026-10-30", comment: "Sangat lengkap. Saya hanya perlu menyesuaikan beberapa bagian dengan brand sendiri." },
];

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product);

  const specs = [
    { label: "Kategori", value: PRODUCT_CATEGORY_LABELS[product.category], icon: Layers },
    { label: "Format file", value: product.formats.join(", "), icon: FileArchive },
    { label: "Ukuran", value: product.fileSize, icon: Download },
    { label: "Versi", value: `v${product.version}`, icon: History },
    { label: "Diperbarui", value: formatShortDate(product.updatedAt), icon: CalendarDays },
    { label: "Terjual", value: `${formatCompact(product.sold)} kali`, icon: Users },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.tagline,
    sku: product.id,
    brand: { "@type": "Brand", name: "Excode Project" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "IDR",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `https://excodeproject.com/collection/${product.slug}`,
    },
  };

  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Collection", href: "/collection" },
          { label: PRODUCT_CATEGORY_LABELS[product.category], href: `/collection?category=${product.category}` },
          { label: product.name },
        ]}
      />

      <Link href="/collection" className="mt-6 inline-flex items-center gap-1.5 text-xs text-fg-muted transition-colors hover:text-gold-300">
        <ArrowLeft className="size-3.5" /> Kembali ke collection
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <ProductGallery slug={product.slug} category={product.category} name={product.name} />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="gold">{PRODUCT_CATEGORY_LABELS[product.category]}</Badge>
            {product.bestSeller ? <Badge tone="warning">Terlaris</Badge> : null}
            {product.isFree ? <Badge tone="success">Gratis</Badge> : null}
            <span className="ml-auto font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">
              {product.id}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-cream-50 md:text-3xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">{product.tagline}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-line py-3">
            <Rating value={product.rating} count={product.reviewCount} size="md" />
            <span className="h-3 w-px bg-line" />
            <span className="font-mono text-[0.65rem] text-fg-muted">{formatCompact(product.sold)} terjual</span>
            <span className="h-3 w-px bg-line" />
            <span className="flex items-center gap-1 font-mono text-[0.65rem] text-success">
              <Check className="size-3" /> Lisensi siap pakai
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {product.techStack.map((tag) => (
              <span key={tag} className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.6rem] text-fg-muted">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6">
            <ProductPurchase product={product} />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            {specs.map((spec) => {
              const Icon = spec.icon;
              return (
                <div key={spec.label} className="flex items-start gap-2 rounded-lg border border-line bg-surface-2/50 p-2.5">
                  <Icon className="mt-0.5 size-3.5 shrink-0 text-gold-500" />
                  <div>
                    <p className="font-mono text-[0.52rem] uppercase tracking-wider text-fg-subtle">{spec.label}</p>
                    <p className="mt-0.5 text-xs text-fg">{spec.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-14">
        <Tabs
          tabs={[
            {
              id: "deskripsi",
              label: "Deskripsi",
              content: (
                <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-fg">Tentang produk ini</h3>
                    <p className="mt-3 text-sm leading-relaxed text-fg-muted">{product.description}</p>
                    <h4 className="mt-6 font-display text-sm font-semibold text-fg">Yang kamu dapatkan</h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-fg-muted">
                          <Check className="mt-0.5 size-4 shrink-0 text-gold-500" /> {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <aside className="rounded-2xl border border-line bg-surface-2/60 p-5">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-fg-subtle">Dibuat oleh</p>
                    <div className="mt-3 flex items-center gap-3">
                      <Avatar initials={product.author.name.split(" ").map((part) => part[0]).join("")} accent={product.author.accent} size="lg" />
                      <div>
                        <p className="font-display text-sm font-semibold text-fg">{product.author.name}</p>
                        <p className="font-mono text-[0.6rem] text-fg-subtle">{product.author.role}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-fg-muted">
                      Bagian dari tim Excode Project. Semua produk melalui review internal untuk kualitas kode,
                      struktur file, dan dokumentasi.
                    </p>
                    <Link href="/about" className="mt-4 inline-flex items-center gap-1 text-xs text-gold-400 hover:text-gold-300">
                      Kenali tim <ArrowLeft className="size-3 rotate-180" />
                    </Link>
                  </aside>
                </div>
              ),
            },
            {
              id: "isi-file",
              label: "Isi file & spesifikasi",
              content: (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-fg">Struktur paket</h3>
                    <p className="mt-2 text-sm text-fg-muted">
                      Paket berisi source code, aset desain (bila ada), dan dokumentasi. Contoh struktur folder:
                    </p>
                    <CodeBlock
                      filename="project-structure"
                      code={`excode-product/
├── src/
│   ├── app/          # routes & layouts
│   ├── components/   # UI components
│   ├── lib/          # helpers & config
│   └── styles/       # design tokens
├── public/           # assets
├── docs/             # panduan & lisensi
├── package.json
└── README.md`}
                      className="mt-4"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-fg">Spesifikasi lengkap</h3>
                    <dl className="mt-3 divide-y divide-line rounded-xl border border-line">
                      {[
                        ["Format", product.formats.join(", ")],
                        ["Ukuran file", product.fileSize],
                        ["Versi saat ini", `v${product.version}`],
                        ["Terakhir diperbarui", formatShortDate(product.updatedAt)],
                        ["Tech stack", product.techStack.join(", ")],
                        ["Bahasa dokumentasi", "Indonesia & Inggris"],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
                          <dt className="text-xs text-fg-subtle">{label}</dt>
                          <dd className="text-right text-xs text-fg">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-4 rounded-xl border border-gold-500/20 bg-gold-500/5 p-4">
                      <p className="flex items-center gap-2 font-display text-xs font-semibold text-gold-300">
                        <ShieldCheck className="size-3.5" /> Instalasi
                      </p>
                      <CodeBlock
                        code={`npm install\nnpm run dev\n# buka http://localhost:3000`}
                        filename="terminal"
                        className="mt-3"
                      />
                    </div>
                  </div>
                </div>
              ),
            },
            {
              id: "changelog",
              label: "Changelog",
              content: (
                <ol className="relative space-y-6 border-l border-line pl-6">
                  {product.changelog.map((entry, index) => (
                    <li key={entry.version} className="relative">
                      <span className={`absolute -left-[1.85rem] top-1 size-3 rounded-full border-2 ${index === 0 ? "border-gold-400 bg-gold-400" : "border-line-strong bg-surface"}`} />
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-gold-300">v{entry.version}</span>
                        <span className="font-mono text-[0.6rem] text-fg-subtle">{formatShortDate(entry.date)}</span>
                        {index === 0 ? <Badge tone="gold">Terbaru</Badge> : null}
                      </div>
                      <p className="mt-1.5 text-sm text-fg-muted">{entry.notes}</p>
                    </li>
                  ))}
                </ol>
              ),
            },
            {
              id: "ulasan",
              label: "Ulasan",
              badge: String(product.reviewCount),
              content: (
                <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
                  <div className="rounded-2xl border border-line bg-surface-2/60 p-5 text-center">
                    <p className="font-display text-4xl font-bold text-cream-50">{product.rating.toFixed(1)}</p>
                    <Rating value={product.rating} size="md" />
                    <p className="mt-2 font-mono text-[0.6rem] text-fg-subtle">{product.reviewCount} ulasan</p>
                    <div className="mt-4 space-y-1.5">
                      {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="flex items-center gap-2">
                          <span className="flex w-8 items-center gap-0.5 font-mono text-[0.6rem] text-fg-subtle">
                            {star} <Star className="size-2.5 fill-gold-400 text-gold-400" />
                          </span>
                          <div className="h-1 flex-1 overflow-hidden rounded-full bg-elevated">
                            <div
                              className="h-full rounded-full gold-gradient"
                              style={{ width: star === 5 ? "82%" : star === 4 ? "13%" : star === 3 ? "4%" : "1%" }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    {reviewSamples.map((review) => (
                      <article key={review.name} className="rounded-xl border border-line bg-surface-2/50 p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <Avatar initials={review.initials} size="sm" />
                            <div>
                              <p className="font-display text-xs font-semibold text-fg">{review.name}</p>
                              <p className="font-mono text-[0.55rem] text-fg-subtle">{formatShortDate(review.date)}</p>
                            </div>
                          </div>
                          <Rating value={review.rating} />
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-fg-muted">{review.comment}</p>
                      </article>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              id: "faq",
              label: "FAQ",
              content: <Accordion items={productFaqs} defaultOpen={0} className="max-w-3xl" />,
            },
          ]}
        />
      </div>

      <div className="mt-20">
        <SectionHeading
          eyebrow="Rekomendasi"
          title="Produk lain yang mungkin cocok"
          action={
            <Link href={`/collection?category=${product.category}`} className="text-xs text-gold-400 hover:text-gold-300">
              Lihat kategori {PRODUCT_CATEGORY_LABELS[product.category]}
            </Link>
          }
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
