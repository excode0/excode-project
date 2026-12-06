# Excode Project — Design System

Sumber kebenaran visual ada di `src/app/globals.css` (Tailwind CSS v4, CSS-first via `@theme`). Tidak ada `tailwind.config.js`.

## Prinsip

1. **Luxury-tech, bukan flashy.** Hitam pekat, emas terukur, cream sebagai teks. Emas dipakai untuk aksen, bukan dekorasi di mana-mana.
2. **Hierarki lewat permukaan, bukan bayangan.** Gunakan `ink-900`, `ink-800`, `ink-700`, dan hairline `ink-600` untuk kedalaman. Glow hanya untuk elemen utama.
3. **Satu bahasa bentuk.** Radius 12–20px, border 1px, tidak ada sudut acak.
4. **Motion untuk menjelaskan.** 200–600ms, easing `cubic-bezier(0.22, 1, 0.36, 1)`, selalu menghormati `prefers-reduced-motion`.

## Token warna

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `--color-ink-950` | `#050505` | Page background |
| `--color-ink-900` | `#0B0B0C` | Section surface |
| `--color-ink-800` | `#121214` | Card surface |
| `--color-ink-700` | `#1A1A1D` | Elevated / hover |
| `--color-ink-600` | `#26262B` | Hairline border |
| `--color-gold-500` | `#D4A84A` | Primary accent |
| `--color-gold-300` | `#F1D58D` | Highlight / gradient start |
| `--color-gold-700` | `#8A6A28` | Gradient end |
| `--color-cream-50` | `#FBF8F1` | Primary text |
| `--color-cream-400` | `#A8A294` | Muted text |
| `success / warning / danger / info` | `#4ADE80 / #F5B942 / #F26D6D / #6AA8FF` | Status desaturasi |

### Token semantik (theme-aware)

`--page`, `--surface`, `--surface-2`, `--elevated`, `--line`, `--line-strong`, `--fg`, `--fg-muted`, `--fg-subtle`
dipetakan melalui `@theme inline` menjadi utility `bg-page`, `bg-surface`, `border-line`, `text-fg`, `text-fg-muted`, dan seterusnya.

**Larangan:** jangan menulis warna hex/`bg-[#...]` di komponen. Semua lewat token. Pengecualian hanya data warna dinamis (avatar, artwork) yang berasal dari mock.

### Light mode dashboard

Dashboard menerapkan `data-theme="light"` pada shell ketika theme diubah di Settings. Tidak ada light mode untuk halaman marketing.

## Tipografi

| Peran | Font | Catatan |
| --- | --- | --- |
| Display / heading | Montserrat 600–800 | `tracking-tight`, fluid clamp untuk hero |
| Body | Inter | `leading-relaxed` untuk paragraf |
| Label / harga / SKU | JetBrains Mono | micro-label uppercase `tracking-[0.2em–0.35em]` |

Ukuran utama: `text-xs` (12px) untuk UI padat, `text-sm` (14px) untuk body, `text-2xl–5xl` untuk heading. Micro-label memakai `font-mono text-[0.55rem–0.65rem] uppercase`.

## Shape, border, elevation

- Card: `rounded-2xl border border-line bg-surface-2/60`.
- Modal: `rounded-2xl border border-line bg-surface`.
- Featured: `.gold-hairline` (gradient border 1px).
- Primary glow: `.glow-gold`, gunakan hemat.
- Noise overlay: `.noise` dengan opacity 0.25–0.4 pada hero/artwork.

## Utility penting

| Class | Fungsi |
| --- | --- |
| `container-page` | Max width 80rem, padding responsif 20/32/40px |
| `gold-gradient` | Gradient 135° gold-300 → gold-500 → gold-700 |
| `gold-text` | Gradient text untuk highlight headline |
| `gold-hairline` | 1px gradient border |
| `radial-gold` | Glow radial untuk hero/section |
| `noise` | Tekstur grain SVG data URI |
| `skeleton` / `animate-shimmer` | Loading shimmer |
| `gold-sweep` | Shimmer sweep pada tombol primary |

## Komponen

Lokasi:
- `components/ui/` — primitives: Button, Badge, Card, Input/Textarea/Select/Field, Accordion, Tabs, Dialog/Sheet, Dropdown, Checkbox/Switch, Rating, PriceTag, Breadcrumb, PageHeader, StatCard, EmptyState/ErrorState, Skeleton, CodeBlock.
- `components/marketing/` — Navbar, Footer, Hero, ProductCard, ProductArt, Catalog, cart/checkout, forms.
- `components/dashboard/` — Shell, DataTable, Panel, charts, task board.
- `components/auth/` — split layout forms dan password strength.
- `components/brand/` — Logo SVG (icon/full/mono), social icons.

### State wajib tiap komponen data

Setiap halaman list memiliki: loading skeleton, empty state, error state (route `error.tsx` + `ErrorState` untuk blok), dan row action. Setiap form memiliki label, pesan error inline, state disabled/loading, dan toast sukses.

## Motion

- Reveal on scroll: `Reveal` / `StaggerChildren` (`whileInView`, once).
- Carousel: Embla dengan tombol prev/next yang disabled saat mentok.
- Filters: transisi `layout`/AnimatePresence pada tabs dan dialog.
- Count-up statistik: `CountUp` dengan IntersectionObserver.
- Semua animasi dibungkus `useReducedMotion` atau dimatikan via media query global.

## Aksesibilitas

- Kontras emas `#D4A84A` di atas `#050505` > 7:1. Teks muted `#A8A294` di atas ink tetap > 4.5:1.
- Focus ring emas 2px global (`:focus-visible`).
- Skip link di root layout.
- Semua tombol ikon memiliki `aria-label`; tab memakai `role="tablist"` + `aria-selected`; accordion memakai `<details>` native.
- Dialog menangani Escape, klik overlay, dan scroll lock.
- Tabel dapat di-scroll horizontal; kolom sekunder disembunyikan di mobile.
