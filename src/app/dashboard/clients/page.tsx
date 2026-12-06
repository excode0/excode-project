import { UsersView } from "@/components/dashboard/users-view";
import { getUsers } from "@/services/dashboard";

export const metadata = { title: "Clients" };

export default async function ClientsPage() {
  const users = await getUsers();
  return <UsersView users={users.filter((user) => user.role === "client")} clientsOnly />;
}
