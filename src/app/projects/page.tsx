import type { Metadata } from "next";
import SectionHeading from "@/components/common/SectionHeading";
import CaseStudiesBento from "@/components/portfolio/CaseStudiesBento";
import ContactPanel from "@/components/portfolio/ContactPanel";
import OtherProjectsList from "@/components/portfolio/OtherProjectsList";
import ProductsShowcase from "@/components/portfolio/ProductsShowcase";
import { otherProjects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Engineering case studies, shipped web and mobile products, and active builds by Burak Asarcikli.",
  alternates: { canonical: "/projects" },
};

export default function WorkPage() {
  return (
    <div className="page-flow shell">
      <header className="page-hero">
        <h1 className="page-h1">Work</h1>
        <p className="lead-copy">
          Production engineering write-ups, shipped web and mobile applications,
          and ongoing product and research work.
        </p>
      </header>

      <section aria-label="Case studies">
        <SectionHeading
          title="Case studies"
          description="Technical problems, constraints, and outcomes from production systems and graduation research."
        />
        <CaseStudiesBento />
      </section>

      <section className="section-block" aria-label="Products">
        <SectionHeading
          title="Products I've built"
          description="Select a product card to inspect screenshots, technical notes, and live deployments."
        />
        <ProductsShowcase />
      </section>

      <section
        className="section-block"
        id="building-and-studying"
        aria-labelledby="building-studying-heading"
      >
        <SectionHeading
          id="building-studying-heading"
          title="Building & research"
          description="Systems currently in development and university machine learning work."
        />
        <OtherProjectsList items={otherProjects} />
      </section>

      <div className="section-block">
        <ContactPanel />
      </div>
    </div>
  );
}
