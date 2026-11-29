export interface DemoImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ProjectDemo =
  | { type: "none" }
  | { type: "live"; url: string; embeddable: boolean }
  | { type: "gallery"; images: DemoImage[]; note: string }
  | { type: "interactive"; component: "concurrency" };

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string[];
  stats: { label: string; value: string }[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoLabel?: string;
  demo: ProjectDemo[];
  size: "large" | "small";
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

// ─── Projects ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "attendance-planner",
    name: "Smart Attendance Planner",
    tagline:
      "Scaled a DSA class project into a live product with 50+ real users.",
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
    size: "large",
  },
  {
    slug: "ccms",
    name: "Champions Club Management System (CCMS)",
    tagline:
      "Court booking, bar POS, shop and payments for a sports club. 92 API endpoints, 215 tests, built in 24 hours.",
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
      { type: "interactive", component: "concurrency" },
    ],
    size: "small",
  },
  {
    slug: "financial-sentiment",
    name: "Financial Sentiment Analysis & Market Prediction",
    tagline:
      "End-to-end ML pipeline classifying financial text sentiment on a 6,051-entry corpus.",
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
    size: "large",
  },
  {
    slug: "cognition-env",
    name: "Cognition Env",
    tagline:
      "AI-driven training environment for IT support — Scaler School of Technology, OpenEnv Hackathon.",
    description: [
      "AI-driven training environment automating IT support ticket handling end-to-end, no hardcoded logic.",
      "An agent classifies incoming tickets, assigns priority, and routes them to the correct team, improving through reinforcement learning (reward on correct routing, penalty on incorrect) — simulating a real-world IT workflow.",
    ],
    stats: [
      { label: "EVENT", value: "HACKATHON" },
      { label: "METHOD", value: "RL" },
    ],
    stack: ["Python", "Reinforcement Learning"],
    repoUrl: "https://github.com/PSG72-cmd/Cognition-Env",
    // TODO: replace with { type: "live", url, embeddable } once a demo link exists,
    // or { type: "gallery", images, note } once screenshots are in public/projects/cognition-env/.
    demo: [{ type: "none" }],
    size: "small",
  },
  {
    slug: "ai-agent-capstone",
    name: "BondKeeper — AI Agent Capstone",
    tagline:
      "Complete AI concierge agent for Google's Intensive AI Workshop, via Kaggle & Streamlit.",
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
    // TODO: replace with { type: "live", url, embeddable } once a demo link exists,
    // or { type: "gallery", images, note } once screenshots are in public/projects/ai-agent-capstone/.
    demo: [{ type: "none" }],
    size: "small",
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const skills: SkillCategory[] = [
  {
    label: "AI/ML",
    items: [
      "Python",
      "Google Gemini API",
      "Applied Reinforcement Learning",
      "Prompt Engineering",
    ],
  },
  {
    label: "FULL-STACK",
    items: [
      "React",
      "JavaScript",
      "HTML/CSS",
      "Backend Development",
      "MySQL",
    ],
  },
  {
    label: "CLOUD & INFRA",
    items: [
      "AWS (EC2, S3, IAM, VPC)",
      "Google Cloud Platform",
      "Linux (Ubuntu Server)",
    ],
  },
];

export const currentlyExploring = ["ROS2", "Robotics", "C"];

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
  "Japanese",
  "French",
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
      "End-to-end ML pipeline with custom lexicon, benchmarked 5 algorithms, deployed full-stack app.",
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
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
] as const;
