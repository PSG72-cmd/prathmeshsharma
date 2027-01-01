export interface DemoImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ProjectDemo =
  | { type: "live"; url: string; embeddable: boolean }
  | { type: "gallery"; images: DemoImage[]; note: string };

export interface Project {
  slug: string;
  name: string;
  category: string;
  role: string;
  problem: string;
  flow: string[];
  decision: string;
  result: string;
  next: string;
  tagline: string;
  description: string[];
  stats: { label: string; value: string }[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoLabel?: string;
  demo: ProjectDemo[];
}

export interface SkillCategory {
  label: string;
  items: string[];
}

export interface Certification {
  provider: string;
  title: string;
}

export interface SocialLink {
  label: string;
  url: string;
  type: "email" | "github" | "linkedin" | "resume";
}

export const headline = "Problem solver with a software background, moving into robotics";

export interface RobotBuild {
  name: string;
  platform: string;
  status: "Built" | "In progress";
  summary: string;
}

export const robotBuilds: RobotBuild[] = [
  {
    name: "Path-following robot",
    platform: "Arduino",
    status: "Built",
    summary: "A small mobile robot that follows a path on its own.",
  },
  {
    name: "Obstacle-avoiding robot",
    platform: "Arduino",
    status: "Built",
    summary: "A small mobile robot that detects obstacles and steers around them.",
  },
];

export interface SolvedProblem {
  slug: string;
  problem: string;
  approach: string;
  result: string;
}

export const solvedProblems: SolvedProblem[] = [
  {
    slug: "ccms",
    problem: "Two people try to book the same court at the same moment.",
    approach: "I moved the final decision out of the interface and into a database constraint.",
    result: "50 simultaneous requests for one slot, exactly 1 booking.",
  },
  {
    slug: "attendance-planner",
    problem: "An attendance percentage doesn't tell you how many classes you can miss.",
    approach: "I turned the rule into a calculator for safe skips and recovery classes.",
    result: "Used by 50+ students.",
  },
  {
    slug: "financial-sentiment",
    problem: "Words like “debt” change meaning with context, and generic sentiment features miss it.",
    approach: "I built a 900+ term financial lexicon and compared five classifiers.",
    result: "Best model: 0.64 macro-F1 on 6,051 texts.",
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────

const attendancePlanner: Project = {
    slug: "attendance-planner",
    name: "Smart Attendance Planner",
    category: "Product engineering",
    role: "Solo developer",
    problem: "A percentage alone doesn’t tell a student whether they can miss the next class or how many classes they need to catch up.",
    flow: ["Subject totals", "Target percentage", "Skip or recovery calculation", "Local storage"],
    decision: "I kept attendance data on the device. Students can start without an account, but their records won’t automatically follow them to a new phone.",
    result: "More than 50 students have used the planner. PostHog lets me track usage separately from the attendance records.",
    next: "Add an export and restore option so students can move their records between devices without creating an account.",
    tagline:
      "An attendance calculator that started as a class assignment and reached 50+ students.",
    description: [
      "Subject-wise bunk planning and low-attendance recovery using greedy-algorithm logic.",
      "Dual-mode engine — Bunk Planner (safe skips) and Recovery Tracker (classes needed to recover attendance) — with live recalculation on every input.",
      "Deployed as a PWA on Vercel: installable on mobile, localStorage persistence, zero login friction.",
      "Private PostHog dashboard tracks DAU/MAU and college-wise usage.",
    ],
    stats: [
      { label: "USERS", value: "50+" },
      { label: "TYPE", value: "PWA" },
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "PostHog", "Vercel"],
    liveUrl: "https://attendance-bunk-planner.vercel.app",
    repoUrl: "https://github.com/PSG72-cmd/Attendance-Bunk-planner",
    demo: [
      {
        type: "live",
        url: "https://attendance-bunk-planner.vercel.app",
        embeddable: true,
      },
    ],
};

const ccms: Project = {
    slug: "ccms",
    name: "Champions Club Management System",
    category: "Featured · Backend engineering",
    role: "Backend lead · Team hackathon",
    problem: "Two club members can see the same free court at the same time. How do you guarantee that only one walks away with a booking?",
    flow: ["React booking grid", "FastAPI request", "PostgreSQL constraint", "Booking or conflict"],
    decision: "Checking availability in the UI wasn’t enough. I put the final decision in PostgreSQL so two requests arriving together couldn’t both reserve the same slot.",
    result: "In the concurrency test, 50 requests competed for one court slot. One booking succeeded. The other 49 were rejected.",
    next: "Measure wait times and failed transactions across many courts under sustained load, beyond the single-slot test.",
    tagline:
      "I led backend development for a 24-hour team build covering court bookings, sales and payments. Fifty requests for one slot produced one booking.",
    description: [
      "Full-stack club management platform built at Odoo x LDCE Ahmedabad Hackathon '26 (October 2026, 24-hour team project). My role: backend lead, plus frontend contributions.",
      "Built the FastAPI + PostgreSQL backend: 92 REST endpoints across 33 tables covering court booking, gear shop and stock, bar POS with kitchen flow, payments ledger, leads, invoices and HR.",
      "Implemented 5-role RBAC (Owner, Manager, Front Desk, Bar Staff, Member) with argon2 hashing, JWT sessions, login lockout, rate limiting and audit logging.",
      "Prevented double-bookings and overselling with database constraints. A concurrency test confirmed exactly 1 booking from 50 simultaneous requests on one court slot.",
      "Wrote 215 automated tests with pytest covering RBAC, IDOR protection, pricing tiers, refunds and payroll.",
      "Contributed to the React + TypeScript frontend: role-guarded routes and live API integration for the dashboard, payments and bar modules.",
      "Containerized with Docker Compose and nginx. Runs offline on one laptop and is reachable from phones over the LAN.",
    ],
    stats: [
      { label: "ENDPOINTS", value: "92" },
      { label: "TESTS", value: "215" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Pydantic",
      "pytest",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Query",
      "Docker",
      "nginx",
    ],
    repoUrl: "https://github.com/dhruvsharaf18/SCMS",
    repoLabel: "View source",
    demo: [
      {
        type: "gallery",
        images: [
          {
            src: "/projects/ccms/ccms-owner-dashboard.png",
            alt: "Owner dashboard with 30-day revenue trend and KPIs",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/ccms/ccms-court-bookings.png",
            alt: "Front desk court booking grid by sport and time slot",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/ccms/ccms-bar-pos.png",
            alt: "Bar and kitchen POS with tables and menu",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/ccms/ccms-payments-ledger.png",
            alt: "Payments ledger with source and method filters and refunds",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/ccms/ccms-member-booking.png",
            alt: "Member portal court booking with daily limit",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/ccms/ccms-public-availability.png",
            alt: "Public court availability schedule",
            width: 1440,
            height: 900,
          },
        ],
        note: "Screenshots from a local run with seeded demo data.",
      },
    ],
};

const financialSentiment: Project = {
    slug: "financial-sentiment",
    name: "Financial Sentiment Analysis",
    category: "Applied machine learning",
    role: "ML & web development",
    problem: "Words like “debt” can mean very different things in “debt rose” and “debt fell.” Generic sentiment features miss financial context.",
    flow: ["FiQA + PhraseBank", "Deduplication", "TF-IDF + lexicon", "Sentiment classifier"],
    decision: "I compared five models using macro-F1 so that performance on smaller classes mattered as much as performance on the largest one.",
    result: "Logistic regression scored highest at 0.64 macro-F1. This measures text classification, not the ability to predict a stock price.",
    next: "Compare TF-IDF alone with the combined features on the same held-out split to isolate the contribution of the lexicon.",
    tagline:
      "I compared five classifiers on 6,051 financial texts. Logistic regression beat the neural network.",
    description: [
      "End-to-end ML pipeline classifying financial text sentiment (positive/negative/neutral) on a combined FiQA + Financial PhraseBank corpus (6,051 entries post-deduplication).",
      "Custom 900+ term financial sentiment lexicon built to resolve domain-specific ambiguity (e.g. \"debt,\" \"liability\") that generic NLP misreads, concatenated with TF-IDF features.",
      "Benchmarked 5 algorithms (Logistic Regression, Random Forest, Naive Bayes, KNN, Neural Network) with SMOTE and class-weighting for imbalance — Logistic Regression performed best at 0.64 macro-F1.",
      "Expanded into a full-stack deployed app with candlestick charting and a live stock explorer.",
    ],
    stats: [
      { label: "MACRO-F1", value: "0.64" },
      { label: "CORPUS", value: "6,051" },
    ],
    stack: [
      "Python",
      "scikit-learn",
      "Next.js",
      "TF-IDF",
      "SMOTE",
      "Vercel",
    ],
    liveUrl: "https://market-sentiment-kappa.vercel.app",
    repoUrl: "https://github.com/PSG72-cmd/market-sentiment",
    demo: [
      {
        type: "live",
        url: "https://market-sentiment-kappa.vercel.app",
        embeddable: true,
      },
    ],
};

const cognitionEnv: Project = {
    slug: "cognition-env",
    name: "Cognition Env",
    category: "Reinforcement learning",
    role: "Environment & agent design",
    problem: "How can an agent learn to prioritise and route IT support requests without a fixed list of routing rules?",
    flow: ["Simulated ticket", "Agent decision", "Routing feedback", "Next episode"],
    decision: "I designed the environment and reward loop around routing outcomes. A correct choice earns a reward and an incorrect one incurs a penalty.",
    result: "The resulting simulation connects ticket classification, priority and routing in one training loop. It is a hackathon prototype, not a deployed help desk.",
    next: "Evaluate routing accuracy by ticket type and compare the learned policy with a simple baseline.",
    tagline:
      "A simulated help desk where an agent is rewarded for routing support tickets correctly and penalised for mistakes.",
    description: [
      "AI-driven training environment automating IT support ticket handling end-to-end, no hardcoded logic.",
      "An agent classifies incoming tickets, assigns priority and routes them to a team. Correct routing earns a reward and incorrect routing a penalty.",
    ],
    stats: [
      { label: "EVENT", value: "HACKATHON" },
      { label: "METHOD", value: "RL" },
    ],
    stack: ["Python", "Reinforcement Learning"],
    repoUrl: "https://github.com/PSG72-cmd/Cognition-Env",
    demo: [],
};

const bondKeeper: Project = {
    slug: "ai-agent-capstone",
    name: "BondKeeper",
    category: "AI agents",
    role: "Solo developer · Google workshop",
    problem: "A social concierge needs to use information from earlier conversations without asking the same questions every time.",
    flow: ["Streamlit input", "SQLite memory", "Gemini reasoning", "Suggested action"],
    decision: "I separated persistent context in SQLite from the reasoning step in Gemini. That gave me a simple way to inspect what the agent could remember across sessions.",
    result: "I built and documented a working Python agent for the Google Intensive AI Workshop and submitted it through Kaggle.",
    next: "Give users a preview of the context used for each answer and a way to correct outdated memories.",
    tagline:
      "A Gemini concierge that uses saved context to make suggestions across conversations.",
    description: [
      "Built and submitted a complete AI social concierge agent for Google's official Intensive AI Workshop.",
      "Applied multi-step reasoning, context-aware memory, and structured prompt engineering using Gemini models.",
      "Designed and documented the full agent architecture independently with Streamlit UI and SQLite memory store.",
    ],
    stats: [
      { label: "PLATFORM", value: "KAGGLE" },
      { label: "MODEL", value: "GEMINI" },
    ],
    stack: ["Python", "Google Gemini API", "Streamlit", "SQLite"],
    repoUrl: "https://github.com/PSG72-cmd/bondkeeper",
    demo: [],
};

export const projects: Project[] = [
  cognitionEnv,
  financialSentiment,
  ccms,
  attendancePlanner,
  bondKeeper,
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const skills: SkillCategory[] = [
  {
    label: "ROBOTICS & EMBEDDED",
    items: [
      "Arduino",
      "ROS 2 (beginner)",
      "C++ (coursework) · C",
      "Linux (Ubuntu)",
    ],
  },
  {
    label: "AI/ML",
    items: [
      "Python · scikit-learn",
      "TF-IDF · text classification",
      "Reinforcement learning",
      "Gemini API · prompt design",
    ],
  },
  {
    label: "FULL-STACK",
    items: [
      "React · Next.js · Tailwind CSS",
      "TypeScript · JavaScript",
      "FastAPI · SQLAlchemy · pytest",
      "PostgreSQL · MySQL · SQLite",
    ],
  },
  {
    label: "CLOUD & INFRA",
    items: [
      "AWS (EC2, S3, IAM, VPC)",
      "Google Cloud Platform",
      "Docker Compose · nginx",
    ],
  },
];

// ─── Certifications ─────────────────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    provider: "Google Cloud",
    title: "MLOps in Generative AI",
  },
  {
    provider: "Microsoft Learn",
    title: "Discover Data Analysis",
  },
  {
    provider: "AWS",
    title: "Cloud Essentials",
  },
];

// ─── Languages ───────────────────────────────────────────────────────────────

export const languages: string[] = [
  "English",
  "Hindi",
  "Gujarati",
  "Japanese (beginner)",
  "French (beginner)",
];

// ─── Social Links ────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    url: "mailto:prathmeshsharma72@gmail.com",
    type: "email",
  },
  {
    label: "GitHub",
    url: "https://github.com/PSG72-cmd",
    type: "github",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/prathmesh-sharma-95ab39253",
    type: "linkedin",
  },
  {
    label: "Resume",
    url: "/resume.pdf",
    type: "resume",
  },
];

// ─── Timeline ────────────────────────────────────────────────────────────────

export interface TimelineEntry {
  date: string;
  title: string;
  description: string;
}

export const timeline: TimelineEntry[] = [
  {
    date: "2024",
    title: "Smart Attendance Planner",
    description:
      "Turned a DSA assignment into a live PWA — first shipped product, 50+ users within college.",
  },
  {
    date: "2024",
    title: "Cognition Env — OpenEnv Hackathon",
    description:
      "Built an RL-driven IT ticket routing agent at Scaler School of Technology hackathon.",
  },
  {
    date: "2025",
    title: "AI Agent Capstone — Google AI Workshop",
    description:
      "Designed and submitted a full AI agent architecture for Google's Intensive AI Workshop via Kaggle.",
  },
  {
    date: "2025",
    title: "Financial Sentiment Analysis",
    description:
      "Built an ML pipeline with a custom lexicon, benchmarked five algorithms and deployed a web app.",
  },
  {
    date: "2026",
    title: "Odoo x LDCE Hackathon '26, Participant",
    description:
      "Backend lead on CCMS, a sports club management platform with 92 API endpoints and 215 tests, built in 24 hours.",
  },
];

// ─── Navigation ──────────────────────────────────────────────────────────────

export const navItems = [
  { label: "HOME", href: "/" },
  { label: "PROJECTS", href: "/projects" },
  { label: "PLAYGROUND", href: "/playground" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
] as const;
