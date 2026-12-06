import { coupons } from "@/mocks/dashboard";
import type { CartItem, Order } from "@/types";
import { simulate } from "./api-client";

export async function validateCoupon(code: string, subtotal: number) {
  await simulate(null, 260);
  const normalized = code.trim().toUpperCase();
  const coupon = coupons.find((item) => item.code === normalized && item.status === "active");
  if (!coupon) {
    return { valid: false as const, message: "Kode kupon tidak ditemukan atau sudah berakhir.", discount: 0 };
  }
  if (coupon.usage >= coupon.limit) {
    return { valid: false as const, message: "Kuota kupon sudah habis.", discount: 0 };
  }
  const discount = coupon.type === "percentage" ? Math.round((subtotal * coupon.value) / 100) : coupon.value;
  return {
    valid: true as const,
    message: `Kupon ${coupon.code} berhasil diterapkan.`,
    discount: Math.min(discount, subtotal),
  };
}

/**
 * INTEGRATION: buat order di database + payment gateway (Midtrans/Xendit).
 * Saat ini hanya mensimulasikan order agar UI checkout dapat diuji end-to-end.
 */
export async function createOrder(input: {
  items: CartItem[];
  customer: { name: string; email: string; whatsapp: string };
  paymentMethod: string;
  discount: number;
}): Promise<Order> {
  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order: Order = {
    id: `ORD-${Date.now()}`,
    code: `EXC-${Math.floor(1_000_000 + Math.random() * 8_999_999)}`,
    client: input.customer.name,
    email: input.customer.email,
    items: input.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      license: item.licenseName,
      price: item.price,
    })),
    total: subtotal - input.discount,
    status: "pending",
    paymentMethod: input.paymentMethod,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  return simulate(order, 700);
}
