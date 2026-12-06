import { ProductsView } from "@/components/dashboard/products-view";
import { getProducts } from "@/services/products";

export const metadata = { title: "Products" };

export default async function DashboardProductsPage() {
  const products = await getProducts();
  return <ProductsView products={products} />;
}
