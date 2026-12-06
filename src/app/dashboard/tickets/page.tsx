import { TicketsView } from "@/components/dashboard/tickets-view";
import { getTickets } from "@/services/dashboard";

export const metadata = { title: "Support Tickets" };

export default async function TicketsPage() {
  const tickets = await getTickets();
  return <TicketsView tickets={tickets} />;
}
