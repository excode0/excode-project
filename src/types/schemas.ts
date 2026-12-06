import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Email wajib diisi").email("Format email tidak valid"),
  password: z.string().min(8, "Minimal 8 karakter"),
  remember: z.boolean().optional(),
});

export const registerSchema = z
  .object({
    name: z.string().min(3, "Nama minimal 3 karakter"),
    email: z.string().min(1, "Email wajib diisi").email("Format email tidak valid"),
    password: z
      .string()
      .min(8, "Minimal 8 karakter")
      .regex(/[A-Z]/, "Tambahkan minimal satu huruf besar")
      .regex(/[0-9]/, "Tambahkan minimal satu angka"),
    confirmPassword: z.string(),
    terms: z.literal(true, { message: "Setujui syarat & ketentuan untuk melanjutkan" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Konfirmasi password tidak cocok",
  });

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email wajib diisi").email("Format email tidak valid"),
});

export const contactSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Format email tidak valid"),
  topic: z.string().min(1, "Pilih topik"),
  message: z.string().min(20, "Ceritakan kebutuhanmu minimal 20 karakter"),
});

export const newsletterSchema = z.object({
  email: z.string().email("Format email tidak valid"),
});

export const serviceRequestSchema = z.object({
  service: z.string().min(1, "Pilih jenis layanan"),
  packageId: z.string().min(1, "Pilih paket"),
  title: z.string().min(5, "Judul project minimal 5 karakter"),
  description: z.string().min(40, "Jelaskan kebutuhanmu minimal 40 karakter"),
  budget: z.number().min(500_000, "Budget minimal Rp500.000"),
  deadline: z.string().min(1, "Pilih target deadline"),
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Format email tidak valid"),
  whatsapp: z
    .string()
    .min(9, "Nomor WhatsApp minimal 9 digit")
    .regex(/^[0-9+\s-]+$/, "Gunakan angka, spasi, +, atau -"),
  attachments: z.array(z.string()).optional(),
  agree: z.literal(true, { message: "Setujui kebijakan layanan" }),
});

export const checkoutSchema = z.object({
  name: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  email: z.string().email("Format email tidak valid"),
  whatsapp: z.string().min(9, "Nomor WhatsApp minimal 9 digit"),
  city: z.string().min(2, "Kota wajib diisi"),
  payment: z.string().min(1, "Pilih metode pembayaran"),
  coupon: z.string().optional(),
  notes: z.string().optional(),
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, "Ulasan minimal 10 karakter"),
});

export const ticketSchema = z.object({
  subject: z.string().min(5, "Subjek minimal 5 karakter"),
  category: z.string().min(1, "Pilih kategori"),
  priority: z.string().min(1, "Pilih prioritas"),
  message: z.string().min(20, "Detail minimal 20 karakter"),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ContactValues = z.infer<typeof contactSchema>;
export type ServiceRequestValues = z.infer<typeof serviceRequestSchema>;
export type CheckoutValues = z.infer<typeof checkoutSchema>;
