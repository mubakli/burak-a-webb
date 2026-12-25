type CaseVisualProps = {
  slug: string;
  large?: boolean;
};

const KNOWN_VISUAL_SLUGS = new Set([
  "osym-data-pipeline",
  "enterprise-analytics-dashboard",
  "risk-adaptive-agent-security",
  "bilingual-site-sync",
]);

export function hasCaseVisual(slug: string): boolean {
  return KNOWN_VISUAL_SLUGS.has(slug);
}

export default function CaseVisual({ slug, large = false }: CaseVisualProps) {
  const wrapperClass = large ? "case-visual case-visual-lg" : "case-visual";

  if (slug === "osym-data-pipeline") {
    return (
      <div className={wrapperClass} aria-hidden="true">
        <div className="visual-pipeline">
          <div className="visual-pipeline-head">
            <span>Yearly workbook row</span>
            <span />
            <span>Historical record</span>
          </div>
          <div className="visual-pipeline-row visual-anim visual-step-1">
            <span>Computer Engineering</span>
            <span className="visual-pipeline-arrow">→</span>
            <span className="visual-pipeline-match">Matched</span>
          </div>
          <div className="visual-pipeline-row visual-anim visual-step-2">
            <span>Electrical Engineering</span>
            <span className="visual-pipeline-arrow">→</span>
            <span className="visual-pipeline-match">Matched</span>
          </div>
          <div className="visual-pipeline-row visual-pipeline-row-flag visual-anim visual-step-3">
            <span>Renamed department entry</span>
            <span className="visual-pipeline-arrow">→</span>
            <span className="visual-pipeline-flag">Needs review</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "enterprise-analytics-dashboard") {
    const barHeights = [42, 64, 54, 82, 70, 94, 76];

    return (
      <div className={wrapperClass} aria-hidden="true">
        <div className="visual-dashboard">
          <div className="visual-tabs">
            <span className="visual-tab visual-tab-active">Province</span>
            <span className="visual-tab">Office</span>
            <span className="visual-tab">User</span>
          </div>
          <div className="visual-bars-frame">
            <div className="visual-bars">
              {barHeights.map((height, index) => (
                <div
                  key={index}
                  className={
                    index === 5
                      ? "visual-bar visual-bar-accent visual-bar-anim"
                      : "visual-bar visual-bar-anim"
                  }
                  style={{
                    height: `${height}%`,
                    animationDelay: `${index * 80}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "risk-adaptive-agent-security") {
    return (
      <div className={wrapperClass} aria-hidden="true">
        <div className="visual-security">
          <div className="visual-flow-chain visual-anim visual-step-1">
            <span className="visual-node">Agent</span>
            <span className="visual-pipeline-arrow">→</span>
            <span className="visual-node visual-node-gateway">
              Gateway · Policy + Risk
            </span>
            <span className="visual-pipeline-arrow">→</span>
            <span className="visual-node">Simulated bank</span>
          </div>
          <div className="visual-calls">
            <div className="visual-call-row visual-anim visual-step-2">
              <span>Pay verified invoice</span>
              <span className="visual-pipeline-match">Allowed</span>
            </div>
            <div className="visual-call-row visual-call-row-blocked visual-anim visual-step-3">
              <span>Unusual transfer call</span>
              <span className="visual-badge-blocked">Blocked</span>
            </div>
          </div>
          <div className="visual-stepdown visual-anim visual-step-4">
            <span>Permissions tighten only</span>
            <span>Standard ↓ Restricted ↓ Read-only</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "bilingual-site-sync") {
    return (
      <div className={wrapperClass} aria-hidden="true">
        <div className="visual-sync">
          <div className="visual-sync-row visual-anim visual-step-1">
            <span className="visual-lang-pill">TR</span>
            <span>Yeni dönem rehberi güncellendi</span>
          </div>
          <div className="visual-sync-step visual-anim visual-step-2">
            <span className="visual-pipeline-arrow">↓</span>
            <span>LLM API adapts to English codebase</span>
          </div>
          <div className="visual-sync-row visual-anim visual-step-3">
            <span className="visual-lang-pill">EN</span>
            <span>New term guide updated</span>
          </div>
          <div className="visual-sync-pr visual-anim visual-step-4">
            <span>Pull request, awaiting review</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
