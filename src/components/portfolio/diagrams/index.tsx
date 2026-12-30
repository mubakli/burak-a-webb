import type { ComponentType } from "react";
import DashboardDiagrams from "./DashboardDiagrams";
import { LanguagesDiagram, OrderDiagram, PhishingDiagram, SchedulingDiagrams, SplitDiagram } from "./MoreDiagrams";
import PipelineDiagrams from "./PipelineDiagrams";
import RiskDiagrams from "./RiskDiagrams";
import SyncDiagrams from "./SyncDiagrams";
import "./diagrams.css";

const diagrams: Record<string, ComponentType> = {
  "risk-adaptive-agent-security": RiskDiagrams,
  "enterprise-analytics-dashboard": DashboardDiagrams,
  "osym-data-pipeline": PipelineDiagrams,
  "bilingual-site-sync": SyncDiagrams,
  "virtual-trade": OrderDiagram,
  "hotel-survey": LanguagesDiagram,
  "scheduling-platform": SchedulingDiagrams,
  splitable: SplitDiagram,
  "phishing-email-detection": PhishingDiagram,
};

export default function ProjectDiagrams({ slug }: { slug: string }) {
  const Diagrams = diagrams[slug];
  return Diagrams ? <Diagrams /> : null;
}
