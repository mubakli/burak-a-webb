import { caseStudies, type CaseStudy } from "@/data/portfolio";
import screens from "./screens.json";

type Point = readonly [x: number, y: number];

export type Exhibit = {
  slug: string;
  /** Short everyday name; the full title is shown once the screen is open. */
  label: string;
  /** Sizes and positions of its pictures, from scripts/render-screens.mjs. */
  screen: (typeof screens)[keyof typeof screens];
  /** Outline of the glass: the area that can be clicked. */
  glass: readonly Point[];
  /** Degrees the screen leans in the photo; the zoom straightens it. */
  tilt: number;
  study: CaseStudy;
};

type ExhibitSource = Omit<Exhibit, "study" | "screen"> & { slug: keyof typeof screens };

function getStudy(slug: string): CaseStudy {
  const found = caseStudies.find((item) => item.slug === slug);
  if (!found) throw new Error(`Missing case study: ${slug}`);
  return found;
}

/**
 * The four switched-off screens in the photo, measured on its 1200x1600 original
 * (public/Myphoto.webp). public/museum-room.webp is the same framing at twice the
 * size. Replacing or cropping the photo means re-tracing them
 * here and in scripts/render-screens.mjs, which draws what they show.
 */
const sources: readonly ExhibitSource[] = [
  {
    // The Macintosh Burak is pointing at.
    slug: "risk-adaptive-agent-security",
    label: "Payment guard for AI agents",
    tilt: 7.3,
    glass: [[748, 757], [810, 762], [873, 773], [868, 822], [859, 862], [800, 856], [738, 842], [741, 800]],
  },
  {
    slug: "enterprise-analytics-dashboard",
    label: "Reporting dashboard",
    tilt: 11,
    glass: [[912, 908], [1097, 944], [1073, 1066], [985, 1050], [896, 1024]],
  },
  {
    slug: "osym-data-pipeline",
    label: "University data pipeline",
    tilt: 4.7,
    glass: [[380, 514], [514, 525], [501, 634], [369, 620]],
  },
  {
    // Runs on behind his head; public/museum-front.webp puts him back in front.
    slug: "bilingual-site-sync",
    label: "Turkish to English site sync",
    tilt: 6.4,
    glass: [
      [648, 607], [791, 623], [775, 711], [768, 711], [729, 730], [628, 715.5],
    ],
  },
];

export const exhibits: readonly Exhibit[] = sources.map((source) => ({
  ...source,
  screen: screens[source.slug],
  study: getStudy(source.slug),
}));

/** Runs a strip of frames, first moving after `start` seconds; the keyframes are in screens.css. */
export const screenMotion = (
  { slug, screen }: { slug: string; screen: { seconds: number; rest: number } },
  start: number,
): React.CSSProperties => ({
  animationName: `moves-${slug}`,
  animationDuration: `${screen.seconds}s`,
  animationDelay: `${(start - screen.rest).toFixed(2)}s`,
});
