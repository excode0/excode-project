# Excode Project

Marketplace aset digital premium dan studio pengembangan project — **BUILD • LEARN • INNOVATE**.

Frontend production-grade dengan Next.js 16 (App Router / RSC), TypeScript strict, Tailwind CSS v4, Motion, dan data mock di balik service layer yang siap diganti backend nyata.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

```bash
npm run build   # production build
npm run lint    # ESLint
npx tsc --noEmit
```

> Proyek menggunakan `npm` (lockfile `package-lock.json`). Perintah `pnpm` juga kompatibel jika diinginkan.

## Halaman utama

| Rute | Isi |
| --- | --- |
| `/` | Hero, kategori, featured carousel, proses, layanan, statistik, portfolio, tim, testimoni, lisensi, FAQ, CTA |
| `/collection` | Katalog 33 produk, filter URL-synced, grid/list, mobile filter drawer |
| `/collection/[slug]` | Galeri zoom, lisensi, checkout CTA, tab deskripsi/file/changelog/ulasan/FAQ |
| `/services` | Overview 3 layanan + form request 5 langkah |
| `/services/[slug]` | Detail, proses, 3 paket, FAQ |
| `/portfolio` | Masonry filterable + dialog studi kasus |
| `/about`, `/pricing`, `/blog`, `/blog/[slug]`, `/contact`, `/faq` | Halaman konten lengkap |
| `/cart`, `/checkout`, `/checkout/success` | Alur belanja dengan kupon (mock) |
| `/legal/terms`, `/privacy`, `/refund`, `/license` | Dokumen legal dengan TOC |
| `/login`, `/register`, `/forgot-password`, `/reset-password` | Auth split layout |
| `/dashboard/**` | Shell role-aware (super admin, admin, staff, client) |

Gunakan **role switcher** mengambang di kanan bawah dashboard untuk melihat navigasi dan konten per role. Toggle tema gelap/terang dashboard ada di top bar atau Settings → Brand.

## Struktur

```
src/
├── app/
│   ├── (marketing)/        # Public site + cart/checkout + legal
│   ├── (auth)/             # Login, register, reset
│   ├── dashboard/          # Role-aware dashboard
│   ├── layout.tsx          # Fonts, metadata, providers, toaster
│   ├── globals.css         # Tailwind v4 @theme tokens & utilities
│   ├── sitemap.ts, robots.ts, error.tsx, not-found.tsx, loading.tsx
├── components/
│   ├── ui/                 # Primitives
│   ├── brand/              # Logo SVG & social icons
│   ├── marketing/          # Navbar, footer, product & commerce UI
│   ├── dashboard/          # Shell, DataTable, charts, board
│   ├── auth/               # Auth forms
│   └── shared/             # Reveal, CountUp, command palette, dropzone
├── features (via mocks)    # Domain data per area
├── lib/                    # constants, rbac, nav, format, utils, legal
├── mocks/                  # Produk, konten, data dashboard
├── services/               # Service layer async (satu-satunya akses data)
├── stores/                 # Zustand cart & UI preferences
├── types/                  # Domain types + zod schemas
└── messages/id.ts          # Salinan UI Bahasa Indonesia (siap multi-locale)
```

## Data & backend

- Semua data diakses melalui `src/services/*` yang mengembalikan `Promise`. UI tidak bergantung pada sumber data.
- Mock realistis: 33 produk, 12 portfolio, 6 anggota tim, 15 testimoni, 6 artikel, 40+ user, 50 order, 20 project, task, tiket, kupon, audit log.
- Untuk mengganti dengan backend: implementasikan fungsi service yang sama (kontrak tipe tetap), lalu ganti `simulate()` di `services/api-client.ts`. Titik integrasi ditandai `// INTEGRATION:`.
- Auth, database, payment, storage, email, dan realtime chat belum aktif. Lihat `.env.example` dan `docs/architecture.md`.
- Keranjang disimpan di localStorage melalui Zustand persist.

## Design system

Token, tipografi, motion, komponen, dan aturan aksesibilitas: [`docs/design-system.md`](docs/design-system.md).
Peta rute, RBAC, data flow, dan komponen: [`docs/architecture.md`](docs/architecture.md).

## Catatan

- Bahasa UI: Indonesia. Mata uang: IDR (`Intl.NumberFormat("id-ID")`).
- Brand assets: `public/brand/bg.png` (OG banner) dan `public/brand/pp.png` (ikon/favicon).
- Semua state pembayaran, upload file, dan login bersifat demo. Tidak ada transaksi nyata.
"# excode-project" 
