import { moreProjects } from "./moreProjects";
import { caseStudies } from "./portfolio";

/** What a project looks like in a list. */
export type ProjectEntry = {
  slug: string;
  /** Short everyday name, for tight places. */
  label: string;
  title: string;
  organization: string;
  hook: string;
  result: string;
};

const everything = [...caseStudies, ...moreProjects];

function entry(slug: string, label: string): ProjectEntry {
  const found = everything.find((project) => project.slug === slug);
  if (!found) throw new Error(`Missing project: ${slug}`);
  const { title, organization, hook, result } = found;
  return { slug, label, title, organization, hook, result };
}

export const projectGroups = [
  {
    id: "at-work",
    title: "At work",
    projects: [
      entry("osym-data-pipeline", "University data pipeline"),
      entry("enterprise-analytics-dashboard", "Reporting dashboard"),
      entry("bilingual-site-sync", "Turkish to English sync"),
    ],
  },
  {
    id: "apps-and-sites",
    title: "Apps and sites",
    projects: [
      entry("virtual-trade", "Virtual Trade"),
      entry("hotel-survey", "Hotel guest survey"),
      entry("medeniyetekno", "MedeniyeTekno"),
    ],
  },
  {
    id: "building-and-studying",
    title: "Building and studying",
    projects: [
      entry("risk-adaptive-agent-security", "Payment guard for AI"),
      entry("scheduling-platform", "Scheduling platform"),
      entry("splitable", "Splitable"),
      entry("phishing-email-detection", "Phishing detection"),
    ],
  },
] as const satisfies readonly { id: string; title: string; projects: readonly ProjectEntry[] }[];

export const projectIndex: readonly ProjectEntry[] = projectGroups.flatMap(({ projects }) => projects);

/** The projects that follow this one, going round. */
export function projectsAfter(slug: string, count: number): ProjectEntry[] {
  const at = projectIndex.findIndex((project) => project.slug === slug);
  return Array.from({ length: count }, (_, i) => projectIndex[(at + 1 + i) % projectIndex.length]);
}

/** For the end of a project page: first the projects that the home page photo does not show. */
export function furtherProjects(slug: string, count: number): ProjectEntry[] {
  const outsidePhoto = (project: ProjectEntry) => moreProjects.some((item) => item.slug === project.slug);
  const others = projectsAfter(slug, projectIndex.length - 1);
  return [...others.filter(outsidePhoto), ...others.filter((project) => !outsidePhoto(project))].slice(0, count);
}
