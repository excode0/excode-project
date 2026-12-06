# Excode Project — Architecture

## Ringkasan

Aplikasi Next.js 16 (App Router, React Server Components, Cache Components + Partial Prefetching) dengan TypeScript strict, Tailwind CSS v4, dan data mock di balik service layer async. Semua UI berbahasa Indonesia dengan konten terpusat pada konstanta dan mock Indonesia.

## Peta rute

```
src/app/
├── (marketing)/                  # Navbar + Footer + CartDrawer
│   ├── page.tsx                  # Home
│   ├── collection/page.tsx       # Katalog + filter (URL sync)
│   ├── collection/[slug]/        # Detail produk + lisensi + ulasan
│   ├── services/page.tsx         # Overview + request multi-step (#request)
│   ├── services/[slug]/          # Detail layanan + paket
│   ├── portfolio/                # Masonry + studi kasus (dialog)
│   ├── about/                    # Cerita, visi, nilai, tim
│   ├── pricing/                  # Lisensi + paket + FAQ
│   ├── blog/ dan blog/[slug]/    # Daftar dan artikel + TOC
│   ├── contact/                  # Kanal kontak + form
│   ├── faq/                      # FAQ terfilter
│   ├── cart/ checkout/           # Cart page, checkout, success
│   └── legal/{terms,privacy,refund,license}/
├── (auth)/                       # Split layout brand + form
│   ├── login, register
│   └── forgot-password, reset-password
├── dashboard/                    # Shell role-aware
│   ├── page.tsx                  # Overview per role
│   ├── users, clients, roles
│   ├── products, orders, coupons, reviews, content
│   ├── projects, tickets, tasks, earnings, library
│   ├── finance, audit, settings
├── not-found.tsx, error.tsx, loading.tsx
├── sitemap.ts, robots.ts
```

## RBAC

`src/lib/rbac.ts` mendefinisikan `Role` (`super_admin`, `admin`, `staff`, `client`), `Permission` union, dan `ROLE_PERMISSIONS`. `can(role, permission)` dipakai oleh `lib/nav-config.ts` untuk membentuk navigasi.

- **super_admin** — seluruh permission.
- **admin** — katalog, order, project, konten, support (tanpa finance/roles/users/settings).
- **staff** — workspace project + task + earnings.
- **client** — library, order sendiri, project, support.

Role aktif disimulasikan via Zustand (`stores/ui.ts`) dan dapat diganti dengan **dev-only role switcher** di pojok kanan bawah. Saat auth nyata dipasang, ganti sumber role dengan session server; navigasi tetap memakai `can()` yang sama.

## Data flow

```
page.tsx (RSC)  ──await──▶  services/*.ts  ──▶  mocks/*.ts
      │                          │
      └──props──▶ client UI      └── (nantinya) fetch API / DB
```

- Semua akses data melewati `src/services/*` yang mengembalikan `Promise` dengan latensi simulasi (`simulate`).
- Tipe domain ada di `src/types/index.ts`; skema validasi form di `src/types/schemas.ts` (zod).
- State klien terbatas pada: cart (`stores/cart.ts`, persist), preferensi dashboard (`stores/ui.ts`), dan state lokal komponen (filter, dialog, form).
- Halaman marketing membaca data di server; komponen interaktif menerima data sebagai props dan tidak mengimpor mock secara langsung (kecuali command palette & halaman CMS/moderasi yang sepenuhnya demo klien).

## Integrasi backend (mengganti mock)

Semua titik integrasi ditandai `// INTEGRATION:` di `src/services/`:

1. **Auth** — `api-client.ts`: ganti `simulate` dengan sesi nyata; tambahkan middleware/proxy untuk route `/dashboard`.
2. **Database** — implementasi service per fitur (`products`, `dashboard`, `content`) memakai ORM. Tipe & bentuk respons tidak perlu berubah.
3. **Payment** — `checkout.ts#createOrder`: buat order + transaksi gateway, kembalikan URL pembayaran.
4. **File storage** — `dashboard.ts#getLibrary`: ganti license key mock dengan signed URL berumur pendek.
5. **Email** — panggil provider email setelah order dibuat / tiket dibalas.
6. **Realtime chat** — `tickets` dan thread project: ganti state lokal dengan subscription.

Environment yang disiapkan (belum dipakai): lihat `.env.example`.

## Komponen & pola

- **DataTable** generic (`components/dashboard/data-table.tsx`): pencarian, filter, sorting, pagination, bulk select, column visibility, export (UI).
- **Dialog/Sheet** tunggal untuk detail produk pesanan/project/tiket, menangani Escape dan scroll lock.
- **Forms**: react-hook-form + zodResolver, validasi per step pada request layanan, error inline, disabled/loading, toast sonner.
- **Charts**: Recharts di komponen klien, hanya dimuat di route dashboard.
- **Kanban**: `@dnd-kit/core` dengan droppable per status dan overlay kartu.
- **Carousel**: Embla pada featured products dan testimoni.

## SEO & performa

- Metadata API per halaman, metadataBase, OpenGraph/Twitter memakai `/brand/bg.png`.
- `sitemap.ts` mencakup produk, layanan, artikel; `robots.ts` melarang dashboard & auth.
- `next/font` untuk Montserrat, Inter, JetBrains Mono; `next/image` tersedia untuk aset raster brand.
- Gambar produk/portfolio memakai artwork CSS/SVG (tanpa broken link, tanpa beban jaringan).
- Halaman marketing adalah Server Component; interaktivitas diisolasi ke client component kecil.

## Konvensi

- Path alias `@/*` → `src/*`.
- Komponen server secara default; `"use client"` hanya bila butuh state/effect/event.
- Tidak ada warna hard-coded di komponen; gunakan token Tailwind.
- Salinan UI terpusat di `lib/constants.ts`, `lib/messages.ts`, mock konten, dan `lib/legal.ts`.
- Format mata uang: `formatIDR()` (`Intl.NumberFormat("id-ID")`).
