import { OrdersView } from "@/components/dashboard/orders-view";
import { getInvoices, getOrders } from "@/services/dashboard";

export const metadata = { title: "Orders" };

export default async function OrdersPage() {
  const [orders, invoices] = await Promise.all([getOrders(), getInvoices()]);
  return <OrdersView orders={orders} invoices={invoices} />;
}
