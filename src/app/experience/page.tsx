import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import ContactPanel from "@/components/portfolio/ContactPanel";
import ExperienceCard from "@/components/portfolio/ExperienceCard";
import SkillsGrid from "@/components/portfolio/SkillsGrid";
import ProfileRows from "@/components/portfolio/profile/ProfileRows";
import WorkStudy from "@/components/portfolio/profile/WorkStudy";
import { experiences, siteConfig } from "@/data/portfolio";
import "../inner-pages.css";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Burak Asarcikli's professional full-stack development experience at Fabrikod and Fuyabe Software.",
  alternates: { canonical: "/experience" },
};

const projects = [
  {
    title: "Graduation project",
    detail: "I lead backend and integration in a team of three. The project is due in June 2027.",
    href: "/work/risk-adaptive-agent-security",
  },
  {
    title: "Phishing email detection",
    detail: "I prepared 42,800 emails from six public sources for a deep learning course project in a team of three.",
    href: "/work/phishing-email-detection",
  },
  {
    title: "Splitable",
    detail: "I built the account flows and the debt and payment system for this two-person course project.",
    href: "/work/splitable",
  },
  {
    title: "Scheduling platform",
    detail: "I lead technical planning for a product I’m developing with a partner.",
    href: "/work/scheduling-platform",
  },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        title="Experience"
        lead="I work across interfaces, APIs, databases and deployment."
      >
        <a className="button-light" href={siteConfig.cv.english} download>Download CV</a>
        <Link className="inner-band-link" href="/projects">See my work</Link>
      </PageHeader>

      <div className="page-flow shell">
        <section className="inner-section" aria-labelledby="work-study">
          <SectionHeading id="work-study" title="Work and study, side by side" />
          <WorkStudy />
        </section>

        <section className="section-block" aria-labelledby="roles">
          <SectionHeading id="roles" title="Roles" />
          <ol className="inner-timeline" role="list">
            {experiences.map((experience) => (
              <li key={experience.company}>
                <ExperienceCard experience={experience} />
              </li>
            ))}
          </ol>
        </section>

        <section className="section-block" aria-labelledby="my-projects">
          <SectionHeading id="my-projects" title="At university and on my own" />
          <ProfileRows rows={projects} />
        </section>

        <section className="section-block" aria-labelledby="technical-skills">
          <SectionHeading id="technical-skills" title="Technical skills" />
          <SkillsGrid />
        </section>

        <div className="section-block">
          <ContactPanel />
        </div>
      </div>
    </>
  );
}
