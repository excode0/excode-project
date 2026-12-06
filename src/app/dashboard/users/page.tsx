import { UsersView } from "@/components/dashboard/users-view";
import { getUsers } from "@/services/dashboard";

export const metadata = { title: "Users & Team" };

export default async function UsersPage() {
  const users = await getUsers();
  return <UsersView users={users} />;
}
