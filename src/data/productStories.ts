/**
 * Narrative copy for the product showcase, keyed by product id.
 * Every claim here was checked against the project's source or report.
 */
export type ProductStory = {
  hook: string;
  story: string;
  highlights: readonly string[];
  role?: string;
};

export const productStories: Record<string, ProductStory> = {
  vtrade: {
    hook: "Lose $10,000 in crypto without losing a cent.",
    story:
      "Every new account opens with $10,000 of virtual money and a market full of coins to spend it on. Buy the dip, set a stop-loss, watch the portfolio swing, and find out whether your instincts are any good before real money is involved.",
    highlights: [
      "Stop-loss and take-profit orders, with a full transaction history",
      "Market prices from CoinGecko",
      "A Next.js web app and a React Native app on the same backend",
    ],
  },
  splitable: {
    hook: "Who owes whom, without the awkward group chat.",
    story:
      "The trip is over, five people paid for five different things, and nobody remembers who covered dinner. Splitable keeps the tally, works out each share, and lets people settle up in one go or a bit at a time.",
    highlights: [
      "Split equally, by exact amount, by percentage, or by shares",
      "Partial payments that the other side confirms",
      "Shared subscriptions, groups, and a balance dashboard",
    ],
    role: "Two-person course project. I built the account flows and the debt and payment system, and shared the web UI and database work.",
  },
  "hotel-survey": {
    hook: "Four languages in, one language out.",
    story:
      "Guests at a hotel answer in English, German, Russian, or Turkish, from their own phone. Behind the form, their choices are stored in one common language, so the staff read a single clean list instead of four.",
    highlights: [
      "Live on a real hotel's website",
      "Excel export behind a protected staff page",
      "Mobile-first form in four languages",
    ],
  },
  medeniyetekno: {
    hook: "A front door for the university's tech club.",
    story:
      "Student clubs live on posters and group chats, and both disappear in a week. This site gives MedeniyeTekno a permanent home: what the club does, what happened at the last event, and how to join the next one.",
    highlights: [
      "Event pages for talks and workshops",
      "Applications collected through the site",
      "Responsive layouts for phone and desktop",
    ],
  },
};
