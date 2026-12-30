import Figure from "./Figure";

export function OrderDiagram() {
  return (
    <Figure
      title="Decide the exit before the nerves do"
      caption="An order carries two prices of its own. When the market touches one of them, it closes."
    >
      <svg
        className="order"
        viewBox="0 0 860 300"
        role="img"
        aria-label="A price line starts at the buying price, dips without reaching the stop-loss line, then rises to the take-profit line, where the order is sold."
      >
        <path className="order-limit" d="M0 50H700M0 250H700" />
        <path className="order-price" d="M40 170L100 150L150 178L210 214L262 196L318 226L372 168L430 182L488 118L540 132L612 50" />
        <path className="order-after" d="M612 50L650 84L690 70" />
        <circle className="order-buy" cx="40" cy="170" r="11" />
        <rect className="order-sell" x="600" y="38" width="24" height="24" />
        <text x="62" y="140">Buy</text>
        <text x="590" y="26" textAnchor="end">Sold here</text>
        <text x="716" y="57">Take-profit</text>
        <text x="716" y="257">Stop-loss</text>
      </svg>
    </Figure>
  );
}

const ways: { name: string; parts: [size: number, label: string][] }[] = [
  { name: "Equally", parts: [[40, "$40"], [40, "$40"], [40, "$40"]] },
  { name: "By exact amount", parts: [[70, "$70"], [35, "$35"], [15, "$15"]] },
  { name: "By percentage", parts: [[60, "50%"], [36, "30%"], [24, "20%"]] },
  { name: "By shares", parts: [[80, "4"], [20, "1"], [20, "1"]] },
];

export function SplitDiagram() {
  return (
    <Figure
      title="One $120 dinner, four ways to split it"
      caption="Three people at the table. The solid part is what the first one owes."
    >
      <ul className="ways">
        {ways.map(({ name, parts }) => (
          <li key={name}>
            <span>{name}</span>
            <span className="ways-bar">
              {parts.map(([size, label], index) => (
                <b key={index} style={{ flexGrow: size }}>{label}</b>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

const answers = [
  { language: "English", lang: "en", word: "Good" },
  { language: "German", lang: "de", word: "Gut" },
  { language: "Russian", lang: "ru", word: "Хорошо" },
  { language: "Turkish", lang: "tr", word: "İyi" },
];

export function LanguagesDiagram() {
  return (
    <Figure
      title="Four words, one answer"
      caption="Each guest reads and answers in their own language. The staff see one choice, whatever the language."
    >
      <div className="tongues">
        <ul>
          {answers.map(({ language, lang, word }) => (
            <li key={lang}>
              <span>{language}</span>
              <b lang={lang}>{word}</b>
            </li>
          ))}
        </ul>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[12.5, 37.5, 62.5, 87.5].map((y) => <path key={y} d={`M0 ${y}C55 ${y} 45 50 100 50`} />)}
        </svg>
        <p><strong>Good</strong><span>4 guests</span></p>
      </div>
    </Figure>
  );
}

const tenants = ["Organization A", "Organization B", "Organization C"];

export function SchedulingDiagrams() {
  return (
    <>
      <Figure
        title="The second booking cannot be written"
        caption="The rule sits in the database, below every app and every bug."
      >
        <div className="slot" role="img" aria-label="Between 10:00 and 11:00 the first request is booked and the second one is refused. The hour after that is free.">
          <span>10:00</span>
          <b data-state="taken">First request</b>
          <b data-state="refused">Second request</b>
          <span>11:00</span>
          <b data-state="free">Free</b>
        </div>
      </Figure>
      <Figure
        title="One table, but only your own rows"
        caption="Organizations share the same tables. Someone signed in to B can read B, and the rest does not exist for them."
      >
        <div className="records records-tenants" role="img" aria-label="Three organizations with four rows each. Only the rows of Organization B are visible.">
          {tenants.map((name, index) => (
            <div key={name}>
              <span>{name}</span>
              {[0, 1, 2, 3].map((row) => <i key={row} data-state={index === 1 ? undefined : "gone"} />)}
            </div>
          ))}
        </div>
      </Figure>
    </>
  );
}

const scores = [
  { name: "Best F1, on email like its training data", value: 0.99 },
  { name: "Best recall, on a source it had never seen", value: 0.22 },
];

export function PhishingDiagram() {
  return (
    <Figure
      title="Great at the exam, lost outside"
      caption="Of the phishing emails from an unseen source, the best model caught about one in five."
    >
      <dl className="scores">
        {scores.map(({ name, value }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd><span>{value}</span><span><i aria-hidden="true" style={{ width: `${value * 100}%` }} /></span></dd>
          </div>
        ))}
      </dl>
    </Figure>
  );
}
