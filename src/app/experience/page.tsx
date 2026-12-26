import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import ContactPanel from "@/components/portfolio/ContactPanel";
import ExperienceCard from "@/components/portfolio/ExperienceCard";
import SkillsGrid from "@/components/portfolio/SkillsGrid";
import { experiences, siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Burak Asarcikli's professional full-stack development experience at Fabrikod and Fuyabe Software.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="page-flow shell">
      <header className="page-hero">
        <h1 className="page-h1">Experience</h1>
        <p className="lead-copy">
          Shipping production features across frontend interfaces, backend APIs,
          relational data models, and deployment pipelines.
        </p>
        <div className="button-row">
          <a className="button-primary" href={siteConfig.cv.english} download>
            Download CV <Download aria-hidden="true" size={16} />
          </a>
          <Link className="button-secondary" href="/projects">
            See my work <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </header>

      <section aria-label="Roles">
        <SectionHeading
          title="Roles"
          description="Where I have worked, what I contributed, and the technologies used in production."
        />
        <div className="experience-list">
          {experiences.map((experience) => (
            <ExperienceCard experience={experience} key={experience.company} />
          ))}
        </div>
      </section>

      <section className="section-block" aria-label="Technical skills">
        <SectionHeading
          title="Technical skills"
          description="The languages, frameworks, and delivery tools behind the production work above."
        />
        <SkillsGrid />
      </section>

      <div className="section-block">
        <ContactPanel />
      </div>
    </div>
  );
}
