import Link from "next/link";
import Tags from "@/components/common/Tags";
import type { Experience } from "@/data/portfolio";

const fuyabeFigures = [
  { value: "30,000+", label: "Monthly active users" },
  { value: "4,000+", label: "At peak within 30 minutes" },
  { value: "5+", label: "Applications moved from PM2 to Docker" },
];

const fuyabeChanges = [
  {
    title: "Annual ÖSYM placement data",
    before: "About two days reshaping Excel files by hand each year.",
    after: "I built a program that reads the files and matches records. Uncertain matches go to a person.",
  },
  {
    title: "Updates to the English site",
    before: "Copying and translating Turkish site changes by hand took an estimated five hours a week.",
    after: "I built a tool that adapts changes with an LLM API and opens a pull request for review.",
  },
  {
    title: "Application deployment",
    before: "Applications on PM2 were hard to scale and ran with version mismatches.",
    after: "I moved each application into Docker with a consistent CI/CD pipeline.",
  },
  {
    title: "Reporting API",
    before: "Heavy queries put load on the reporting API.",
    after: "I reworked the queries and pagination to reduce the load.",
  },
];

const fabrikodChanges = [
  {
    title: "Dashboard",
    before: "Staff could see only the total number of uploaded pages.",
    after: "I added progress by province and office, trends by day, week and month, and activity per user.",
  },
  {
    title: "Data that agrees",
    before: "Deleting an upload could leave a document record that still counted. Page counts and file metadata disagreed across tables.",
    after: "I fixed the deletion and the discrepancies in page counts and metadata.",
  },
];

export default function ExperienceCard({ experience }: { experience: Experience }) {
  const isFuyabe = experience.company === "Fuyabe Software";
  const isFabrikod = experience.company === "Fabrikod";
  const changes = isFuyabe ? fuyabeChanges : fabrikodChanges;

  return (
    <article className="timeline-role">
      <header className="timeline-role-header">
        <h3>{experience.company}</h3>
        <p>{experience.role}</p>
        <p>{experience.period}</p>
      </header>

      <div className="timeline-role-body">
        <p className="timeline-context">
          {isFuyabe
            ? "I was one of three developers on Tercih Rehberim, a university-preference platform. I worked across the whole product."
            : isFabrikod
              ? "I work on a document-management platform for staff at a public institution as part of my long-term internship."
              : experience.context}
        </p>

        {isFuyabe && (
          <dl className="timeline-figures">
            {fuyabeFigures.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {(isFuyabe || isFabrikod) ? (
          <>
            <div className="role-changes">
              {changes.map(({ title, before, after }) => (
                <div className="role-change" key={title}>
                  <h4>{title}</h4>
                  <dl>
                    <div><dt>Before</dt><dd>{before}</dd></div>
                    <div><dt>After</dt><dd>{after}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
            <div className="role-groups">
              {isFuyabe ? (
                <>
                  <div>
                    <h4>Product</h4>
                    <p>I built role-based authorization, Google sign-in, email and SMS one-time codes, notifications, preference lists with filtering and Excel export, and AI-assisted preference analysis with rate limiting.</p>
                  </div>
                  <div>
                    <h4>Reliability</h4>
                    <p>When some devices showed a blank screen after updates, restarting did not help. We traced it to CDN caching. I also found why a client’s query never returned. While the release was delayed, I ran the corrected version locally to produce the reports they needed.</p>
                  </div>
                  <div>
                    <h4>Team</h4>
                    <p>I reviewed code, mentored interns and set up Linux servers on Azure virtual machines. We met weekly and tracked work in Jira.</p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h4>Permissions</h4>
                    <p>I build user and permission services and the interfaces that adapt to each role.</p>
                  </div>
                  <div>
                    <h4>Team</h4>
                    <p>My team includes seven to eight developers, plus testers and a designer. We meet briefly each morning and track work in ClickUp.</p>
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <ul className="bullet-list">
            {experience.contributions.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}

        <footer className="role-footer">
          <Tags items={experience.technologies} />
          <div>
            <Link href={experience.featuredWork.href} className="inner-case-link">
              {experience.featuredWork.label} case study
            </Link>
            {isFuyabe && (
              <Link href="/work/bilingual-site-sync" className="inner-case-link">
                Bilingual site sync case study
              </Link>
            )}
          </div>
        </footer>
      </div>
    </article>
  );
}
