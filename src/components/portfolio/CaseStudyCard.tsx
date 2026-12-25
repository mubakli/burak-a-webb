import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import CaseVisual from "@/components/portfolio/CaseVisual";

type CaseStudyCardProps = {
  caseStudy: CaseStudy;
};

export default function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <Link
      href={`/work/${caseStudy.slug}`}
      className="card card-interactive case-card"
    >
      <div className="case-card-content">
        <div>
          <p className="case-card-org">
            {caseStudy.organization} · {caseStudy.type}
          </p>
          <h3>{caseStudy.title}</h3>
          <p className="card-hook">{caseStudy.hook}</p>
          <p className="case-card-summary">{caseStudy.summary}</p>
        </div>

        <div className="case-card-result">{caseStudy.result}</div>

        <span className="action-cue">
          Read case study <ArrowRight aria-hidden="true" size={16} />
        </span>
      </div>

      <CaseVisual slug={caseStudy.slug} />
    </Link>
  );
}
