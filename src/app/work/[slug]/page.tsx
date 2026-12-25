import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Tags from "@/components/common/Tags";
import CaseVisual, { hasCaseVisual } from "@/components/portfolio/CaseVisual";
import { caseStudies } from "@/data/portfolio";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

function splitFirstSentence(text: string): [string, string] {
  const match = text.match(/^(.+?[.!?])\s+([\s\S]+)$/);
  return match ? [match[1], match[2]] : [text, ""];
}

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = caseStudies.find((item) => item.slug === slug);

  if (!caseStudy) return {};

  return {
    title: caseStudy.title,
    description: caseStudy.summary,
    alternates: { canonical: `/work/${caseStudy.slug}` },
    openGraph: {
      title: caseStudy.title,
      description: caseStudy.summary,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((item) => item.slug === slug);

  if (!caseStudy) notFound();

  const otherCases = caseStudies.filter((item) => item.slug !== caseStudy.slug);
  const showVisual = hasCaseVisual(caseStudy.slug);

  return (
    <article className="page-flow shell">
      <div style={{ marginBottom: 16 }}>
        <Link className="inline-action-link" href="/projects">
          <ArrowLeft aria-hidden="true" size={16} /> Back to work
        </Link>
      </div>

      <header className="page-hero">
        <p className="muted-meta">
          {caseStudy.organization} · {caseStudy.type}
        </p>
        <h1 className="page-h1">{caseStudy.title}</h1>
        <p className="case-detail-hook">{caseStudy.hook}</p>
        <p className="lead-copy">{caseStudy.summary}</p>
      </header>

      {showVisual && (
        <div className="card case-visual-stage" style={{ marginBottom: 24, padding: 20 }}>
          <CaseVisual slug={caseStudy.slug} large />
        </div>
      )}

      <div className="case-detail-layout">
        <div className="card case-detail-sections">
          {caseStudy.sections.map((section, index) => {
            const [firstSentence, remainder] =
              index === 0 ? splitFirstSentence(section.body) : ["", section.body];

            return (
              <section className="case-detail-section" key={section.title}>
                <h2>{section.title}</h2>
                {index === 0 && remainder ? (
                  <p>
                    <span className="case-lead-sentence">{firstSentence}</span>{" "}
                    {remainder}
                  </p>
                ) : (
                  <p>{section.body}</p>
                )}
                {section.points && (
                  <ul className="bullet-list">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>

        <aside className="card case-detail-aside">
          <div>
            <p className="fact-label">Outcome</p>
            <p className="body-copy" style={{ marginTop: 6 }}>
              {caseStudy.result}
            </p>
          </div>

          <div>
            <p className="fact-label" style={{ marginBottom: 10 }}>
              Technologies
            </p>
            <Tags items={caseStudy.technologies} />
          </div>

          {caseStudy.repository && (
            <a
              className="button-secondary"
              href={caseStudy.repository}
              target="_blank"
              rel="noreferrer"
            >
              <Github aria-hidden="true" size={16} /> View repository
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          )}

          <p className="muted-meta">
            No private source code, screenshots, or proprietary implementation
            details are included.
          </p>
        </aside>
      </div>

      <nav className="section-block" aria-label="More case studies">
        <SectionHeading title="More case studies" />
        <div className="case-next-grid">
          {otherCases.map((item) => (
            <Link
              key={item.slug}
              href={`/work/${item.slug}`}
              className="card card-interactive case-card"
            >
              <div>
                <p className="case-card-org">
                  {item.organization} · {item.type}
                </p>
                <h3>{item.title}</h3>
                <p className="card-hook">{item.hook}</p>
              </div>
              <span className="action-cue">
                Read case study <ArrowRight aria-hidden="true" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </nav>
    </article>
  );
}
