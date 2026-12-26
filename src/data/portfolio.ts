export const siteConfig = {
  name: "Burak Asarcikli",
  role: "Full-Stack Developer",
  location: "Istanbul, Türkiye",
  url: "https://burak-asarcikli.vercel.app",
  email: "brkasarcikli@outlook.com",
  github: "https://github.com/mubakli",
  linkedin: "https://www.linkedin.com/in/burak-asarcikli",
  availability: "Available 3-4 days a week, full-time from June 2027",
  workModes: "On-site, hybrid or remote",
  cv: {
    english: "/burak-asarcikli-cv-en.pdf",
    turkish: null,
  },
  description:
    "The personal space of Burak Asarcikli, a Full-Stack Developer in Istanbul sharing his work, interests, and life beyond the screen.",
} as const;

export type Experience = {
  company: string;
  role: string;
  period: string;
  context: string;
  contributions: string[];
  technologies: string[];
  featuredWork: { label: string; href: string };
};

export const experiences: Experience[] = [
  {
    company: "Fabrikod",
    role: "Full-Stack Developer Intern",
    period: "June 2026 - Present",
    context:
      "Long-term internship on a document-management platform used by staff at a public institution, in a team that iterates on the institution's feedback.",
    contributions: [
      "Built a reporting dashboard with progress by province and office, period-over-period trends, and activity per user, where staff could previously see only the number of uploaded pages.",
      "Fixed page-count, file-metadata, and soft-delete bugs that made statistics disagree across related tables.",
      "Build user and permission services and the role-aware interfaces that depend on them.",
    ],
    technologies: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "React", "Next.js"],
    featuredWork: {
      label: "Reporting dashboard",
      href: "/work/enterprise-analytics-dashboard",
    },
  },
  {
    company: "Fuyabe Software",
    role: "Full-Stack Developer",
    period: "May 2025 - May 2026",
    context:
      "One of three core developers on Tercih Rehberim, a university-preference platform with 30,000+ monthly active users and peaks of 4,000+ within 30 minutes.",
    contributions: [
      "Delivered end-to-end features: role-based authorization, Google sign-in, email/SMS OTP, preference lists with Excel export, and AI-assisted preference analysis with rate limiting.",
      "Moved all of the company's applications (5+) from PM2 to Docker and streamlined their CI/CD, making releases consistent and services easier to scale. Set up Linux servers on Azure.",
      "Automated ÖSYM (national placement) data ingestion and matching, replacing about two days of manual work per update.",
      "Built a tool that uses an LLM API to carry changes from the Turkish website to its separate English codebase and opens a pull request for review, replacing roughly 5 hours of manual work per week.",
      "Reduced load on reporting APIs by reworking queries and pagination, and helped trace a blank-screen bug to CDN caching.",
      "Reviewed code, mentored interns, and worked directly with a client to resolve production issues.",
    ],
    technologies: [
      "TypeScript",
      "Bun",
      "Hono",
      "PostgreSQL",
      "Next.js",
      "Docker",
      "GitHub Actions",
      "Azure",
    ],
    featuredWork: {
      label: "ÖSYM annual data pipeline",
      href: "/work/osym-data-pipeline",
    },
  },
];

export type CaseStudySection = {
  title: string;
  body: string;
  points?: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  type: string;
  organization: string;
  /** One-line opener that says why the problem is interesting. */
  hook: string;
  summary: string;
  result: string;
  technologies: string[];
  repository?: string;
  sections: CaseStudySection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "osym-data-pipeline",
    title: "ÖSYM Annual Data Pipeline",
    type: "Production work",
    organization: "Fuyabe Software",
    hook: "Every year the same universities come back slightly different.",
    summary:
      "Turning annually published spreadsheet data into reliable, historically connected application records without hiding uncertain matches.",
    result:
      "Replaced about two days of manual work per update, with uncertain matches still going to a person.",
    technologies: ["TypeScript", "Excel processing", "PostgreSQL", "Relational data modeling"],
    sections: [
      {
        title: "Problem",
        body:
          "Once a year, ÖSYM publishes the data that Turkish students build their university choices on, as Excel files. Someone had to reshape those files by hand and load them into the platform, which took about two days of intense work. And the new year could not simply replace the old one, because the platform keeps each program's history.",
      },
      {
        title: "Constraints",
        body:
          "The hard part is not reading Excel. It is identity. Departments get renamed, closed, opened, or published under a new code. Match too eagerly and you quietly attach one program's history to another, and nobody notices until a student does.",
      },
      {
        title: "Approach",
        body:
          "I built a pipeline that reads and normalizes the incoming workbook, compares it with existing records, and associates yearly program data where the relationship is sufficiently clear.",
        points: [
          "Normalize the source into the application's expected structure.",
          "Compare current records with preserved historical data.",
          "Associate yearly program records rather than overwriting history.",
        ],
      },
      {
        title: "Edge cases",
        body:
          "When the pipeline is not sure, it says so. Ambiguous records land in a readable review list and wait for a person, because a question is cheaper than a wrong answer that looks right.",
      },
      {
        title: "Result",
        body:
          "The pipeline replaced a manual process that took about two days per update, while keeping a deliberate manual checkpoint for uncertain data.",
      },
    ],
  },
  {
    slug: "enterprise-analytics-dashboard",
    title: "Reporting Dashboard",
    type: "Production work",
    organization: "Fabrikod",
    hook: "From a single number to the whole picture.",
    summary:
      "Progress by province and office, trends over time, and activity per user, for a platform where staff could previously see only uploaded page counts.",
    result:
      "Merged and used in production, with reporting corrected so stale document records no longer affect the relevant statistics.",
    technologies: ["Next.js", "TypeScript", "ASP.NET Core", "PostgreSQL", "HeroUI"],
    sections: [
      {
        title: "Problem",
        body:
          "Staff at a public institution could see only the number of uploaded pages. They needed progress by province and office, comparisons between periods, and activity per user.",
      },
      {
        title: "My contribution",
        body:
          "I built the feature end to end, from the queries to the charts, inside the product's existing authorization model and layered architecture.",
      },
      {
        title: "Frontend",
        body:
          "I built the dashboard views, handled data-heavy table and layout behavior, and used the existing permission model to control the visibility of relevant actions.",
      },
      {
        title: "Backend and data",
        body:
          "I worked on the APIs and statistical data flows that supplied the different scopes and reporting periods required by the interface.",
      },
      {
        title: "Consistency work",
        body:
          "Some numbers refused to add up. Uploads and their documents lived in separate tables, so deleting an upload could leave its document behind, still being counted. I followed the ghost records across those tables and fixed how deletion and statistics work together.",
      },
      {
        title: "Production result",
        body:
          "The dashboard is in production. Staff who used to see one number can now see progress by province and office, and how each period compares with the last.",
      },
    ],
  },
  {
    slug: "risk-adaptive-agent-security",
    title: "Risk-Adaptive Security for Financial Agents",
    type: "Graduation project",
    organization: "Istanbul Medeniyet University, team of 3",
    hook: "What happens when the AI holding the wallet gets talked into something?",
    summary:
      "A security gateway between an LLM payment agent and a simulated bank that checks every tool call and can only tighten the agent's permissions.",
    result:
      "In progress, expected June 2027. Sandboxed agent runs already complete invoice payments end to end.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "MCP", "LangGraph", "Cedar", "OpenShell", "Docker"],
    sections: [
      {
        title: "Problem",
        body:
          "Give an LLM agent the ability to pay invoices and you have also given it to anyone who can slip a sentence into what the agent reads. A fixed policy sets the outer limits, but it does not notice when a session that started normally begins to drift.",
      },
      {
        title: "Approach",
        body:
          "The agent never touches the bank directly. Every tool call has to get past a gateway that asks two questions: is this allowed, and does this session still look normal?",
        points: [
          "Cedar policies decide whether the call is allowed at all.",
          "A behavioral risk engine watches the session and can tighten permissions, never loosen them.",
          "The bank is simulated, so attacks and failures can be tested safely.",
        ],
      },
      {
        title: "My role",
        body:
          "I am the backend and integration lead in a team of three.",
      },
      {
        title: "Current state",
        body:
          "Sandboxed agent runs complete invoice payments end to end, and results are verified against the bank's own records. The project is still in development and is due in June 2027.",
      },
    ],
  },
  {
    slug: "bilingual-site-sync",
    title: "Turkish to English Site Sync",
    type: "Production work",
    organization: "Fuyabe Software",
    hook: "Two websites, two codebases, one change to make.",
    summary:
      "A tool that carries changes from a Turkish website to its separate English codebase with an LLM API, then opens a pull request for review.",
    result:
      "Replaced roughly 5 hours of manual copying and translation per week.",
    technologies: ["LLM API", "GitHub pull requests", "Automation"],
    sections: [
      {
        title: "Problem",
        body:
          "The company's Turkish and English websites lived in separate codebases, so every change was made twice: once for real, and once more as copy, translate, paste. It was slow, dull, and easy to forget.",
      },
      {
        title: "Approach",
        body:
          "I built a tool that does the second round itself. It picks up changes from the Turkish site, uses an LLM API to adapt them to the English project, and opens a pull request with the result.",
      },
      {
        title: "Keeping a person in the loop",
        body:
          "The tool proposes changes and does not publish them. Each update arrives as a normal pull request, so someone reviews it before it is merged.",
      },
      {
        title: "Result",
        body:
          "It replaced roughly 5 hours of manual copying and translation per week. That figure is my estimate from doing the work by hand, not a measured benchmark.",
      },
    ],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["C#", "TypeScript", "JavaScript", "SQL", "Python"] },
  {
    title: "Backend & data",
    items: [
      "ASP.NET Core",
      "EF Core",
      "Node.js",
      "Bun",
      "Hono",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Drizzle",
      "Prisma",
      "Sequelize",
    ],
  },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "React Native", "Expo"] },
  {
    title: "Delivery",
    items: ["Docker", "GitHub Actions", "CI/CD", "Linux", "Nginx", "Azure (virtual machines)", "Git"],
  },
  {
    title: "AI & data processing",
    items: ["LLM API integration", "pandas", "scikit-learn", "PyTorch (coursework)"],
  },
  { title: "Basic knowledge", items: ["Kotlin", "Go", "Java"], secondary: true },
] as const;

export type OtherProject = {
  title: string;
  status?: string;
  context: string;
  hook: string;
  description: string;
  points: readonly string[];
  technologies: readonly string[];
  href?: string;
};

export const otherProjects: readonly OtherProject[] = [
  {
    title: "Multi-Tenant Scheduling Platform",
    status: "In development",
    context: "Own product, with a partner",
    hook: "Two people want the same slot. Only one can have it.",
    description:
      "A scheduling product designed so that the database itself rules out double bookings and keeps every organization's data apart. I lead the technical planning, from feature scope to system architecture.",
    points: [
      "Designed a 33-table PostgreSQL schema with row-level security and constraints that prevent double bookings.",
      "Set up a modular Spring Boot server and a native iOS client sharing one OpenAPI contract, with integration tests in CI.",
    ],
    technologies: ["Kotlin", "Spring Boot", "PostgreSQL", "SwiftUI"],
  },
  {
    title: "Phishing Email Detection",
    context: "Deep learning course project, team of 3",
    hook: "Does the model learn phishing, or just the dataset?",
    description:
      "We trained three generations of models, TF-IDF, BiLSTM, and DistilBERT, then tested them on a phishing source they had never seen. The scores that looked excellent did not survive the trip. I owned the data preparation.",
    points: [
      "Built a deduplicated, leakage-checked dataset of 42,800 emails from six public sources.",
      "Best F1 was 0.99, but recall fell to 0.22 on a phishing source the models had not seen.",
    ],
    technologies: ["Python", "PyTorch", "scikit-learn"],
    href: "https://github.com/mubakli/phishing-email-detection",
  },
];

type ArchiveProject = {
  title: string;
  description: string;
  technologies: readonly string[];
  href?: string;
  status?: string;
};

export const archiveProjects: readonly ArchiveProject[] = [
  {
    title: "Virtual Trade",
    description: "A simulated cryptocurrency trading platform with portfolio and market tracking.",
    technologies: ["Next.js", "PostgreSQL", "Docker"],
    href: "https://vtrade.bupropious.xyz/",
    status: "Live",
  },
  {
    title: "Hotel Survey",
    description: "A multilingual guest feedback system with an administrative analytics interface.",
    technologies: ["Next.js", "MongoDB", "Nginx", "i18n"],
    status: "Active",
  },
  {
    title: "MedeniyeTekno",
    description: "The public website for Istanbul Medeniyet University's technology club.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "https://medeniyetekno.vercel.app/",
    status: "Live",
  },
  {
    title: "Splitable",
    description: "A shared-expense application for groups, custom splits, and debt tracking.",
    technologies: ["React", "Node.js", "PostgreSQL"],
  },
] as const;

export const education = {
  school: "Istanbul Medeniyet University",
  degree: "B.Sc. in Computer Engineering",
  period: "2023 - 2027 (Expected)",
  gpa: "3.39 / 4.00",
} as const;

export const professionalSummary =
  "Final-year Computer Engineering student with over a year of experience building production web applications in C#/ASP.NET Core and TypeScript, including a platform with 30,000+ monthly active users. Works across the stack, from data modeling and architecture to APIs and user interfaces.";
