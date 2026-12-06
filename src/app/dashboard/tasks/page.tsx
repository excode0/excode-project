import { TaskBoard } from "@/components/dashboard/task-board";
import { getTasks } from "@/services/dashboard";

export const metadata = { title: "My Tasks" };

export default async function TasksPage() {
  const tasks = await getTasks();
  return <TaskBoard tasks={tasks} />;
}
