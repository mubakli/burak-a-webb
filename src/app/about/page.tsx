import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import ContactPanel from "@/components/portfolio/ContactPanel";
import ProfileRows from "@/components/portfolio/profile/ProfileRows";
import { education, siteConfig } from "@/data/portfolio";
import "../inner-pages.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Burak Asarcikli: full-stack developer, Computer Engineering student, and cyclist based in Istanbul.",
  alternates: { canonical: "/about" },
};

const current = [
  {
    title: "Internship",
    detail: "At Fabrikod, on a document platform for staff at a public institution. Reporting and permissions are my main areas.",
    href: "/work/enterprise-analytics-dashboard",
  },
  {
    title: "Graduation project",
    detail: "A security gateway for AI agents that pay invoices. I lead backend and integration in a team of three.",
    href: "/work/risk-adaptive-agent-security",
  },
  {
    title: "Scheduling product",
    detail: "My own product, with a partner. The database itself rules out double bookings.",
    href: "/work/scheduling-platform",
  },
  {
    title: "Final year",
    detail: "I expect to finish my Computer Engineering degree in 2027.",
  },
];

const club = [
  {
    title: "University technology club",
    detail: "I helped organize industry events and built the club’s website.",
    href: "/work/medeniyetekno",
  },
];

const principles = [
  {
    title: "Follow the full path",
    copy: "A defect on the screen can begin in a query, a business rule, or a deployment setting.",
    example: "When updates left some devices with a blank screen, I worked with the team to trace it back to CDN caching.",
  },
  {
    title: "Respect what exists",
    copy: "I learn the constraints, conventions, and users of existing software before introducing a new pattern.",
    example: "I built Fabrikod’s dashboard within the platform’s existing authorization model.",
  },
  {
    title: "Make claims inspectable",
    copy: "A result should show how sure it is and where it came from.",
    example: "In the annual placement data import, I made uncertain matches visible so a person could review them.",
  },
  {
    title: "Stay a beginner",
    copy: "Working across the stack means often starting something for the first time.",
    example: "I learned the deployment pattern on the first move to Docker. The rest went faster.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="I like knowing how things fit together."
        lead="I’m Burak, a full-stack developer and Computer Engineering student. I have been building production web applications since May 2025, next to my degree, from the database to the screen."
        aside={
          <Image
            className="about-band-photo"
            src="/cycling-me.jpg"
            alt="Burak in cycling gear among stone ruins"
            width={1024}
            height={1023}
            sizes="(max-width: 760px) calc(100vw - 40px), 460px"
          />
        }
      >
        <Link className="button-light" href="/experience">See my experience</Link>
        <Link className="inner-band-link" href="/projects">Browse work</Link>
      </PageHeader>

      <div className="page-flow shell">
        <section className="inner-section" aria-label="Quick facts">
          <dl className="about-facts">
            <div>
              <dt>Based in</dt>
              <dd>{siteConfig.location}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>Turkish (native) · English (B2)</dd>
            </div>
            <div>
              <dt>Studying</dt>
              <dd>
                {education.degree}
                <span>{education.school}, {education.period} · GPA {education.gpa}</span>
              </dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>{siteConfig.availability}<span>{siteConfig.workModes}</span></dd>
            </div>
          </dl>
        </section>

        <section className="section-block" aria-labelledby="right-now">
          <SectionHeading id="right-now" title="Right now" />
          <ProfileRows rows={current} />
        </section>

        <section className="section-block" aria-labelledby="how-i-work">
          <SectionHeading
            id="how-i-work"
            title="How I work"
          />
          <ul className="about-principles">
            {principles.map(({ title, copy, example }) => (
              <li key={title}>
                <h3>{title}</h3>
                <div>
                  <p>{copy}</p>
                  <p>{example}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="section-block" aria-labelledby="university">
          <SectionHeading id="university" title="At university" />
          <ProfileRows rows={club} />
        </section>

        <section className="section-block" aria-labelledby="outside-work">
          <SectionHeading id="outside-work" title="Outside work" />
          <div className="about-outside">
            <Image
              className="about-road-photo"
              src="/cycling-road.jpg"
              alt="Two bicycles resting on a forest road"
              width={1024}
              height={460}
              sizes="(max-width: 760px) 100vw, 750px"
            />
            <div className="about-interests">
              <div>
                <h3>On the road</h3>
                <p>I cycle for distance, quiet, and the view that only arrives after the climb.</p>
              </div>
              <div>
                <h3>Fragrance</h3>
                <p>Fragrance keeps me curious about memory, composition, and the character created by details that are easy to overlook.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="section-block">
          <ContactPanel heading="What are you working on?" />
        </div>
      </div>
    </>
  );
}
