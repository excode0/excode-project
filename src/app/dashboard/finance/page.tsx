import { FinanceView } from "@/components/dashboard/finance-view";
import { getFinanceSummary, getRevenueSeries } from "@/services/dashboard";

export const metadata = { title: "Finance" };

export default async function FinancePage() {
  const [finance, revenue] = await Promise.all([getFinanceSummary(), getRevenueSeries()]);
  return <FinanceView finance={finance} revenue={revenue} />;
}
