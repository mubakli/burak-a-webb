import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MarkScreen } from "@/components/home/museum/lastScreen";
import ScreenPicture from "./ScreenPicture";
import { pixelFont } from "@/app/fonts";
import { projectsAfter, type ProjectEntry } from "@/data/projectIndex";

type ProgramHeaderProps = {
  study: Omit<ProjectEntry, "label">;
  links?: readonly { label: string; href: string }[];
};

/** The top of a project page: the visitor is now in front of that computer. */
export default function ProgramHeader({ study, links = [] }: ProgramHeaderProps) {
  const [next] = projectsAfter(study.slug, 1);

  return (
    <ViewTransition name={`screen-${study.slug}`} share="screen" default="none">
      <header className={`program ${pixelFont.variable}`}>
        <MarkScreen slug={study.slug} />
        <div className="program-glass">
          <nav className="program-menu" aria-label="Projects">
            <Link href="/projects" transitionTypes={["nav-back"]}>
              <ArrowLeft aria-hidden="true" size={18} /> All work
            </Link>
            <Link href={`/work/${next.slug}`} transitionTypes={["nav-forward"]}>
              <span>Next: {next.label}</span> <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </nav>
          <div className="program-desk">
            <div className="program-window">
              <p className="program-title"><span>{study.organization}</span></p>
              <div className="program-text">
                <h1>{study.title}</h1>
                <p>{study.hook}</p>
                <p className="program-result">{study.result}</p>
                {links.map(({ label, href }) => (
                  <a key={href} className="program-button" href={href} target="_blank" rel="noreferrer">
                    {label} <ArrowUpRight aria-hidden="true" size={20} />
                  </a>
                ))}
              </div>
            </div>
            <ScreenPicture className="program-art" slug={study.slug} part="window" />
          </div>
        </div>
      </header>
    </ViewTransition>
  );
}
