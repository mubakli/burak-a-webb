import Link from "next/link";
import { pixelFont } from "@/app/fonts";
import { projectIndex } from "@/data/projectIndex";

/** Every project in one window, like a folder on the old computers. */
export default function ProjectDirectory() {
  return (
    <nav className={`directory ${pixelFont.variable}`} aria-label="All projects">
      <p className="program-title"><span>{projectIndex.length} projects</span></p>
      <ul>
        {projectIndex.map(({ slug, label }) => (
          <li key={slug}>
            <Link href={`/work/${slug}`} transitionTypes={["nav-forward"]}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
