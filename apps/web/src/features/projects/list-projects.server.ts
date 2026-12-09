import type { ProjectSummary } from "./project-summary";
import { projects } from "./projects.local";

export async function listProjects(): Promise<ProjectSummary[]> {
  return projects;
}
