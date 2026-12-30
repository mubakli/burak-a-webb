import Link from "next/link";
import ProjectScreen from "@/components/portfolio/ProjectScreen";
import type { ProjectEntry } from "@/data/projectIndex";

export default function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <Link href={`/work/${project.slug}`} transitionTypes={["nav-forward"]} className="work-card">
      <ProjectScreen slug={project.slug} />
      <span className="work-card-text">
        <h3>{project.title}</h3>
        <span className="work-card-hook">{project.hook}</span>
        <span className="work-card-org">{project.organization}</span>
      </span>
    </Link>
  );
}
