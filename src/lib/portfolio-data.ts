export type TechIconKey =
  | "nextjs"
  | "typescript"
  | "javascript"
  | "react"
  | "nodejs"
  | "python"
  | "supabase"
  | "cloudflare"
  | "redis"
  | "openai"
  | "tigergraph"
  | "streamlit"
  | "vite"
  | "express"
  | "mongodb"
  | "postgresql"
  | "tailwindcss"
  | "n8n"
  | "git";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectArchitecturePoint {
  title: string;
  detail: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: "AI Engineer" | "AI / Graph Systems" | "Software Engineer";
  role: string;
  tagline: string;
  overview: string;
  whatItDoes: string;
  status: "Live Beta" | "Prototype" | "Shipped";
  year: string;
  repoName: string;
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  screenshots?: ProjectScreenshot[];
  metrics: ProjectMetric[];
  architecture: ProjectArchitecturePoint[];
  highlights: string[];
  stack: string[];
  techIcons: TechIconKey[];
}

export interface ExperienceItem {
  company: string;
  companyUrl?: string;
  logo?: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface OpenSourceContribution {
  repo: string;
  prNumber: number;
  title: string;
  summary: string;
  status: "Merged";
  date: string;
  url: string;
}

export const PROFILE = {
  name: "Vansh Harit",
  handle: "Vansh-Harit",
  role: "AI Engineer · Software Engineer",
  location: "Haryana, India",
  availability: "Open to AI & Software Engineering Internships",
  siteUrl: "https://vansh.vanshharit.workers.dev",
  headline:
    "AI Engineer and full-stack Software Engineer building LLM workflows, graph analytics, and reliable backend systems.",
  bio: "Third-year Computer Science student (B.Tech, 2028) and Product Support & Testing Associate at OnePlay. I build agentic and AI-assisted applications, TypeScript/Next.js backends, and automated pipelines — debugging unfamiliar infrastructure end-to-end until it ships.",
  email: "vanshharit@gmail.com",
  avatarPath: "/images/vansh.jpg",
  education: {
    school: "B.M. Institute of Engineering & Technology",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2024 – 2028",
    cgpa: "8.3 / 10",
    location: "Haryana, India",
  },
  links: {
    github: "https://github.com/Vansh-Harit",
    linkedin: "https://www.linkedin.com/in/vansh-harit-5590512b2",
    x: "https://x.com/VansHx349",
    email: "mailto:vanshharit@gmail.com",
    resume: "/Vansh-Harit-Resume.pdf",
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "inbox-unite",
    name: "Inbox Unite",
    category: "AI Engineer",
    role: "Full-Stack & AI Engineering",
    tagline:
      "Context-grounded AI reply assistant and Gmail client with encrypted OAuth token lifecycle and thread-aware drafting.",
    overview:
      "A full-stack Gmail client and AI response engine that drafts replies grounded in a business profile and brand voice, with strict ownership checks and encrypted token storage.",
    whatItDoes:
      "Inbox Unite connects to Gmail via OAuth 2.0, syncs conversation threads into Supabase, and generates context-aware reply drafts tailored to your saved business profile and brand tone.",
    status: "Live Beta",
    year: "2026",
    repoName: "Inbox-Unite",
    githubUrl: "https://github.com/Vansh-Harit/Inbox-Unite",
    liveUrl: "https://inbox-unite.vercel.app",
    image: "/images/projects/inbox-unite.png",
    screenshots: [
      {
        src: "/images/projects/inbox-unite/01-dashboard.jpg",
        alt: "Inbox Unite Gmail-connected dashboard with synced messages",
        caption: "Gmail-connected dashboard & batched inbox sync",
      },
      {
        src: "/images/projects/inbox-unite/02-landing.jpg",
        alt: "Inbox Unite overview and unified workflow",
        caption: "Unified inbox workflow & product overview",
      },
      {
        src: "/images/projects/inbox-unite/03-brand-voice.jpg",
        alt: "Inbox Unite Brand Voice and custom AI instructions settings",
        caption: "Brand Voice, tone presets & custom AI instructions",
      },
    ],
    metrics: [
      { value: "AES-256-GCM", label: "Authenticated encryption for stored OAuth tokens" },
      { value: "OAuth 2.0", label: "Signed state verification & refresh rotation" },
      { value: "Batch Sync", label: "Idempotent upserts & thread grouping" },
      { value: "Audit Log", label: "Ownership checks, rate limits & retries" },
    ],
    architecture: [
      {
        title: "Context-grounded reply generation",
        detail:
          "Prompts are assembled from the user's business profile, brand voice settings, and active email thread, routed through OpenRouter with request rate limits, bounded retries, and audit event logging.",
      },
      {
        title: "Encrypted Gmail OAuth lifecycle",
        detail:
          "OAuth 2.0 callbacks validate a signed state parameter before persisting access and refresh tokens encrypted with AES-256-GCM in Supabase, handling token refresh transparently.",
      },
      {
        title: "Idempotent inbox synchronization",
        detail:
          "Batched Gmail API fetches normalize messages into conversation threads using duplicate-safe upserts so re-syncing never creates duplicate thread entries.",
      },
    ],
    highlights: [
      "Built context-grounded LLM reply generation via OpenRouter, enforced by message-ownership verification, request rate limits, bounded retries, and audit logging.",
      "Implemented Gmail OAuth 2.0 with HMAC-signed state verification, AES-256-GCM encrypted token persistence in Supabase, and automated refresh-token rotation.",
      "Engineered batched inbox synchronization with idempotent upserts and thread-level message grouping.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "OpenRouter / LLMs",
      "Supabase",
      "Gmail API",
      "AES-256-GCM",
    ],
    techIcons: ["nextjs", "typescript", "openai", "supabase"],
  },
  {
    id: "contestic",
    name: "Contestic",
    category: "Software Engineer",
    role: "Full-Stack & Infrastructure",
    tagline:
      "Timed creative contest marketplace with Razorpay webhook reconciliation, PostgreSQL RLS, and private Cloudflare R2 uploads.",
    overview:
      "A multi-role contest platform supporting timed entry and submission phases, payment reconciliation, private media storage, and reliable transactional email delivery.",
    whatItDoes:
      "Creators launch time-boxed creative contests with paid entry or prize pools, contestants submit private media directly to Cloudflare R2, and payouts/refunds reconcile through Razorpay webhooks.",
    status: "Live Beta",
    year: "2026",
    repoName: "Contestic",
    githubUrl: "https://github.com/Vansh-Harit/Contestic",
    liveUrl: "https://contestic.in",
    image: "/images/projects/contestic.png",
    screenshots: [
      {
        src: "/images/projects/contestic/01-marketplace.jpg",
        alt: "Contestic marketplace home with category filters",
        caption: "Creative contest marketplace & category discovery",
      },
      {
        src: "/images/projects/contestic/02-host-contest.png",
        alt: "Contestic 4-step contest creation flow",
        caption: "4-step contest creation wizard with scope & prize setup",
      },
      {
        src: "/images/projects/contestic/03-contestant-dashboard.jpg",
        alt: "Contestic contestant dashboard tracking entries and prize payouts",
        caption: "Contestant dashboard tracking entries, wins & prize transfers",
      },
    ],
    metrics: [
      { value: "5 min", label: "Presigned Cloudflare R2 upload URL TTL" },
      { value: "20 MB", label: "Validated direct-to-R2 submission cap" },
      { value: "HMAC-SHA256", label: "Razorpay webhook signature verification" },
      { value: "PostgreSQL RLS", label: "Role- and stage-scoped row isolation" },
    ],
    architecture: [
      {
        title: "Razorpay checkout & webhook reconciliation",
        detail:
          "Payment state is reconciled server-side via Razorpay webhooks verified with HMAC-SHA256 signatures and deterministic refund idempotency keys to prevent duplicate payouts or refunds.",
      },
      {
        title: "Role- and stage-scoped PostgreSQL RLS",
        detail:
          "Row-Level Security policies enforce strict visibility and write boundaries across creators, contestants, and admin payout reviews depending on the current contest phase.",
      },
      {
        title: "Private Cloudflare R2 uploads & Redis rate limits",
        detail:
          "Submissions upload directly to private Cloudflare R2 buckets using 5-minute presigned URLs with a 20 MB validation limit, protected by Upstash Redis sliding-window rate limiting.",
      },
      {
        title: "Durable PostgreSQL email outbox",
        detail:
          "Transactional emails are queued in a PostgreSQL outbox with unique event keys, bounded row claiming, and exponential retry backoff, delivered via Resend and monitored with Sentry.",
      },
    ],
    highlights: [
      "Integrated Razorpay Checkout and webhook reconciliation with HMAC-SHA256 signature verification and deterministic refund idempotency keys.",
      "Enforced role- and stage-scoped PostgreSQL Row-Level Security (RLS) policies isolating creators, contestants, and admin payout workflows.",
      "Implemented direct-to-Cloudflare R2 private uploads via 5-minute presigned URLs, 20 MB payload validation, and Upstash Redis sliding-window rate limiting.",
      "Built a durable PostgreSQL transactional email outbox with unique event keys, bounded row claiming, exponential retry backoff, Resend delivery, and Sentry monitoring.",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Supabase",
      "PostgreSQL RLS",
      "Razorpay",
      "Cloudflare R2",
      "Upstash Redis",
    ],
    techIcons: ["nextjs", "typescript", "supabase", "cloudflare", "redis"],
  },
  {
    id: "upi-fraud-detection",
    name: "UPI Fraud Detection",
    category: "AI / Graph Systems",
    role: "Graph Analytics & Modeling",
    tagline:
      "Graph-based UPI fraud detection and weighted risk-scoring engine powered by TigerGraph GSQL.",
    overview:
      "A graph analytics prototype that surfaces multi-hop fraud rings, mule accounts, and velocity anomalies across synthetic UPI transaction graphs.",
    whatItDoes:
      "Models users, devices, and UPI transactions as a connected graph in TigerGraph, runs multi-hop GSQL traversals to flag suspicious patterns, and scores account risk in an interactive dashboard.",
    status: "Prototype",
    year: "Mar 2026",
    repoName: "UPI-Fraud-Detection",
    githubUrl: "https://github.com/Vansh-Harit/UPI-Fraud-Detection",
    image: "/images/projects/upi-fraud-detection.jpg",
    metrics: [
      { value: "4", label: "Multi-hop GSQL fraud traversal queries" },
      { value: "1,050", label: "Synthetic user nodes in benchmark graph" },
      { value: "500", label: "Device nodes linked for cluster detection" },
      { value: "7,048", label: "Transaction edges with injected fraud rings" },
    ],
    architecture: [
      {
        title: "Multi-hop GSQL traversal queries",
        detail:
          "Authored 4 TigerGraph GSQL queries targeting circular fund transfers, shared-device clusters across accounts, geographic velocity anomalies, and mule-account topologies.",
      },
      {
        title: "Weighted risk-scoring pipeline",
        detail:
          "Combines graph signal outputs in Python using configurable weights to produce interpretable per-account risk scores rather than opaque black-box flags.",
      },
      {
        title: "Interactive graph dashboard & reproducible dataset",
        detail:
          "Built a Streamlit, Plotly, and PyVis visualization interface over a reproducible synthetic dataset of 1,050 users, 500 devices, and 7,048 transaction records.",
      },
    ],
    highlights: [
      "Authored 4 multi-hop GSQL traversal queries to detect circular fund transfers, shared-device clusters, geographic velocity spikes, and mule-account topologies.",
      "Implemented a configurable weighted risk-scoring pipeline in Python paired with an interactive Streamlit, Plotly, and PyVis network visualization dashboard.",
      "Generated a reproducible synthetic benchmark dataset of 1,050 users, 500 devices, and 7,048 transactions with injected fraud patterns.",
    ],
    stack: ["Python", "TigerGraph", "GSQL", "Streamlit", "Plotly", "PyVis"],
    techIcons: ["python", "tigergraph", "streamlit"],
  },
];

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    repo: "Gathin23/cleanyourtv",
    prNumber: 1412,
    title: "docs: record early Acer AR55AR2851UDFL observations",
    summary:
      "Documented early ADB debloat compatibility observations and package-level behavior for the Acer AR55AR2851UDFL Android TV.",
    status: "Merged",
    date: "Oct 2026",
    url: "https://github.com/Gathin23/cleanyourtv/pull/1412",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "OnePlay",
    companyUrl: "https://oneplay.in",
    logo: "/images/oneplay.ico",
    role: "Product Support & Testing Associate",
    period: "2025 – Present",
    location: "Remote",
    bullets: [
      "Resolve ~70 technical support escalations per month by inspecting HAR/network traces, session logs, and client device diagnostics to isolate streaming and connectivity failures.",
      "Execute manual and regression QA suites across desktop and web release candidates, validating edge-case behavior and verifying engineering patches.",
      "Author reproducible bug reports and internal diagnostic runbooks to shorten triage cycles for engineering teams.",
    ],
  },
  {
    company: "OnePlay",
    companyUrl: "https://oneplay.in",
    logo: "/images/oneplay.ico",
    role: "Assistant Support Executive",
    period: "May 2024 – Dec 2024",
    location: "Remote",
    bullets: [
      "Managed daily support queues, priority triage, and SLA-bound escalation workflows across live user incidents.",
      "Synthesized recurring client-side failure patterns into structured product and engineering feedback.",
    ],
  },
];

export const TECH_STACK = [
  {
    category: "AI & Data",
    items: ["Python", "LLM Workflows", "Multi-Agent Systems", "TigerGraph", "GSQL", "n8n"],
  },
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Web & Infra",
    items: [
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Cloudflare R2",
      "Upstash Redis",
      "Tailwind CSS",
    ],
  },
];
