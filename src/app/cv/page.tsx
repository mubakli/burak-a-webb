import type { Metadata } from "next";
import { Download, Mail } from "lucide-react";
import {
  caseStudies,
  education,
  experiences,
  otherProjects,
  professionalSummary,
  siteConfig,
  skillGroups,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: "English curriculum vitae for Full-Stack Developer Burak Asarcikli.",
  alternates: { canonical: "/cv" },
};

const graduationProject = caseStudies.find(
  ({ slug }) => slug === "risk-adaptive-agent-security",
);

export default function CvPage() {
  return (
    <div className="cv-page">
      <div className="cv-toolbar shell">
        <p>English CV · Web version</p>
        <a className="button-primary" href={siteConfig.cv.english} download>
          Download PDF <Download aria-hidden="true" size={15} />
        </a>
      </div>

      <article className="cv-document">
        <header className="cv-header">
          <div>
            <h1>Burak Asarcikli</h1>
            <p>Full-Stack Developer</p>
            <p className="cv-availability">
              {siteConfig.availability} · {siteConfig.workModes}
            </p>
          </div>
          <address>
            Istanbul, Türkiye<br />
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><br />
            <a href={siteConfig.linkedin}>linkedin.com/in/burak-asarcikli</a><br />
            <a href={siteConfig.github}>github.com/mubakli</a><br />
            <a href={siteConfig.url}>burak-asarcikli.vercel.app</a>
          </address>
        </header>

        <section className="cv-section">
          <h2>Professional Summary</h2>
          <p>{professionalSummary}</p>
        </section>

        <section className="cv-section">
          <h2>Technical Skills</h2>
          <div className="cv-skills">
            {skillGroups.map((group) => (
              <p key={group.title}>
                <strong>{group.title}:</strong> {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h2>Professional Experience</h2>
          {experiences.map((experience) => (
            <article className="cv-role" key={experience.company}>
              <header>
                <div>
                  <h3>{experience.role}</h3>
                  <p>{experience.company}</p>
                </div>
                <time>{experience.period}</time>
              </header>
              <p>{experience.context}</p>
              <ul>
                {experience.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
              <p className="cv-role-tech">
                <strong>Technology:</strong> {experience.technologies.join(", ")}
              </p>
            </article>
          ))}
        </section>

        <section className="cv-section cv-project">
          <h2>Projects</h2>
          {graduationProject && (
            <article className="cv-role">
              <header>
                <div>
                  <h3>{graduationProject.title}</h3>
                  <p>{graduationProject.type}, team of 3 · Backend and integration lead</p>
                </div>
                <time>Expected June 2027</time>
              </header>
              <ul>
                <li>{graduationProject.summary}</li>
                <li>
                  Sandboxed agent runs complete invoice payments end to end, with
                  results verified against bank records.
                </li>
              </ul>
              <p className="cv-role-tech">
                <strong>Technology:</strong> {graduationProject.technologies.join(", ")}
              </p>
            </article>
          )}
          {otherProjects.map((project) => (
            <article className="cv-role" key={project.title}>
              <header>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.context}</p>
                </div>
                {project.status && <time>{project.status}</time>}
              </header>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="cv-role-tech">
                <strong>Technology:</strong> {project.technologies.join(", ")}
              </p>
            </article>
          ))}
          <article className="cv-role">
            <header>
              <div>
                <h3>Hotel Guest Survey</h3>
                <p>demanorhotel.com/en/opinions</p>
              </div>
            </header>
            <ul>
              <li>
                Built and deployed a four-language, mobile-friendly guest survey
                for a hotel, with Excel export for staff.
              </li>
            </ul>
            <p className="cv-role-tech">
              <strong>Technology:</strong> Next.js, TypeScript, MongoDB
            </p>
          </article>
        </section>

        <section className="cv-section cv-two-column">
          <div>
            <h2>Education</h2>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
            <p>{education.period} · GPA: {education.gpa}</p>
          </div>
          <div>
            <h2>Languages</h2>
            <p>Turkish · Native</p>
            <p>English · B2</p>
          </div>
        </section>

        <footer className="cv-contact">
          <Mail aria-hidden="true" size={14} /> {siteConfig.email}
        </footer>
      </article>
    </div>
  );
}
