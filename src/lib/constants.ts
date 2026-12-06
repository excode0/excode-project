import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Braces,
  Code2,
  FileText,
  Frame,
  GraduationCap,
  Image as ImageIcon,
  LayoutTemplate,
  MonitorSmartphone,
  Palette,
  Smartphone,
  Sparkles,
  SwatchBook,
  Type,
} from "lucide-react";

export const SITE = {
  name: "Excode Project",
  shortName: "Excode",
  tagline: "BUILD • LEARN • INNOVATE",
  description:
    "Marketplace aset digital premium dan studio pengembangan project untuk developer, kreator, dan mahasiswa Indonesia.",
  email: "hello@excodeproject.com",
  phone: "+62 812 3456 7890",
  whatsapp: "https://wa.me/6281234567890",
  instagram: "https://instagram.com/excodeproject",
  telegram: "https://t.me/excodeproject",
  github: "https://github.com/excodeproject",
  linkedin: "https://linkedin.com/company/excodeproject",
  location: "Yogyakarta, Indonesia",
  copyrightYear: 2026,
} as const;

export type ServiceSlug =
  | "project-development"
  | "ui-ux-design"
  | "pendampingan-project-karya-ilmiah";

export type ServiceDefinitionConfig = {
  slug: ServiceSlug;
  name: string;
  short: string;
  icon: LucideIcon;
  startingPrice: number;
  turnaround: string;
  deliverables: string[];
  accent: string;
};

/** Service labels are configurable in one place. */
export const SERVICES: ServiceDefinitionConfig[] = [
  {
    slug: "project-development",
    name: "Project Development",
    short: "Web app, mobile app, bot, dan automation yang dibangun rapi dari brief sampai rilis.",
    icon: Code2,
    startingPrice: 1_500_000,
    turnaround: "2–8 minggu",
    deliverables: [
      "Discovery & technical scoping",
      "UI implementation responsif",
      "Source code + dokumentasi",
      "Deployment & handover session",
    ],
    accent: "from-gold-300/20 to-transparent",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    short: "Riset, wireframe, design system, dan prototype yang siap dieksekusi developer.",
    icon: Palette,
    startingPrice: 900_000,
    turnaround: "1–4 minggu",
    deliverables: [
      "UX research ringkas",
      "Wireframe & user flow",
      "High-fidelity design",
      "Prototype interaktif + design system",
    ],
    accent: "from-cream-50/10 to-transparent",
  },
  {
    slug: "pendampingan-project-karya-ilmiah",
    name: "Pendampingan Project & Karya Ilmiah",
    short: "Bimbingan terstruktur untuk skripsi, jurnal, tugas akhir, dan project kampus.",
    icon: GraduationCap,
    startingPrice: 750_000,
    turnaround: "2–12 minggu",
    deliverables: [
      "Konsultasi topik & metodologi",
      "Review kode / naskah berkala",
      "Template & referensi terkurasi",
      "Pendampingan sidang & revisi",
    ],
    accent: "from-gold-500/15 to-transparent",
  },
];

export const SERVICE_LABELS = {
  projectDevelopment: SERVICES[0].name,
  uiux: SERVICES[1].name,
  academic: SERVICES[2].name,
} as const;

export type CategorySlug =
  | "source-code"
  | "ui-kit"
  | "graphics"
  | "icons"
  | "templates"
  | "mockups"
  | "documents";

export type CategoryConfig = {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: LucideIcon;
  count: number;
};

export const CATEGORIES: CategoryConfig[] = [
  {
    slug: "source-code",
    name: "Source Code",
    description: "Template, starter kit, script, dan aplikasi utuh siap pakai.",
    icon: Braces,
    count: 124,
  },
  {
    slug: "ui-kit",
    name: "UI Kit",
    description: "Komponen Figma dan design system yang konsisten.",
    icon: SwatchBook,
    count: 68,
  },
  {
    slug: "graphics",
    name: "Graphics",
    description: "Ilustrasi, poster, dan aset visual bergaya premium.",
    icon: ImageIcon,
    count: 92,
  },
  {
    slug: "icons",
    name: "Icons",
    description: "Set ikon presisi untuk produk digital dan brand.",
    icon: Sparkles,
    count: 54,
  },
  {
    slug: "templates",
    name: "Templates",
    description: "Template web, pitch deck, dan dokumen siap edit.",
    icon: LayoutTemplate,
    count: 73,
  },
  {
    slug: "mockups",
    name: "Mockups",
    description: "Presentasi produk dengan scene mockup realistis.",
    icon: MonitorSmartphone,
    count: 41,
  },
  {
    slug: "documents",
    name: "Documents",
    description: "Template proposal, laporan, dan karya tulis.",
    icon: FileText,
    count: 37,
  },
];

export const LICENSE_TIERS = [
  {
    id: "personal" as const,
    name: "Personal",
    multiplier: 1,
    description: "Untuk project pribadi dan belajar.",
    features: ["1 project pribadi", "Update minor gratis", "Dukungan komunitas"],
  },
  {
    id: "commercial" as const,
    name: "Commercial",
    multiplier: 2.2,
    description: "Untuk produk komersial milik sendiri.",
    features: [
      "1 produk komersial",
      "Update & patch gratis",
      "Lisensi tim hingga 3 orang",
      "Dukungan email 30 hari",
    ],
  },
  {
    id: "extended" as const,
    name: "Extended",
    multiplier: 4.5,
    description: "Untuk client work dan produk skala lanjut.",
    features: [
      "Unlimited end product untuk client",
      "Update & patch gratis 12 bulan",
      "Lisensi tim hingga 10 orang",
      "Priority support & konsultasi teknis",
    ],
  },
];

export const PAYMENT_METHODS = [
  { id: "qris", name: "QRIS", description: "Scan sekali, semua e-wallet", icon: "QrCode" },
  { id: "virtual-account", name: "Virtual Account", description: "BCA, BNI, Mandiri, BRI", icon: "Landmark" },
  { id: "ewallet", name: "E-Wallet", description: "GoPay, OVO, DANA, ShopeePay", icon: "Wallet" },
  { id: "bank-transfer", name: "Bank Transfer", description: "Verifikasi manual 1×24 jam", icon: "Building2" },
  { id: "card", name: "Kartu Kredit/Debit", description: "Visa, Mastercard, JCB", icon: "CreditCard" },
] as const;

export const SOCIALS = [
  { name: "Instagram", href: SITE.instagram, icon: "Instagram" },
  { name: "Telegram", href: SITE.telegram, icon: "Send" },
  { name: "GitHub", href: SITE.github, icon: "Github" },
  { name: "LinkedIn", href: SITE.linkedin, icon: "Linkedin" },
];

export const CATEGORY_ICON_FALLBACK = Frame;
export const DEFAULT_SERVICE_ICON = Sparkles;
export const MOBILE_ICON = Smartphone;
export const BOT_ICON = Bot;
export const TYPE_ICON = Type;
