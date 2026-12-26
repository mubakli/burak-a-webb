import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Experience } from "@/data/portfolio";
import Tags from "@/components/common/Tags";

export default function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  return (
    <article className="card experience-card">
      <header className="experience-head">
        <div>
          <h3>{experience.role}</h3>
          <p className="experience-company">{experience.company}</p>
        </div>
        <time className="experience-period">{experience.period}</time>
      </header>

      <p className="body-copy">{experience.context}</p>

      <div className="experience-body">
        <ul className="bullet-list">
          {experience.contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>

        <aside className="experience-aside">
          <Tags items={experience.technologies} />
          <Link href={experience.featuredWork.href} className="experience-case-link">
            <span>Related case study</span>
            <strong>
              {experience.featuredWork.label}
              <ArrowUpRight aria-hidden="true" size={16} />
            </strong>
          </Link>
        </aside>
      </div>
    </article>
  );
}
