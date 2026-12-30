/**
 * The projects without a computer in the home page photo.
 * Every claim here was checked against the project's source or report.
 */
export type Shot = {
  src: string;
  /** Written in the window's title bar. */
  title: string;
  alt: string;
};

export type MoreProject = {
  slug: string;
  title: string;
  organization: string;
  hook: string;
  /** Where it stands, in one line. */
  result: string;
  summary: string;
  story: readonly string[];
  highlights: readonly string[];
  myPart?: string;
  technologies: readonly string[];
  links: readonly { label: string; href: string }[];
  shots: readonly Shot[];
  phones?: readonly Shot[];
};

export const moreProjects: readonly MoreProject[] = [
  {
    slug: "virtual-trade",
    title: "Virtual Trade",
    organization: "Own project",
    hook: "Lose $10,000 in crypto without losing a cent.",
    result: "A web app and a phone app on the same backend.",
    summary:
      "A crypto trading simulator: $10,000 of virtual money, market prices, and stop-loss and take-profit orders, on the web and on a phone.",
    story: [
      "Every new account opens with $10,000 of virtual money and a market full of coins to spend it on. Buy the dip, set a stop-loss, watch the portfolio swing, and find out whether your instincts are any good before real money is involved.",
      "The phone app is built with React Native and talks to the same backend as the web app.",
    ],
    highlights: [
      "Stop-loss and take-profit orders",
      "A full transaction history",
      "Market prices from CoinGecko",
    ],
    technologies: ["Next.js", "React Native", "Node.js", "PostgreSQL", "Drizzle ORM", "Docker", "Nginx", "Tailwind CSS"],
    links: [{ label: "Phone app source", href: "https://github.com/mubakli/v-trade-RN" }],
    shots: [
      { src: "/shots/virtual-trade-1.webp", title: "Market", alt: "Cash balance, portfolio value and a list of coins with trade buttons" },
      { src: "/shots/virtual-trade-2.webp", title: "New order", alt: "Order window for Bitcoin with stop-loss and take-profit switches" },
      { src: "/shots/virtual-trade-3.webp", title: "Portfolio", alt: "Three coins with buying price, current price, and profit or loss" },
      { src: "/shots/virtual-trade-4.webp", title: "History", alt: "Table of past transactions" },
    ],
    phones: [
      { src: "/shots/virtual-trade-phone-home.webp", title: "Home", alt: "Phone app home screen with the portfolio total and coins held" },
      { src: "/shots/virtual-trade-phone-market.webp", title: "Market", alt: "Phone app market list" },
      { src: "/shots/virtual-trade-phone-trade.webp", title: "Trade", alt: "Phone app buying screen" },
    ],
  },
  {
    slug: "hotel-survey",
    title: "Hotel Guest Survey",
    organization: "De’Manor Hotel",
    hook: "Four languages in, one language out.",
    result: "Live on the hotel’s own website.",
    summary:
      "A guest survey in English, German, Russian and Turkish that gives hotel staff a single list to read.",
    story: [
      "Guests answer in English, German, Russian, or Turkish, from their own phone. Behind the form, their choices are stored in one common language, so the staff read a single clean list instead of four.",
      "Staff sign in to a protected page and take the answers out as an Excel file.",
    ],
    highlights: [
      "Built for the phone first, in four languages",
      "Excel export behind a protected staff page",
    ],
    technologies: ["Next.js", "TypeScript", "MongoDB", "i18n", "Nginx", "Tailwind CSS"],
    links: [{ label: "Open the live survey", href: "https://demanorhotel.com/en/opinions" }],
    shots: [
      { src: "/shots/hotel-survey-1.webp", title: "Welcome", alt: "Survey opening page with the hotel’s name over a beach photo" },
      { src: "/shots/hotel-survey-2.webp", title: "In English", alt: "Survey questions in English with good, average and poor as answers" },
      { src: "/shots/hotel-survey-3.webp", title: "In Russian", alt: "The same survey questions in Russian" },
      { src: "/shots/hotel-survey-4.webp", title: "Last question", alt: "End of the survey with a comment box and a send button" },
    ],
  },
  {
    slug: "medeniyetekno",
    title: "MedeniyeTekno",
    organization: "University technology club",
    hook: "A front door for the university’s tech club.",
    result: "Live, with a page for every event and applications through the site.",
    summary:
      "The website of Istanbul Medeniyet University’s technology club: what it does, its events, and how to join them.",
    story: [
      "Student clubs live on posters and group chats, and both disappear in a week. This site gives MedeniyeTekno a permanent home: what the club does, what happened at the last event, and how to join the next one.",
      "I also helped organize the club’s industry events, so I was building for something I took part in.",
    ],
    highlights: [
      "Event pages for talks and workshops",
      "Applications collected through the site",
      "Layouts for phone and desktop",
    ],
    technologies: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "Vercel"],
    links: [{ label: "Open the live site", href: "https://medeniyetekno.vercel.app/" }],
    shots: [
      { src: "/shots/medeniyetekno-1.webp", title: "Front page", alt: "Club front page with its logo and a short introduction in Turkish" },
      { src: "/shots/medeniyetekno-2.webp", title: "Latest events", alt: "A past fintech talk with a speaker holding a microphone" },
      { src: "/shots/medeniyetekno-3.webp", title: "Event page", alt: "Event details with time, place, poster and an apply button" },
    ],
  },
  {
    slug: "scheduling-platform",
    title: "Multi-Tenant Scheduling Platform",
    organization: "Own product, with a partner",
    hook: "Two people want the same slot. Only one can have it.",
    result: "In development. I lead the technical planning, from feature scope to system architecture.",
    summary:
      "A scheduling product whose database itself rules out double bookings and keeps every organization’s data apart.",
    story: [
      "Checking for a free slot in the application is not enough: two requests can look at the same moment and both see it empty. So the rule lives in the database, where the second booking simply cannot be written.",
      "The same goes for privacy between customers. Row-level security means a query that forgets to ask whose data it is still cannot read another organization’s rows.",
    ],
    highlights: [
      "A 33-table PostgreSQL schema with row-level security",
      "A modular Spring Boot server and a native iOS client",
      "Integration tests in CI",
    ],
    myPart: "I lead the technical planning. I designed the database schema and set up the server and the iOS client around one shared API contract.",
    technologies: ["Kotlin", "Spring Boot", "PostgreSQL", "SwiftUI", "OpenAPI"],
    links: [],
    shots: [],
  },
  {
    slug: "splitable",
    title: "Splitable",
    organization: "Course project, team of 2",
    hook: "Who owes whom, without the awkward group chat.",
    result: "Bills split four ways, paid back in one go or a bit at a time.",
    summary:
      "A shared expense manager for friends and groups, with four ways to split a bill and payments the other side confirms.",
    story: [
      "The trip is over, five people paid for five different things, and nobody remembers who covered dinner. Splitable keeps the tally, works out each share, and lets people settle up in one go or a bit at a time.",
      "A payment only counts once the person receiving it confirms it, so the balance is something both sides agree on.",
    ],
    highlights: [
      "Partial payments that the other side confirms",
      "Shared subscriptions and groups",
      "A dashboard of who owes what",
    ],
    myPart: "I built the account flows and the debt and payment system, and shared the web interface and database work.",
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Docker", "JWT", "Tailwind CSS"],
    links: [],
    shots: [
      { src: "/shots/splitable-1.webp", title: "Dashboard", alt: "Totals owed and due, recent expenses and outstanding balances" },
      { src: "/shots/splitable-2.webp", title: "Debts", alt: "Two debts with a pay button each" },
      { src: "/shots/splitable-3.webp", title: "Groups", alt: "Two shared groups and a button for a new one" },
      { src: "/shots/splitable-4.webp", title: "Front page", alt: "Splitable landing page with the words split expenses, stay balanced" },
    ],
  },
  {
    slug: "phishing-email-detection",
    title: "Phishing Email Detection",
    organization: "Deep learning course, team of 3",
    hook: "Does the model learn phishing, or just the dataset?",
    result: "Excellent on familiar email. Then we tried a source it had never seen.",
    summary:
      "Three generations of models trained on 42,800 emails, then tested on a phishing source they had never seen.",
    story: [
      "We trained three generations of models, TF-IDF, BiLSTM, and DistilBERT, then tested them on a phishing source they had never seen. The scores that looked excellent did not survive the trip.",
      "That gap is the result. A model can learn the habits of a dataset instead of the thing itself, and a test set from the same place will not tell you.",
    ],
    highlights: [
      "42,800 emails from six public sources",
      "Checked for duplicates and leakage",
      "TF-IDF, BiLSTM and DistilBERT compared",
    ],
    myPart: "I owned the data preparation: collecting the six sources, removing duplicates, and checking that nothing leaked between training and test.",
    technologies: ["Python", "PyTorch", "scikit-learn"],
    links: [{ label: "Repository", href: "https://github.com/mubakli/phishing-email-detection" }],
    shots: [],
  },
];
