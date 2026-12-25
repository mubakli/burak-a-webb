import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import ContactPanel from "@/components/portfolio/ContactPanel";
import { education, siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Burak Asarcikli: full-stack developer, Computer Engineering student, and cyclist based in Istanbul.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Follow the full path",
    copy: "A UI defect can begin in a query, business rule, or deployment setting. I trace the behavior through the system before deciding where the fix belongs.",
  },
  {
    title: "Respect what exists",
    copy: "Real software already has constraints, conventions, and users. Understanding those relationships comes before introducing a new pattern.",
  },
  {
    title: "Make claims inspectable",
    copy: "I would rather explain one real contribution, its constraints, and its outcome than hide behind a broad label.",
  },
  {
    title: "Stay a beginner",
    copy: "Breadth gives me context, not mastery. I try to keep the curiosity of a beginner while developing better engineering judgment through practice.",
  },
];

export default function AboutPage() {
  return (
    <div className="page-flow shell">
      <section className="bento-grid" aria-labelledby="about-title">
        <div className="card hero-copy-card span-8">
          <div>
            <h1 id="about-title" className="page-h1">
              I like knowing how things fit together.
            </h1>
            <p className="lead-copy">
              I&apos;m Burak, a full-stack developer and Computer Engineering
              student in Istanbul. I am most at home somewhere between a useful
              question and a working answer.
            </p>
            <p className="body-copy" style={{ marginTop: 14 }}>
              Software is where that curiosity becomes practical. It lets me
              move between the visible and invisible parts of a system, learn
              why each decision exists, and leave the whole thing a little more
              understandable.
            </p>
          </div>
          <div className="button-row">
            <Link className="button-primary" href="/experience">
              See my experience <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link className="button-secondary" href="/projects">
              Browse work
            </Link>
          </div>
        </div>

        <figure className="card photo-story-card span-4" style={{ margin: 0 }}>
          <div
            className="hero-portrait-card"
            style={{ flex: 1, border: 0, borderRadius: 0, boxShadow: "none" }}
          >
            <Image
              src="/Myphoto.webp"
              alt="Burak smiling beside a collection of vintage computers"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 380px"
            />
          </div>
          <figcaption className="about-caption">
            Naturally, I found the old computers.
          </figcaption>
        </figure>
      </section>

      <section className="bento-grid fact-row" aria-label="Quick facts">
        <article className="card fact-card span-4">
          <p className="fact-label">Based in</p>
          <p className="fact-value">{siteConfig.location}</p>
        </article>
        <article className="card fact-card span-4">
          <p className="fact-label">Languages</p>
          <p className="fact-value">Turkish &amp; English</p>
        </article>
        <article className="card fact-card span-4">
          <p className="fact-label">Studying</p>
          <div>
            <p className="fact-value">{education.degree}</p>
            <p className="fact-sub">
              {education.school}, {education.period} · GPA {education.gpa}
            </p>
          </div>
        </article>
      </section>

      <section className="section-block" aria-label="How I work">
        <SectionHeading
          title="How I work"
          description="Habits shaped by following production problems across frontend, backend, and data boundaries."
        />
        <div className="principles-grid">
          {principles.map((principle) => (
            <article className="card principle-card" key={principle.title}>
              <h3>{principle.title}</h3>
              <p className="body-copy">{principle.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-label="Outside work">
        <SectionHeading
          title="Outside work"
          description="Different ways of paying attention away from the keyboard."
        />
        <div className="bento-grid">
          <article className="card photo-story-card span-7">
            <div className="photo-story-media photo-story-wide">
              <Image
                src="/cycling-road.jpg"
                alt="Two bicycles resting on a forest road"
                fill
                sizes="(max-width: 960px) 100vw, 660px"
              />
            </div>
            <div className="photo-story-body">
              <h3>On the road</h3>
              <p className="body-copy">
                I cycle for distance, quiet, and the view that only arrives
                after the climb. It is equal parts movement and reset.
              </p>
            </div>
          </article>

          <article className="card text-story-card span-5">
            <p className="fact-label">Fragrance</p>
            <h3>In the details</h3>
            <p className="body-copy">
              Fragrance keeps me curious about memory, composition, and the
              character created by details that are easy to overlook.
            </p>
          </article>
        </div>
      </section>

      <div className="section-block">
        <ContactPanel heading="What are you working on?" />
      </div>
    </div>
  );
}
