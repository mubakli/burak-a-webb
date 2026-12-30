import Figure from "./Figure";

const lastYear = ["Computer Eng.", "Law", "Nursing", "Tourism", "Philology"];
const thisYear = ["Law", "Computer Eng.", "Nursing", "Tourism Mgmt.", "Data Science"];

/** Row in last year's list, row in this year's list, and whether the match is certain. */
const links: [from: number, to: number, sure: boolean][] = [
  [0, 1, true],
  [1, 0, true],
  [2, 2, true],
  [3, 3, false],
];

/** Years in which each program was published. */
const histories: { name: string; note: string; years: boolean[] }[] = [
  { name: "Law", note: "carries on", years: [true, true, true, true] },
  { name: "Tourism", note: "renamed, same line", years: [true, true, true, true] },
  { name: "Philology", note: "closed, history kept", years: [true, true, true, false] },
  { name: "Data Science", note: "newly opened", years: [false, false, false, true] },
];

const middle = (row: number) => row * 20 + 10;

export default function PipelineDiagrams() {
  return (
    <>
      <Figure
        title="Match what is certain, ask about the rest"
        caption="The new spreadsheet is compared with last year's records. A clear match is linked. A doubtful one goes to a person."
      >
        <div className="match" role="img" aria-label="Three programs match last year's records for certain. A renamed program, a missing one and a new one go to a person for review.">
          <div className="match-heads">
            <span>Last year</span>
            <span>This year&apos;s Excel</span>
          </div>
          <div className="match-body">
            <ul>
              {lastYear.map((name, row) => (
                <li key={name} data-sure={row < 3}>{name}</li>
              ))}
            </ul>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              {links.map(([from, to, sure]) => (
                <path
                  key={from}
                  data-sure={sure}
                  d={`M0 ${middle(from)}C45 ${middle(from)} 55 ${middle(to)} 100 ${middle(to)}`}
                />
              ))}
            </svg>
            <ul>
              {thisYear.map((name, row) => (
                <li key={name} data-sure={row < 3}>{name}</li>
              ))}
            </ul>
          </div>
          <ul className="match-key">
            <li data-sure="true">Linked by the pipeline</li>
            <li data-sure="false">Renamed, gone or new: a person checks</li>
          </ul>
        </div>
      </Figure>

      <Figure
        title="A new year is added, never written over"
        caption="Each program keeps one line through the years, even when its name changes or it closes."
      >
        <ul className="years">
          {histories.map(({ name, note, years }) => (
            <li key={name}>
              <span className="years-name">
                <strong>{name}</strong>
                <span>{note}</span>
              </span>
              <span className="years-line" aria-hidden="true">
                {years.map((present, index) => (
                  <span key={index} data-present={present} data-joined={present && years[index - 1] === true} />
                ))}
              </span>
            </li>
          ))}
          <li className="years-axis" aria-hidden="true">
            <span />
            <span className="years-line">
              <span>Earlier</span>
              <span />
              <span />
              <span>This year</span>
            </span>
          </li>
        </ul>
      </Figure>
    </>
  );
}
