import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Download, Github, Linkedin } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import CaseStudiesBento from "@/components/portfolio/CaseStudiesBento";
import ContactPanel from "@/components/portfolio/ContactPanel";
import OtherProjectsList from "@/components/portfolio/OtherProjectsList";
import ProductsShowcase from "@/components/portfolio/ProductsShowcase";
import { education, experiences, otherProjects, siteConfig } from "@/data/portfolio";

export default function Home() {
  const currentRole = experiences[0];
  const inDevelopment = otherProjects.filter((item) => item.status === "In development");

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
    <div className="page-flow shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero-bento" aria-labelledby="hero-title">
        <div className="bento-grid">
          <div className="card hero-copy-card span-8">
            <div>
              <p className="hero-greeting">Hi, I&apos;m Burak.</p>
              <h1 id="hero-title" className="page-h1">
                Full-stack developer who follows problems end to end.
              </h1>
              <p className="lead-copy">
                I build web products in Istanbul, from PostgreSQL schemas and .NET
                or TypeScript APIs to the interface people use.
              </p>
              <p className="hero-availability">
                {siteConfig.availability} · {siteConfig.workModes}
              </p>
            </div>

            <div className="hero-actions">
              <div className="button-row">
                <Link className="button-primary" href="#selected-work">
                  See my work <ArrowDown aria-hidden="true" size={16} />
                </Link>
                <a className="button-secondary" href={siteConfig.cv.english} download>
                  Download CV <Download aria-hidden="true" size={16} />
                </a>
              </div>

              <div className="hero-socials" aria-label="Social profiles">
                <a
                  className="inline-action-link"
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github aria-hidden="true" size={17} /> GitHub
                </a>
                <a
                  className="inline-action-link"
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin aria-hidden="true" size={17} /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="card hero-portrait-card span-4">
            <Image
              src="/Myphoto.webp"
              alt="Burak Asarcikli smiling beside a collection of vintage computers"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 380px"
            />
          </div>
        </div>

        <div className="bento-grid fact-row" aria-label="Current status and highlight">
          {currentRole && (
            <article className="card fact-card span-4">
              <p className="fact-label">Now</p>
              <div>
                <p className="fact-value">
                  {currentRole.role} at {currentRole.company}
                </p>
                <p className="fact-sub">
                  Document-management platform across C#/.NET and Next.js.
                </p>
              </div>
            </article>
          )}

          <article className="card fact-card span-4">
            <p className="fact-label">Studying</p>
            <div>
              <p className="fact-value">{education.degree}</p>
              <p className="fact-sub">
                {education.school}, {education.period} · GPA {education.gpa}
              </p>
            </div>
          </article>

          <Link href="/experience" className="card card-interactive fact-card span-4">
            <div>
              <p className="fact-metric-value">30,000+</p>
              <p className="fact-sub">
                monthly active users on Tercih Rehberim, the platform I helped
                build at Fuyabe (2025)
              </p>
            </div>
            <span className="action-cue">
              See experience <ArrowRight aria-hidden="true" size={16} />
            </span>
          </Link>
        </div>
      </section>

      <section className="section-block" id="selected-work" aria-labelledby="selected-work-heading">
        <SectionHeading
          id="selected-work-heading"
          title="Selected work"
          description="Production systems, reporting dashboards, AI workflows, and graduation research."
          action={
            <Link href="/projects" className="inline-action-link">
              All work <ArrowRight aria-hidden="true" size={16} />
            </Link>
          }
        />
        <CaseStudiesBento />
      </section>

      <section className="section-block" aria-labelledby="products-heading">
        <SectionHeading
          id="products-heading"
          title="Products I've built"
          description="Web and mobile applications I built and shipped. Select any product to inspect the screenshots."
        />
        <ProductsShowcase />
      </section>

      {inDevelopment.length > 0 && (
        <section className="section-block" aria-labelledby="building-now-heading">
          <SectionHeading
            id="building-now-heading"
            title="Currently building"
            action={
              <Link href="/projects#building-and-studying" className="inline-action-link">
                More projects <ArrowRight aria-hidden="true" size={16} />
              </Link>
            }
          />
          <OtherProjectsList items={inDevelopment} />
        </section>
      )}

      <section className="section-block" aria-labelledby="outside-work-heading">
        <SectionHeading
          id="outside-work-heading"
          title="Outside work"
          description="Long roads on two wheels and a curiosity for how fragrance notes fit together."
        />

        <div className="bento-grid">
          <article className="card photo-story-card span-5">
            <div className="photo-story-media photo-story-square">
              <Image
                src="/cycling-me.jpg"
                alt="Burak during a cycling trip among ancient ruins"
                fill
                sizes="(max-width: 960px) 100vw, 480px"
              />
            </div>
            <div className="photo-story-body">
              <h3>A clear head starts with a long road.</h3>
              <p className="body-copy">
                Cycling is how I reset the noise, test my patience, and see what
                exists beyond the usual route. The climb is part of the point.
              </p>
            </div>
          </article>

          <div className="outside-stack span-7">
            <article className="card photo-story-card">
              <div className="photo-story-media photo-story-wide">
                <Image
                  src="/cycling-road.jpg"
                  alt="Two bicycles resting beside a quiet forest road"
                  fill
                  sizes="(max-width: 960px) 100vw, 660px"
                />
              </div>
              <div className="photo-story-body">
                <h3>Take the scenic route when you can.</h3>
                <p className="body-copy">
                  Distance, quiet stretches of road, and the view that only
                  arrives after the climb.
                </p>
              </div>
            </article>

            <article className="card text-story-card">
              <p className="fact-label">Fragrance</p>
              <h3>Small notes, distinct character.</h3>
              <p className="body-copy">
                Fragrance taught me to notice composition: how separate notes
                can become an identity, and how tiny changes alter the whole.
              </p>
            </article>
          </div>
        </div>
      </section>

      <div className="section-block">
        <ContactPanel />
      </div>
    </div>
  );
}
