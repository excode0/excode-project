import { EarningsView } from "@/components/dashboard/earnings-view";
import { getRevenueSeries } from "@/services/dashboard";

export const metadata = { title: "Earnings" };

export default async function EarningsPage() {
  const revenue = await getRevenueSeries();
  return <EarningsView revenue={revenue} />;
}
