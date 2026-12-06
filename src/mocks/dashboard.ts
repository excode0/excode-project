import type {
  AuditLog,
  Coupon,
  FinanceSummary,
  Invoice,
  LibraryItem,
  Notification,
  Order,
  OrderStatus,
  Project,
  ProjectStatus,
  Review,
  Role,
  RevenuePoint,
  Task,
  Ticket,
  User,
} from "@/types";

const today = new Date("2026-12-06");

const people = [
  "Dinda Arisanti", "Fajar Nugroho", "Rani Puspita", "Adit Wibowo", "Maya Lestari",
  "Reza Fahlevi", "Sinta Maharani", "Bayu Prakoso", "Clara Wijaya", "Yoga Pratama",
  "Nabila Zahra", "Hendra Gunawan", "Putri Ayu", "Gilang Ramadhan", "Ayu Kirana",
  "Tegar Santoso", "Indira Safitri", "Bimo Saputra", "Larasati Dewi", "Farhan Maulana",
  "Anisa Fitriani", "Dimas Prakoso", "Citra Amelia", "Rizal Firmansyah", "Kartika Sari",
  "Andre Wijaya", "Melati Putri", "Surya Nugraha", "Desi Rahmawati", "Ilham Akbar",
  "Wulan Sari", "Arif Setiawan", "Nadya Prameswari", "Eko Prasetyo", "Vina Oktaviani",
  "Rendra Saputra", "Tika Anggraini", "Aditya Nugraha", "Siska Amelia", "Yusuf Hidayat",
];

const teamNames = ["Naufal Rizky", "Salsabila Putri", "Bagas Pratama", "Ajeng Maharani", "Rifqi Hidayat", "Nadia Kusuma"];

const statusCycle: OrderStatus[] = ["paid", "completed", "completed", "processing", "pending", "completed", "paid", "refunded", "cancelled", "completed"];
const projectStatusCycle: ProjectStatus[] = ["in_progress", "review", "completed", "in_progress", "scoping", "on_hold", "brief", "completed"];

function accent(index: number) {
  return ["#D4A84A", "#F1D58D", "#B38A36", "#E4BC63", "#8A6A28", "#F3EDE0"][index % 6];
}

export const users: User[] = [
  { id: "USR-001", name: "Naufal Rizky", email: "naufal@excodeproject.com", role: "super_admin", status: "active", joinedAt: "2023-02-11", initials: "NR", accent: "#D4A84A", team: "Core" },
  { id: "USR-002", name: "Salsabila Putri", email: "salsabila@excodeproject.com", role: "admin", status: "active", joinedAt: "2023-05-02", initials: "SP", accent: "#F1D58D", team: "Design" },
  { id: "USR-003", name: "Bagas Pratama", email: "bagas@excodeproject.com", role: "staff", status: "active", joinedAt: "2023-08-19", initials: "BP", accent: "#E4BC63", team: "Engineering" },
  { id: "USR-004", name: "Ajeng Maharani", email: "ajeng@excodeproject.com", role: "staff", status: "active", joinedAt: "2024-01-08", initials: "AM", accent: "#B38A36", team: "Design" },
  { id: "USR-005", name: "Rifqi Hidayat", email: "rifqi@excodeproject.com", role: "staff", status: "active", joinedAt: "2024-03-15", initials: "RH", accent: "#F3EDE0", team: "Mobile" },
  { id: "USR-006", name: "Nadia Kusuma", email: "nadia@excodeproject.com", role: "staff", status: "invited", joinedAt: "2026-11-20", initials: "NK", accent: "#8A6A28", team: "Academic" },
  ...people.map((name, index) => {
    const role: Role = index < 3 ? "admin" : index < 10 ? "staff" : "client";
    const initials = name.split(" ").slice(0, 2).map((part) => part[0]).join("");
    const month = String((index % 11) + 1).padStart(2, "0");
    return {
      id: `USR-${String(index + 7).padStart(3, "0")}`,
      name,
      email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@mail.com`,
      role,
      status: (index % 13 === 0 ? "inactive" : index % 9 === 0 ? "invited" : "active") as User["status"],
      joinedAt: `2025-${month}-${String((index % 26) + 1).padStart(2, "0")}`,
      initials,
      accent: accent(index),
      team: role === "staff" ? ["Engineering", "Design", "Content"][index % 3] : undefined,
    };
  }),
];

const productSeeds = [
  { id: "PRD-001", name: "Excode Commerce — Next.js Storefront Starter", price: 349_000 },
  { id: "PRD-008", name: "Aurum Design System — Figma UI Kit", price: 259_000 },
  { id: "PRD-030", name: "Skripsi Starter Kit — Template & Panduan", price: 119_000 },
  { id: "PRD-002", name: "Nusa Admin — React Dashboard Template", price: 299_000 },
  { id: "PRD-019", name: "Excode Essential Icons — 480 Icons", price: 69_000 },
  { id: "PRD-022", name: "SaaS Landing Page Template", price: 129_000 },
  { id: "PRD-004", name: "Bot WhatsApp CS Otomatis", price: 199_000 },
  { id: "PRD-012", name: "Academic Presentation Kit", price: 89_000 },
];

export const orders: Order[] = Array.from({ length: 50 }, (_, index) => {
  const seed = productSeeds[index % productSeeds.length];
  const buyer = people[(index * 3) % people.length];
  const status = index === 0 ? "pending" : statusCycle[index % statusCycle.length];
  const day = ((index * 7) % 28) + 1;
  const month = 12 - Math.floor(index / 12);
  return {
    id: `ORD-${String(index + 1).padStart(4, "0")}`,
    code: `EXC-${String(2026000 + index + 1)}`,
    client: buyer,
    email: `${buyer.toLowerCase().replace(/[^a-z]+/g, ".")}@mail.com`,
    items: [{ productId: seed.id, name: seed.name, license: index % 4 === 0 ? "Commercial" : "Personal", price: seed.price }],
    total: seed.price,
    status,
    paymentMethod: ["QRIS", "Virtual Account", "E-Wallet", "Transfer Bank"][index % 4],
    createdAt: `2026-${String(Math.max(month, 1)).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
  };
});

export const invoices: Invoice[] = orders.slice(0, 12).map((order, index) => ({
  id: `INV-${String(index + 1).padStart(4, "0")}`,
  orderCode: order.code,
  client: order.client,
  amount: order.total,
  status: order.status === "paid" || order.status === "completed" ? "paid" : "unpaid",
  issuedAt: order.createdAt,
  dueAt: `2026-12-${String(10 + index).padStart(2, "0")}`,
}));

const projectTitles = [
  ["Sistem Kasir Multi Outlet", "Project Development", "Nusantara Retail Group"],
  ["Aplikasi Fitness Personal", "Project Development", "Aurora Studio"],
  ["Dashboard Data Maritim", "UI/UX Design", "Sagara Institusi"],
  ["Portal Klien Firma Hukum", "Project Development", "Bumi Legal Partners"],
  ["Marketplace Hasil Panen", "Project Development", "Koperasi Tani Sejahtera"],
  ["Brand & Website Roastery", "UI/UX Design", "Kawan Coffee"],
  ["Sistem Antrean Klinik", "Project Development", "Klinik Medika Utama"],
  ["Undangan Digital Modular", "UI/UX Design", "Kirana Creative"],
  ["Platform Booking Travel", "Project Development", "Langit Travel"],
  ["Pendampingan Skripsi SI", "Pendampingan Project & Karya Ilmiah", "Universitas Gadjah Mada"],
  ["Aplikasi Loyalty Kopi", "Project Development", "Kopi Kita"],
  ["Perpustakaan Digital", "UI/UX Design", "Yayasan Cakrawala"],
  ["Dashboard Keuangan BUMDes", "Project Development", "BUMDes Maju Bersama"],
  ["Redesign Aplikasi Sekolah", "UI/UX Design", "SMA Cendekia"],
  ["Automasi Laporan Bulanan", "Project Development", "PT Sinar Abadi"],
  ["Template Jurnal Terakreditasi", "Pendampingan Project & Karya Ilmiah", "Universitas Negeri Yogyakarta"],
  ["Website Profil Perusahaan", "Project Development", "PT Karya Nusantara"],
  ["Aplikasi Kasir Kafe", "Project Development", "Kopi Kita"],
  ["Audit UX Portal Internal", "UI/UX Design", "Fintech Nusantara"],
  ["Pendampingan Tugas Akhir", "Pendampingan Project & Karya Ilmiah", "Institut Teknologi Bandung"],
] as const;

export const projects: Project[] = projectTitles.map(([title, service, client], index) => {
  const status = projectStatusCycle[index % projectStatusCycle.length];
  const progress = status === "completed" ? 100 : status === "review" ? 88 : status === "in_progress" ? 62 - (index % 4) * 8 : status === "scoping" ? 25 : status === "brief" ? 10 : 48;
  const month = 12 - Math.floor(index / 5);
  return {
    id: `PRJ-${String(index + 1).padStart(3, "0")}`,
    code: `EXC-PRJ-${String(index + 1).padStart(3, "0")}`,
    title,
    service,
    client,
    staff: [teamNames[index % 6], teamNames[(index + 2) % 6]],
    status,
    progress,
    budget: [4_500_000, 7_500_000, 3_200_000, 9_800_000, 12_000_000][index % 5],
    deadline: `2026-${String(Math.max(month, 1)).padStart(2, "0")}-${String(((index * 3) % 25) + 3).padStart(2, "0")}`,
    description: `Project ${title.toLowerCase()} untuk ${client}. Ruang lingkup mencakup discovery, implementasi, review, dan handover sesuai paket yang disepakati.`,
    milestones: [
      { id: `MS-${index}-1`, title: "Discovery & scoping", status: "completed", dueDate: `2026-09-${String((index % 20) + 1).padStart(2, "0")}` },
      { id: `MS-${index}-2`, title: "Desain & arsitektur", status: progress > 25 ? "completed" : "active", dueDate: `2026-10-${String((index % 20) + 1).padStart(2, "0")}`, amount: 1_500_000 },
      { id: `MS-${index}-3`, title: "Implementasi inti", status: progress > 60 ? "completed" : progress > 25 ? "active" : "upcoming", dueDate: `2026-11-${String((index % 20) + 1).padStart(2, "0")}`, amount: 2_000_000 },
      { id: `MS-${index}-4`, title: "Pengujian & handover", status: progress >= 100 ? "completed" : progress > 80 ? "active" : "upcoming", dueDate: `2026-12-${String((index % 20) + 1).padStart(2, "0")}`, amount: 1_000_000 },
    ],
    createdAt: `2026-08-${String((index % 25) + 1).padStart(2, "0")}`,
  };
});

export const tasks: Task[] = [
  { id: "TSK-001", title: "Implementasi halaman checkout", project: "Sistem Kasir Multi Outlet", projectCode: "EXC-PRJ-001", assignee: "Bagas Pratama", status: "in_progress", priority: "high", dueDate: "2026-12-09", tags: ["Frontend", "Checkout"] },
  { id: "TSK-002", title: "Review desain dashboard analitik", project: "Dashboard Data Maritim", projectCode: "EXC-PRJ-003", assignee: "Ajeng Maharani", status: "review", priority: "medium", dueDate: "2026-12-07", tags: ["Design"] },
  { id: "TSK-003", title: "Setup autentikasi & RBAC", project: "Portal Klien Firma Hukum", projectCode: "EXC-PRJ-004", assignee: "Naufal Rizky", status: "todo", priority: "urgent", dueDate: "2026-12-08", tags: ["Backend", "Security"] },
  { id: "TSK-004", title: "Penyusunan bab 4 pendampingan", project: "Pendampingan Skripsi SI", projectCode: "EXC-PRJ-010", assignee: "Nadia Kusuma", status: "in_progress", priority: "high", dueDate: "2026-12-11", tags: ["Academic"] },
  { id: "TSK-005", title: "Migrasi data produk lama", project: "Sistem Kasir Multi Outlet", projectCode: "EXC-PRJ-001", assignee: "Bagas Pratama", status: "backlog", priority: "medium", dueDate: "2026-12-15", tags: ["Data"] },
  { id: "TSK-006", title: "Komponen kartu produk", project: "Aplikasi Fitness Personal", projectCode: "EXC-PRJ-002", assignee: "Salsabila Putri", status: "done", priority: "medium", dueDate: "2026-12-02", tags: ["Design", "Component"] },
  { id: "TSK-007", title: "Integrasi pembayaran QRIS", project: "Platform Booking Travel", projectCode: "EXC-PRJ-009", assignee: "Naufal Rizky", status: "in_progress", priority: "urgent", dueDate: "2026-12-10", tags: ["Integration"] },
  { id: "TSK-008", title: "Uji responsif halaman layanan", project: "Brand & Website Roastery", projectCode: "EXC-PRJ-006", assignee: "Ajeng Maharani", status: "todo", priority: "low", dueDate: "2026-12-12", tags: ["QA"] },
  { id: "TSK-009", title: "Sinkronisasi stok multi-outlet", project: "Sistem Kasir Multi Outlet", projectCode: "EXC-PRJ-001", assignee: "Rifqi Hidayat", status: "review", priority: "high", dueDate: "2026-12-06", tags: ["Backend"] },
  { id: "TSK-010", title: "Dokumentasi handover project", project: "Sistem Antrean Klinik", projectCode: "EXC-PRJ-007", assignee: "Bagas Pratama", status: "todo", priority: "medium", dueDate: "2026-12-13", tags: ["Docs"] },
  { id: "TSK-011", title: "Perbaikan layout tabel pasien", project: "Sistem Antrean Klinik", projectCode: "EXC-PRJ-007", assignee: "Ajeng Maharani", status: "backlog", priority: "low", dueDate: "2026-12-18", tags: ["UI"] },
  { id: "TSK-012", title: "Persiapan simulasi sidang", project: "Pendampingan Tugas Akhir", projectCode: "EXC-PRJ-020", assignee: "Nadia Kusuma", status: "todo", priority: "high", dueDate: "2026-12-14", tags: ["Academic"] },
  { id: "TSK-013", title: "Optimasi query laporan", project: "Dashboard Keuangan BUMDes", projectCode: "EXC-PRJ-013", assignee: "Naufal Rizky", status: "in_progress", priority: "medium", dueDate: "2026-12-09", tags: ["Performance"] },
  { id: "TSK-014", title: "Aset ilustrasi onboarding", project: "Aplikasi Loyalty Kopi", projectCode: "EXC-PRJ-011", assignee: "Salsabila Putri", status: "done", priority: "medium", dueDate: "2026-12-01", tags: ["Illustration"] },
  { id: "TSK-015", title: "Audit aksesibilitas portal", project: "Perpustakaan Digital", projectCode: "EXC-PRJ-012", assignee: "Ajeng Maharani", status: "review", priority: "medium", dueDate: "2026-12-08", tags: ["A11y"] },
  { id: "TSK-016", title: "Setup CI/CD staging", project: "Portal Klien Firma Hukum", projectCode: "EXC-PRJ-004", assignee: "Rifqi Hidayat", status: "backlog", priority: "high", dueDate: "2026-12-16", tags: ["DevOps"] },
];

export const tickets: Ticket[] = [
  {
    id: "TKT-001", code: "EXC-TKT-0182", subject: "File sumber tidak muncul di My Library", client: "Dinda Arisanti", category: "Produk", status: "open", priority: "high", updatedAt: "2026-12-06T08:40:00",
    messages: [
      { id: "MSG-1", author: "Dinda Arisanti", role: "client", message: "Saya sudah bayar kemarin tapi file-nya masih terkunci. Bisa dibantu?", createdAt: "2026-12-06T07:20:00" },
      { id: "MSG-2", author: "Salsabila Putri", role: "support", message: "Halo Dinda, kami cek pembayarannya sudah masuk. Sedang sinkronisasi akses library, estimasi 10 menit ya.", createdAt: "2026-12-06T08:40:00" },
    ],
  },
  {
    id: "TKT-002", code: "EXC-TKT-0181", subject: "Revisi milestone 2 project kasir", client: "Hendra Gunawan", category: "Project", status: "pending", priority: "medium", updatedAt: "2026-12-05T14:10:00",
    messages: [{ id: "MSG-3", author: "Hendra Gunawan", role: "client", message: "Ada tambahan kolom di laporan stok, apakah masuk revisi paket?", createdAt: "2026-12-05T14:10:00" }],
  },
  {
    id: "TKT-003", code: "EXC-TKT-0180", subject: "Invoice belum diterima email", client: "Fajar Nugroho", category: "Pembayaran", status: "resolved", priority: "low", updatedAt: "2026-12-04T10:00:00",
    messages: [{ id: "MSG-4", author: "Fajar Nugroho", role: "client", message: "Invoice tidak masuk ke email, sudah cek spam juga.", createdAt: "2026-12-04T08:00:00" }, { id: "MSG-5", author: "Salsabila Putri", role: "support", message: "Sudah kami kirim ulang dan lampirkan di tiket ini. Mohon dicek.", createdAt: "2026-12-04T10:00:00" }],
  },
  {
    id: "TKT-004", code: "EXC-TKT-0179", subject: "Konsultasi lisensi extended", client: "Clara Wijaya", category: "Lisensi", status: "open", priority: "medium", updatedAt: "2026-12-03T16:30:00",
    messages: [{ id: "MSG-6", author: "Clara Wijaya", role: "client", message: "Untuk tim 8 orang dan 3 client, lisensi mana yang tepat?", createdAt: "2026-12-03T16:30:00" }],
  },
  {
    id: "TKT-005", code: "EXC-TKT-0178", subject: "Bug unduhan ZIP terputus", client: "Reza Fahlevi", category: "Teknis", status: "resolved", priority: "urgent", updatedAt: "2026-12-02T09:15:00",
    messages: [{ id: "MSG-7", author: "Reza Fahlevi", role: "client", message: "ZIP selalu terputus di 60% dari dua perangkat berbeda.", createdAt: "2026-12-01T21:00:00" }, { id: "MSG-8", author: "Naufal Rizky", role: "support", message: "Kami pindahkan ke signed URL baru dan menambahkan resume support. Silakan coba lagi.", createdAt: "2026-12-02T09:15:00" }],
  },
  {
    id: "TKT-006", code: "EXC-TKT-0177", subject: "Pendampingan jurnal: format sitasi", client: "Putri Ayu", category: "Akademik", status: "closed", priority: "low", updatedAt: "2026-11-28T11:00:00",
    messages: [{ id: "MSG-9", author: "Putri Ayu", role: "client", message: "Apakah template mendukung gaya APA 7?", createdAt: "2026-11-28T09:00:00" }, { id: "MSG-10", author: "Nadia Kusuma", role: "support", message: "Ya, tersedia contoh APA 7 dan IEEE. Saya lampirkan panduan singkatnya.", createdAt: "2026-11-28T11:00:00" }],
  },
];

export const reviews: Review[] = [
  { id: "REV-01", product: "Excode Commerce — Next.js Storefront Starter", user: "Reza Fahlevi", rating: 5, comment: "Struktur kodenya bersih dan dokumentasinya jelas. Setup pertama kurang dari 20 menit.", status: "published", date: "2026-12-04" },
  { id: "REV-02", product: "Aurum Design System — Figma UI Kit", user: "Clara Wijaya", rating: 5, comment: "Varian komponennya konsisten. Handoff ke developer jadi jauh lebih cepat.", status: "published", date: "2026-12-02" },
  { id: "REV-03", product: "Skripsi Starter Kit — Template & Panduan", user: "Rani Puspita", rating: 5, comment: "Checklist bimbingannya sangat membantu. Format langsung sesuai panduan kampus.", status: "published", date: "2026-11-29" },
  { id: "REV-04", product: "Nusa Admin — React Dashboard Template", user: "Bayu Prakoso", rating: 4, comment: "Sangat lengkap. Saya hanya perlu menyesuaikan beberapa komponen dengan brand.", status: "published", date: "2026-11-27" },
  { id: "REV-05", product: "Bot WhatsApp CS Otomatis", user: "Yoga Pratama", rating: 4, comment: "Berfungsi baik, butuh sedikit penyesuaian saat deploy di server sendiri.", status: "pending", date: "2026-11-25" },
  { id: "REV-06", product: "Golden Geometry — 30 Poster Pack", user: "Nabila Zahra", rating: 5, comment: "Kualitas visualnya premium, cocok untuk feed brand kami.", status: "published", date: "2026-11-22" },
  { id: "REV-07", product: "SaaS Landing Page Template", user: "Adit Wibowo", rating: 5, comment: "Animasi halus dan mudah dikustomisasi tanpa mengorbankan performa.", status: "published", date: "2026-11-20" },
  { id: "REV-08", product: "Jurnal Ilmiah Template LaTeX", user: "Putri Ayu", rating: 5, comment: "Kompilasi lancar, contoh IMRAD sangat membantu pemula.", status: "pending", date: "2026-11-18" },
];

export const coupons: Coupon[] = [
  { id: "CPN-01", code: "EXCODE10", description: "Diskon 10% untuk semua aset digital", type: "percentage", value: 10, usage: 143, limit: 500, status: "active", expiry: "2026-12-31" },
  { id: "CPN-02", code: "NEWYEAR25", description: "Potongan Rp25.000 minimum transaksi Rp150.000", type: "fixed", value: 25_000, usage: 62, limit: 300, status: "active", expiry: "2027-01-07" },
  { id: "CPN-03", code: "MAHASISWA15", description: "Diskon 15% khusus produk dokumen & template", type: "percentage", value: 15, usage: 88, limit: 200, status: "active", expiry: "2026-12-20" },
  { id: "CPN-04", code: "LAUNCH30", description: "Diskon 30% peluncuran produk baru", type: "percentage", value: 30, usage: 120, limit: 120, status: "expired", expiry: "2026-10-31" },
  { id: "CPN-05", code: "BUNDLE50", description: "Potongan Rp50.000 pembelian minimal 2 produk", type: "fixed", value: 50_000, usage: 0, limit: 150, status: "scheduled", expiry: "2027-01-15" },
];

export const auditLogs: AuditLog[] = [
  { id: "AUD-001", actor: "Naufal Rizky", action: "Mengubah role pengguna", target: "Bagas Pratama → staff", ip: "103.28.14.22", createdAt: "2026-12-06T09:12:00" },
  { id: "AUD-002", actor: "Salsabila Putri", action: "Mempublikasikan produk", target: "Aurum Design System v1.4", ip: "103.28.14.18", createdAt: "2026-12-06T08:45:00" },
  { id: "AUD-003", actor: "Naufal Rizky", action: "Menonaktifkan pengguna", target: "USR-017", ip: "103.28.14.22", createdAt: "2026-12-05T16:20:00" },
  { id: "AUD-004", actor: "Bagas Pratama", action: "Memperbarui harga produk", target: "Nusa Admin Dashboard", ip: "112.215.65.10", createdAt: "2026-12-05T14:02:00" },
  { id: "AUD-005", actor: "Salsabila Putri", action: "Menghapus ulasan", target: "REV-009 (spam)", ip: "103.28.14.18", createdAt: "2026-12-05T11:37:00" },
  { id: "AUD-006", actor: "Naufal Rizky", action: "Mengubah pengaturan pembayaran", target: "Aktifkan QRIS", ip: "103.28.14.22", createdAt: "2026-12-04T17:55:00" },
  { id: "AUD-007", actor: "Ajeng Maharani", action: "Mengunggah deliverable", target: "EXC-PRJ-003 / UI Kit v2", ip: "180.243.11.7", createdAt: "2026-12-04T15:30:00" },
  { id: "AUD-008", actor: "Salsabila Putri", action: "Membuat kupon", target: "NEWYEAR25", ip: "103.28.14.18", createdAt: "2026-12-04T10:15:00" },
  { id: "AUD-009", actor: "Naufal Rizky", action: "Mengundang anggota tim", target: "Nadia Kusuma", ip: "103.28.14.22", createdAt: "2026-12-03T09:40:00" },
  { id: "AUD-010", actor: "Bagas Pratama", action: "Menyelesaikan project", target: "EXC-PRJ-011", ip: "112.215.65.10", createdAt: "2026-12-02T18:12:00" },
  { id: "AUD-011", actor: "Naufal Rizky", action: "Menambahkan integrasi", target: "Midtrans Sandbox", ip: "103.28.14.22", createdAt: "2026-12-02T11:05:00" },
  { id: "AUD-012", actor: "Salsabila Putri", action: "Memperbarui halaman CMS", target: "Hero homepage", ip: "103.28.14.18", createdAt: "2026-12-01T13:22:00" },
];

export const notifications: Notification[] = [
  { id: "NTF-01", title: "Order baru EXC-2026042", description: "Aurum Design System — Commercial License", time: "4 menit lalu", read: false, type: "order" },
  { id: "NTF-02", title: "Tiket membutuhkan respons", description: "EXC-TKT-0182 · File sumber tidak muncul", time: "26 menit lalu", read: false, type: "ticket" },
  { id: "NTF-03", title: "Deliverable menunggu review", description: "EXC-PRJ-003 · UI Kit v2", time: "1 jam lalu", read: false, type: "project" },
  { id: "NTF-04", title: "Payout bulanan diproses", description: "Rp8.450.000 untuk 4 anggota tim", time: "3 jam lalu", read: true, type: "payout" },
  { id: "NTF-05", title: "Ulasan baru menunggu moderasi", description: "Bot WhatsApp CS Otomatis · rating 4", time: "Kemarin", read: true, type: "system" },
  { id: "NTF-06", title: "Stok lisensi diperbarui", description: "Skripsi Starter Kit v1.4 dipublikasikan", time: "Kemarin", read: true, type: "system" },
];

export const revenueSeries: RevenuePoint[] = [
  { month: "Jan", revenue: 28_400_000, orders: 82, services: 12 },
  { month: "Feb", revenue: 31_200_000, orders: 91, services: 14 },
  { month: "Mar", revenue: 36_800_000, orders: 104, services: 16 },
  { month: "Apr", revenue: 34_100_000, orders: 98, services: 15 },
  { month: "Mei", revenue: 42_600_000, orders: 121, services: 18 },
  { month: "Jun", revenue: 47_300_000, orders: 134, services: 21 },
  { month: "Jul", revenue: 51_200_000, orders: 148, services: 23 },
  { month: "Agu", revenue: 49_800_000, orders: 143, services: 22 },
  { month: "Sep", revenue: 58_400_000, orders: 164, services: 26 },
  { month: "Okt", revenue: 63_100_000, orders: 179, services: 28 },
  { month: "Nov", revenue: 69_500_000, orders: 192, services: 31 },
  { month: "Des", revenue: 74_200_000, orders: 206, services: 34 },
];

export const finance: FinanceSummary = {
  grossRevenue: 74_200_000,
  pendingPayouts: 8_450_000,
  expenses: 12_650_000,
  netProfit: 53_100_000,
  payoutSplits: [
    { name: "Naufal Rizky", role: "Lead Engineer", share: 35, amount: 2_957_500 },
    { name: "Salsabila Putri", role: "Product Designer", share: 25, amount: 2_112_500 },
    { name: "Bagas Pratama", role: "Full-stack Engineer", share: 22, amount: 1_859_000 },
    { name: "Ajeng Maharani", role: "UI/UX Designer", share: 18, amount: 1_521_000 },
  ],
  expensesList: [
    { id: "EXP-01", label: "Cloud & hosting", category: "Infrastruktur", amount: 3_200_000, date: "2026-12-01" },
    { id: "EXP-02", label: "Lisensi tools desain", category: "Software", amount: 1_850_000, date: "2026-12-01" },
    { id: "EXP-03", label: "Iklan & akuisisi", category: "Marketing", amount: 4_500_000, date: "2026-11-28" },
    { id: "EXP-04", label: "Domain & email", category: "Infrastruktur", amount: 600_000, date: "2026-11-25" },
    { id: "EXP-05", label: "Honor reviewer akademik", category: "Tim", amount: 2_500_000, date: "2026-11-22" },
  ],
};

export const library: LibraryItem[] = [
  { id: "LIB-01", product: "Excode Commerce — Next.js Storefront Starter", version: "1.3.0", license: "Commercial", purchasedAt: "2026-11-24", downloads: 4, updateAvailable: true, licenseKey: "EXC-COMM-8F3K-2M9Q" },
  { id: "LIB-02", product: "Aurum Design System — Figma UI Kit", version: "1.2.2", license: "Personal", purchasedAt: "2026-10-18", downloads: 2, updateAvailable: false, licenseKey: "EXC-PERS-4T7N-1B6R" },
  { id: "LIB-03", product: "Excode Essential Icons — 480 Icons", version: "1.1.0", license: "Extended", purchasedAt: "2026-09-03", downloads: 7, updateAvailable: false, licenseKey: "EXC-EXTD-9Q2L-7C4M" },
  { id: "LIB-04", product: "Skripsi Starter Kit — Template & Panduan", version: "1.4.0", license: "Personal", purchasedAt: "2026-08-21", downloads: 3, updateAvailable: true, licenseKey: "EXC-PERS-6H1V-3P8S" },
];

export const clientOrders = orders.slice(0, 6).map((order) => ({ ...order, client: "Dinda Arisanti", email: "dinda@mail.com" }));

export const clientProjects = projects.filter((project) => ["Nusantara Retail Group"].includes(project.client));
export const staffProjects = projects.slice(0, 4);

export { today };
