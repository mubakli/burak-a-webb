import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Tags from "@/components/common/Tags";
import ProgramHeader from "@/components/portfolio/ProgramHeader";
import ProjectCard from "@/components/portfolio/ProjectCard";
import ProjectShots from "@/components/portfolio/ProjectShots";
import ProjectDiagrams from "@/components/portfolio/diagrams";
import { moreProjects, type MoreProject } from "@/data/moreProjects";
import { caseStudies, type CaseStudy } from "@/data/portfolio";
import { furtherProjects, projectIndex } from "@/data/projectIndex";
import "../../work.css";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...caseStudies, ...moreProjects].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = [...caseStudies, ...moreProjects].find((item) => item.slug === slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

function CaseStudyText({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <details className="case-text">
      <summary>Read the full story</summary>
      <div>
        {caseStudy.sections.map((section) => (
          <section key={section.title}>
            <h3>{section.title}</h3>
            <p>{section.body}</p>
            {section.points && (
              <ul className="bullet-list">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p>
          No private source code, screenshots, or proprietary implementation
          details are included.
        </p>
      </div>
    </details>
  );
}

function MoreProjectFacts({ project }: { project: MoreProject }) {
  return (
    <>
      <div>
        <dt>The idea</dt>
        <dd className="case-story">
          {project.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </dd>
      </div>
      <div>
        <dt>What is in it</dt>
        <dd>
          <ul className="bullet-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </dd>
      </div>
    </>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((item) => item.slug === slug);
  const project = moreProjects.find((item) => item.slug === slug);
  const study = caseStudy ?? project;

  if (!study) notFound();

  const myPart = project?.myPart ?? caseStudy?.sections.find(({ title }) => title.startsWith("My "))?.body;

  return (
    <article>
      <ProgramHeader study={study} links={project?.links} />

      <div className="page-flow shell">
        <ProjectDiagrams slug={study.slug} />
        {project && <ProjectShots shots={project.shots} phones={project.phones} />}

        <dl className="case-facts">
          {project && <MoreProjectFacts project={project} />}
          {myPart && (
            <div>
              <dt>My part</dt>
              <dd>{myPart}</dd>
            </div>
          )}
          <div>
            <dt>Built with</dt>
            <dd>
              <Tags items={study.technologies} />
            </dd>
          </div>
        </dl>

        {caseStudy?.repository && (
          <a className="text-link" href={caseStudy.repository} target="_blank" rel="noreferrer">
            View repository <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        )}

        {caseStudy && <CaseStudyText caseStudy={caseStudy} />}

        <nav className="section-block" aria-label="See more projects">
          <SectionHeading title="See more projects" />
          <div className="work-grid">
            {furtherProjects(study.slug, 6).map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
          <Link href="/projects" transitionTypes={["nav-back"]} className="button-primary more-button">
            See all {projectIndex.length} projects <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </nav>
      </div>
    </article>
  );
}
