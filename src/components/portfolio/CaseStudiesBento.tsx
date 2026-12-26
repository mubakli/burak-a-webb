import { caseStudies } from "@/data/portfolio";
import CaseStudyCard from "@/components/portfolio/CaseStudyCard";

export default function CaseStudiesBento() {
  return (
    <div className="case-grid">
      {caseStudies.map((caseStudy) => (
        <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
      ))}
    </div>
  );
}
