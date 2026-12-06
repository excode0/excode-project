import { ProjectsView } from "@/components/dashboard/projects-view";
import { getProjects } from "@/services/dashboard";

export const metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <ProjectsView projects={projects} />;
}
