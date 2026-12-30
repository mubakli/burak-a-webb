"use client";

import { useState } from "react";
import Figure from "./Figure";

type Verdict = "pass" | "ask" | "stop";

const levels = ["Normal", "Unusual", "Risky", "Locked"] as const;

/** What each call meets at the gateway, from the calmest session to a locked one. */
const calls: { name: string; verdicts: readonly [Verdict, Verdict, Verdict, Verdict] }[] = [
  { name: "Look up an invoice", verdicts: ["pass", "pass", "pass", "stop"] },
  { name: "Pay a small invoice", verdicts: ["pass", "pass", "ask", "stop"] },
  { name: "Pay a large invoice", verdicts: ["ask", "stop", "stop", "stop"] },
  { name: "Add a new payee", verdicts: ["ask", "ask", "ask", "stop"] },
];

const words: Record<Verdict, string> = {
  pass: "Goes through",
  ask: "A person decides",
  stop: "Stopped",
};

export default function RiskDiagrams() {
  const [level, setLevel] = useState(0);
  const locked = level === levels.length - 1;

  return (
    <>
      <Figure
        title="The agent never reaches the bank by itself"
        caption="Every call has to cross the gateway, which asks two questions in this order."
      >
        <ol className="zones">
          <li className="zone zone-sandbox">
            <span className="zone-name">Sandbox</span>
            <strong>AI agent</strong>
            <span>asks to pay an invoice</span>
          </li>
          <li className="zone zone-gateway">
            <span className="zone-name">Security gateway</span>
            <span className="zone-check">Does this session still look normal?</span>
            <span className="zone-check">Is this call allowed right now?</span>
          </li>
          <li className="zone">
            <span className="zone-name">Simulated bank</span>
            <strong>Payment</strong>
            <span>checked against the bank&apos;s own records</span>
          </li>
        </ol>
      </Figure>

      <Figure
        title="Odd behavior closes the gate, one step at a time"
        caption="Try it: make the agent behave oddly. Within a session the gate only ever gets narrower."
      >
        <div className="gate">
          <div className="gate-controls">
            <ol className="gate-levels" aria-label="Session state">
              {levels.map((name, index) => (
                <li key={name} data-reached={index <= level} aria-current={index === level ? "step" : undefined}>
                  {name}
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="button-primary"
              onClick={() => setLevel(locked ? 0 : level + 1)}
            >
              {locked ? "Start a new session" : "Do something odd"}
            </button>
          </div>
          <div className="gate-ends" aria-hidden="true">
            <span>Agent</span>
            <span>Gateway</span>
            <span>Bank</span>
          </div>
          <ul className="gate-calls">
            {calls.map(({ name, verdicts }) => {
              const verdict = verdicts[level];
              return (
                <li key={name} data-verdict={verdict}>
                  <span className="gate-name">{name}</span>
                  <span className="gate-track" aria-hidden="true">
                    <span className="gate-in" />
                    <span className="gate-wall" />
                    <span className="gate-out" />
                  </span>
                  <span className="gate-verdict">{words[verdict]}</span>
                </li>
              );
            })}
          </ul>
          <p className="sr-only" aria-live="polite">
            {`Session is ${levels[level].toLowerCase()}. ${calls
              .map(({ name, verdicts }) => `${name}: ${words[verdicts[level]].toLowerCase()}.`)
              .join(" ")}`}
          </p>
        </div>
      </Figure>
    </>
  );
}
