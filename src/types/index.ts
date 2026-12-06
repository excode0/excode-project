import type { CategorySlug, ServiceSlug } from "@/lib/constants";

export type Role = "super_admin" | "admin" | "staff" | "client";

export type LicenseId = "personal" | "commercial" | "extended";

export type OrderStatus = "pending" | "paid" | "processing" | "completed" | "refunded" | "cancelled";
export type ProjectStatus =
  | "brief"
  | "scoping"
  | "in_progress"
  | "review"
  | "completed"
  | "on_hold";
export type TaskStatus = "backlog" | "todo" | "in_progress" | "review" | "done";
export type Priority = "low" | "medium" | "high" | "urgent";
export type TicketStatus = "open" | "pending" | "resolved" | "closed";
export type UserStatus = "active" | "invited" | "inactive";

export interface Author {
  name: string;
  role: string;
  slug: string;
  accent: string;
}

export interface ProductLicense {
  id: LicenseId;
  name: string;
  price: number;
  features: string[];
}

export interface ChangelogEntry {
  version: string;
  date: string;
  notes: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  sold: number;
  techStack: string[];
  formats: string[];
  fileSize: string;
  version: string;
  updatedAt: string;
  author: Author;
  licenses: ProductLicense[];
  features: string[];
  changelog: ChangelogEntry[];
  featured: boolean;
  bestSeller: boolean;
  isFree: boolean;
  status: "published" | "draft";
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  licenseId: LicenseId;
  licenseName: string;
  quantity: number;
  category: CategorySlug;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: number;
  description: string;
  timeline: string;
  features: string[];
  popular?: boolean;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  name: string;
  hero: string;
  overview: string;
  icon: string;
  startingPrice: number;
  turnaround: string;
  deliverables: string[];
  process: { title: string; description: string; duration: string }[];
  packages: ServicePackage[];
  faqs: { question: string; answer: string }[];
  tools: string[];
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: "Web App" | "Mobile App" | "UI/UX" | "Academic" | "Branding";
  year: number;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
  accent: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  socials: { label: string; href: string }[];
  accent: string;
  initials: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  service: string;
  initials: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: number;
  content: { heading: string; paragraphs: string[] }[];
  tags: string[];
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: "Umum" | "Produk" | "Layanan" | "Pembayaran" | "Lisensi" | "Akademik";
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  joinedAt: string;
  initials: string;
  accent: string;
  team?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  license: string;
  price: number;
}

export interface Order {
  id: string;
  code: string;
  client: string;
  email: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  createdAt: string;
}

export interface Invoice {
  id: string;
  orderCode: string;
  client: string;
  amount: number;
  status: "paid" | "unpaid";
  issuedAt: string;
  dueAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  status: "completed" | "active" | "upcoming";
  dueDate: string;
  amount?: number;
}

export interface Project {
  id: string;
  code: string;
  title: string;
  service: string;
  client: string;
  staff: string[];
  status: ProjectStatus;
  progress: number;
  budget: number;
  deadline: string;
  description: string;
  milestones: Milestone[];
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  project: string;
  projectCode: string;
  assignee: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: string;
  tags: string[];
}

export interface TicketMessage {
  id: string;
  author: string;
  role: "client" | "support";
  message: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  code: string;
  subject: string;
  client: string;
  category: string;
  status: TicketStatus;
  priority: Priority;
  updatedAt: string;
  messages: TicketMessage[];
}

export interface Review {
  id: string;
  product: string;
  user: string;
  rating: number;
  comment: string;
  status: "published" | "pending" | "rejected";
  date: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  type: "percentage" | "fixed";
  value: number;
  usage: number;
  limit: number;
  status: "active" | "expired" | "scheduled";
  expiry: string;
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  ip: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "order" | "project" | "ticket" | "system" | "payout";
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  orders: number;
  services: number;
}

export interface FinanceSummary {
  grossRevenue: number;
  pendingPayouts: number;
  expenses: number;
  netProfit: number;
  payoutSplits: { name: string; role: string; share: number; amount: number }[];
  expensesList: { id: string; label: string; category: string; amount: number; date: string }[];
}

export interface LibraryItem {
  id: string;
  product: string;
  version: string;
  license: string;
  purchasedAt: string;
  downloads: number;
  updateAvailable: boolean;
  licenseKey: string;
}

export interface ServiceRequestInput {
  service: string;
  packageId: string;
  title: string;
  description: string;
  budget: number;
  deadline: string;
  name: string;
  email: string;
  whatsapp: string;
  attachments: string[];
}
