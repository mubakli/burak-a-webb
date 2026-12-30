import Figure from "./Figure";

type Step = {
  who: "person" | "tool";
  site: "tr" | "en";
  text: string;
};

const before: Step[] = [
  { who: "person", site: "tr", text: "Change the Turkish site" },
  { who: "person", site: "tr", text: "Copy the new text" },
  { who: "person", site: "en", text: "Translate it" },
  { who: "person", site: "en", text: "Build it again in the English code" },
];

const after: Step[] = [
  { who: "person", site: "tr", text: "Change the Turkish site" },
  { who: "tool", site: "tr", text: "Pick up the change" },
  { who: "tool", site: "en", text: "Adapt it with an LLM" },
  { who: "tool", site: "en", text: "Open a pull request" },
  { who: "person", site: "en", text: "Review and merge" },
];

const ROW = 64;
const LANES = { tr: 20, en: 76 };

function Lanes({ title, steps }: { title: string; steps: Step[] }) {
  const height = steps.length * ROW;
  const y = (index: number) => index * ROW + ROW / 2;
  const crossing = steps.findIndex(({ site }) => site === "en");

  return (
    <div className="lanes">
      <h3>{title}</h3>
      <div className="lanes-heads" aria-hidden="true">
        <span>TR</span>
        <span>EN</span>
      </div>
      <div className="lanes-body">
        <svg width="96" height={height} viewBox={`0 0 96 ${height}`} aria-hidden="true">
          <path className="lanes-rail" d={`M${LANES.tr} 0V${height}M${LANES.en} 0V${height}`} />
          <path
            className="lanes-route"
            d={`M${LANES.tr} ${y(0)}V${y(crossing - 1)}C${LANES.tr} ${y(crossing) - 20} ${LANES.en} ${y(crossing - 1) + 20} ${LANES.en} ${y(crossing)}V${y(steps.length - 1)}`}
          />
          {steps.map(({ who, site }, index) =>
            who === "person" ? (
              <circle key={index} className="lanes-person" cx={LANES[site]} cy={y(index)} r="11" />
            ) : (
              <rect key={index} className="lanes-tool" x={LANES[site] - 9} y={y(index) - 9} width="18" height="18" />
            ),
          )}
        </svg>
        <ol>
          {steps.map(({ who, text }) => (
            <li key={text} data-who={who}>
              {text}
              <span className="sr-only">{who === "person" ? " (a person)" : " (the tool)"}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function SyncDiagrams() {
  return (
    <Figure
      title="The second round of work is gone"
      caption="Two websites, two codebases. The tool carries the change across, and a person still has the last word."
    >
      <ul className="lanes-key">
        <li data-who="person">Done by a person</li>
        <li data-who="tool">Done by the tool</li>
      </ul>
      <div className="lanes-pair">
        <Lanes title="Before" steps={before} />
        <Lanes title="Now" steps={after} />
      </div>
    </Figure>
  );
}
