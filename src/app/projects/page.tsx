import type { Metadata } from "next";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import ContactPanel from "@/components/portfolio/ContactPanel";
import ProjectCard from "@/components/portfolio/ProjectCard";
import ProjectDirectory from "@/components/portfolio/ProjectDirectory";
import { projectGroups } from "@/data/projectIndex";
import "../work.css";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Engineering case studies, shipped web and mobile products, and active builds by Burak Asarcikli.",
  alternates: { canonical: "/projects" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="Work"
        lead="Tools and dashboards from my jobs, apps and sites of my own, and what I am building and studying now. Each one opens with a drawing."
        aside={<ProjectDirectory />}
      />
      <div className="page-flow shell">
        {projectGroups.map(({ id, title, projects }, index) => (
          <section key={id} id={id} className={index ? "section-block" : undefined} aria-labelledby={`${id}-heading`}>
            <SectionHeading id={`${id}-heading`} title={title} />
            <div className="work-grid" data-lead={projects.length % 3 === 1}>
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        ))}

        <div className="section-block">
          <ContactPanel />
        </div>
      </div>
    </>
  );
}
