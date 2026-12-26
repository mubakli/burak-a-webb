import { ArrowUpRight, Github } from "lucide-react";
import Tags from "@/components/common/Tags";
import type { OtherProject } from "@/data/portfolio";

type OtherProjectsListProps = {
  items: readonly OtherProject[];
};

export default function OtherProjectsList({ items }: OtherProjectsListProps) {
  const single = items.length === 1;

  return (
    <div className={single ? "other-projects-single" : "other-projects-grid"}>
      {items.map((project) => (
        <article className="card other-project-card" key={project.title}>
          <div className="other-project-head">
            <div>
              <p className="case-card-org">{project.context}</p>
              <h3>{project.title}</h3>
            </div>
            {project.status && (
              <span className="status-pill">{project.status}</span>
            )}
          </div>

          <p className="card-hook">{project.hook}</p>
          <p className="body-copy">{project.description}</p>

          <ul className="bullet-list">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="other-project-footer">
            <Tags items={project.technologies} />
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-action-link"
              >
                <Github aria-hidden="true" size={16} /> Repository
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
