import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import MuseumHero from "@/components/home/museum/MuseumHero";
import "@/components/home/museum/museum.css";
import ContactPanel from "@/components/portfolio/ContactPanel";
import { pixelFont } from "@/app/fonts";
import { education, experiences, siteConfig } from "@/data/portfolio";
import "./work.css";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    email: `mailto:${siteConfig.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Istanbul",
      addressCountry: "TR",
    },
    sameAs: [siteConfig.github, siteConfig.linkedin],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: education.school,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MuseumHero />

      <div className="page-flow shell">
        <section className="section-block" style={{ marginTop: 40 }} aria-labelledby="history-heading">
          <SectionHeading id="history-heading" title="Work and study" />
          <ul className="work-history">
            {experiences.map((job) => (
              <li key={job.company}>
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                  <p>{job.period}</p>
                </div>
                <div>
                  <p className="work-copy">{job.context}</p>
                </div>
              </li>
            ))}
            <li>
              <div>
                <h3>{education.school}</h3>
                <p>{education.period}</p>
              </div>
              <div>
                <p className="work-copy">
                  {education.degree}, GPA {education.gpa}. {siteConfig.availability}.
                </p>
              </div>
            </li>
          </ul>
          <Link href="/experience" className={`experience-door ${pixelFont.variable}`}>
            <span className="program-title"><span>Experience</span></span>
            <span className="experience-door-body">
              <span>
                <strong>See what I changed at each job</strong>
                <span>How it worked before, what I built, and how it works now.</span>
              </span>
              <span className="experience-door-button">
                Full experience <ArrowRight aria-hidden="true" size={24} />
              </span>
            </span>
          </Link>
        </section>

        <div className="section-block">
          <ContactPanel />
        </div>
      </div>
    </>
  );
}
