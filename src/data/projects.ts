export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: "SaaS" | "AI" | "Infrastructure" | "Open Source";
  featured: boolean;
  stack: string[];
  links: { github?: string; live?: string };
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  challenges: string[];
  results: string[];
  role: string;
};

export const projects: Project[] = [
  {
    slug: "career-agents",
    name: "Career Agents",
    tagline: "Open-source multi-agent system automating the job search pipeline",
    category: "Open Source",
    featured: true,
    stack: ["Multi-Agent Systems", "OpenAI API", "Node.js", "TypeScript", "REST APIs"],
    links: { github: "https://github.com/karthikrshet/Career-Agents" },
    overview:
      "Career Agents coordinates a set of specialized AI agents to take a candidate from raw profile data to a fully prepared job search — resume tailoring, interview simulation, LinkedIn optimization, and application tracking — with each agent owning one stage of the pipeline.",
    problem:
      "Job seekers juggle disconnected tools for resume writing, interview prep, LinkedIn optimization, and tracking applications, redoing the same context-gathering work for every tool.",
    solution:
      "A pipeline of cooperating agents — Resume Agent, Interview Agent, LinkedIn Agent, and Job Tracker — that share a single candidate context object, each specializing in one transformation and handing structured output to the next agent in the chain.",
    architecture: [
      "User submits profile + target role",
      "Career Agent (orchestrator) decomposes the request and dispatches to specialist agents",
      "Resume Agent tailors resume bullets and keywords to the target job description",
      "Interview Agent generates likely questions and model answers based on the role and resume",
      "LinkedIn Agent proposes headline/summary optimizations for discoverability",
      "Job Tracker persists application state and follow-up reminders",
    ],
    challenges: [
      "Keeping agent handoffs deterministic — passing structured JSON contracts between agents instead of free-form text to avoid context drift.",
      "Controlling latency and cost across multiple chained LLM calls by batching and caching intermediate agent outputs.",
      "Designing prompts that stay consistent across very different candidate backgrounds without hand-tuning per user.",
    ],
    results: [
      "Open-sourced on GitHub for the developer community to extend with new agent types.",
      "Demonstrates a reusable orchestrator + specialist-agent pattern applicable beyond job search.",
    ],
    role: "Sole designer and engineer — architecture, agent orchestration, and prompt design.",
  },
  {
    slug: "codemyfyp-academy",
    name: "CodeMyFYP Academy",
    tagline: "Multi-tenant EdTech SaaS platform listed on the AICTE National Internship Portal",
    category: "SaaS",
    featured: true,
    stack: ["Next.js", "React.js", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Redis", "JWT", "PhonePe", "GitHub Actions"],
    links: { live: "https://academy.codemyfyp.com" },
    overview:
      "A full-scale multi-tenant EdTech SaaS platform serving students, educators, recruiters, and administrators across universities affiliated with VTU, Bangalore University, and Mysore University.",
    problem:
      "Universities and students lack a unified platform for course delivery, internship placement, certification, and recruiter engagement — forcing institutions to stitch together spreadsheets, email, and disconnected tools.",
    solution:
      "A single platform with five distinct role-based experiences (Students, Mentors, Recruiters, Faculty, Administrators), LMS modules for courses/assessments/certifications, and an end-to-end internship and placement pipeline with integrated payments.",
    architecture: [
      "Next.js frontend (App Router) with role-filtered navigation and ISR caching for course content",
      "Node.js/Express backend exposing REST APIs for course management, admissions, and internship tracking",
      "PostgreSQL as system of record; MongoDB for flexible content/document storage",
      "Redis for caching hot queries and session data",
      "RBAC enforced at the API layer for five distinct roles with strict data isolation",
      "PhonePe payment gateway integrated with idempotent APIs and webhook-based confirmation for subscriptions and course purchases",
    ],
    challenges: [
      "Designing a schema and API layer that supports five different role types with different permissions without duplicating logic per role.",
      "Building idempotent payment handling with webhook retry logic and reconciliation to avoid double-charging or missed confirmations.",
      "Keeping the platform fast for content-heavy course pages while data changes frequently — solved with ISR and targeted cache invalidation.",
    ],
    results: [
      "Officially listed on the AICTE National Internship Portal, validating platform credibility for engineering students.",
      "Automated student onboarding, application processing, notifications, and certificate generation — eliminating manual operations.",
      "Reduced API response times through Redis caching, indexed PostgreSQL queries, and lazy-loaded assets.",
    ],
    role: "Founder & Lead Platform Engineer — end-to-end architecture, backend, and payments integration.",
  },
  {
    slug: "payment-gateway-simulation",
    name: "Payment Gateway Simulation System",
    tagline: "Distributed, fault-tolerant payment infrastructure simulation",
    category: "Infrastructure",
    featured: true,
    stack: ["Node.js", "TypeScript", "PostgreSQL", "REST APIs", "Webhooks", "Event-Driven Architecture", "Docker"],
    links: { github: "https://github.com/karthikrshet/payment-gateway" },
    overview:
      "A distributed payment infrastructure simulating the full authorization → capture → void → refund lifecycle, built to explore idempotency, fault tolerance, and transactional consistency under concurrency.",
    problem:
      "Payment systems must guarantee correctness under network retries, duplicate requests, and concurrent operations — mistakes here mean double charges or lost transactions.",
    solution:
      "Idempotent APIs for every state transition in the payment lifecycle, a webhook delivery engine with exponential backoff and dead-letter queues, and PostgreSQL row-level locking to guarantee ACID consistency under high concurrency.",
    architecture: [
      "Client/API layer exposing authorize, capture, void, and refund endpoints, each idempotent via request keys",
      "Webhook delivery engine with exponential backoff, dead-letter queues, and event replay for downstream consumers",
      "PostgreSQL with row-level locking guaranteeing consistency during concurrent state transitions",
      "Dockerized services for local development and reproducible testing",
    ],
    challenges: [
      "Preventing duplicate processing when clients retry requests after timeouts — solved with idempotency keys stored per transaction.",
      "Guaranteeing at-least-once webhook delivery to downstream consumers without introducing duplicate side effects — solved with dead-letter queues and consumer-side deduplication.",
      "Avoiding deadlocks while using row-level locking under high-concurrency payment operations.",
    ],
    results: [
      "Demonstrated correct behavior for authorize/capture/void/refund lifecycles under simulated retry and concurrency scenarios.",
      "Reusable webhook delivery pattern (backoff + DLQ + replay) applicable to any event-driven integration.",
    ],
    role: "Sole engineer — system design, implementation, and testing.",
  },
  {
    slug: "nexora",
    name: "NEXORA",
    tagline: "AI-powered multi-role SaaS platform with OpenAI content generation",
    category: "AI",
    featured: true,
    stack: ["React.js", "Node.js", "MongoDB", "TypeScript", "OpenAI API", "GitHub Actions", "Jest", "Docker"],
    links: { github: "https://github.com/karthikrshet/Nexora-A-Multi-Utility-Web-Portal-with-Real-Time-Usage-Tracking-and-AI-Integration" },
    overview:
      "A scalable multi-role SaaS platform combining JWT-based authentication, RBAC, OpenAI-powered content generation, and real-time analytics dashboards for administrators.",
    problem:
      "Teams need AI content generation embedded directly into their existing workflows and dashboards rather than as a disconnected external tool, with usage visibility for admins.",
    solution:
      "A SaaS shell with authenticated multi-role sessions, an AI prompt orchestration layer wrapping the OpenAI API, and analytics dashboards surfacing usage patterns in real time.",
    architecture: [
      "React frontend with role-based views",
      "Node.js backend for user lifecycle management and AI prompt orchestration",
      "MongoDB for flexible content and usage-event storage",
      "GitHub Actions CI/CD pipeline automating linting, testing, Docker builds, and deployment",
    ],
    challenges: [
      "Structuring error handling around third-party AI API calls (rate limits, timeouts) without degrading the user experience.",
      "Achieving high test coverage for AI-integrated flows by mocking the service layer rather than hitting live APIs in CI.",
    ],
    results: [
      "Achieved 80%+ unit test coverage with Jest using mocked service layers.",
      "Fully automated CI/CD from lint to Docker build to deployment via GitHub Actions.",
    ],
    role: "Sole engineer — full stack implementation and CI/CD setup.",
  },
  {
    slug: "ai-interview-prep",
    name: "AI Interview Preparation Platform",
    tagline: "Full-stack AI platform for coding challenges, resume analysis, and mock interviews",
    category: "AI",
    featured: false,
    stack: ["Next.js", "Express.js", "MongoDB", "OpenAI API", "REST APIs", "JWT Authentication"],
    links: {},
    overview:
      "A full-stack AI-powered interview preparation platform combining coding challenges, resume analysis, mock interview simulations, and automated AI-generated feedback.",
    problem:
      "Students and job seekers need realistic, personalized interview practice with actionable feedback, not generic question banks.",
    solution:
      "An OpenAI-backed feedback loop layered on top of coding challenges and mock interview simulations, with role-based authentication supporting concurrent Student and Administrator sessions.",
    architecture: [
      "Responsive Next.js frontend with role-filtered navigation for students and administrators",
      "Express.js REST API layer with JWT-based role authentication",
      "MongoDB storing challenge attempts, resumes, and analytics",
      "OpenAI API integration for resume analysis and interview feedback generation",
    ],
    challenges: [
      "Designing prompts that produce consistent, structured feedback across widely varying resume formats and coding levels.",
      "Supporting concurrent multi-role sessions with clean separation between student and admin analytics.",
    ],
    results: [
      "Delivered a fully responsive experience optimized for both desktop and mobile job seekers.",
      "Automated feedback generation reduced manual review overhead for mock interviews.",
    ],
    role: "Sole engineer — architecture, backend APIs, and AI integration.",
  },
  {
    slug: "careerbyte-ai",
    name: "CareerByte AI",
    tagline: "Open-source AI career copilot for job discovery, ATS optimization, and interview prep",
    category: "AI",
    featured: true,
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Gemini AI"],
    links: { github: "https://github.com/karthikrshet/CareerByte-AI" },
    overview:
      "An open-source AI career copilot that unifies job discovery, ATS resume optimization, application tracking, and interview preparation into a single workflow, built on Next.js and Prisma with Gemini AI for content generation.",
    problem:
      "Job seekers spread the same search across multiple disconnected tools — job boards, resume checkers, tracking spreadsheets — losing context between each step.",
    solution:
      "A single Next.js application backed by Prisma/PostgreSQL that persists a candidate's job search state, with Gemini AI layered in for ATS scoring, resume suggestions, and interview question generation.",
    architecture: [
      "Next.js App Router frontend and API routes",
      "Prisma ORM over PostgreSQL for applications, resumes, and tracking state",
      "Gemini AI integration for ATS optimization scoring and interview preparation content",
      "Job discovery module aggregating and normalizing listings for tracking",
    ],
    challenges: [
      "Designing a schema that captures the full job-search lifecycle (discovery → application → interview) without over-fitting to one job board's format.",
      "Keeping AI-generated ATS feedback consistent and explainable rather than a black-box score.",
    ],
    results: ["Open-sourced for the developer community to extend with new job sources and AI providers."],
    role: "Sole designer and engineer.",
  },
  {
    slug: "adintel-ai",
    name: "AdIntel AI",
    tagline: "AI-powered campaign intelligence platform for media buyers",
    category: "AI",
    featured: true,
    stack: ["TypeScript", "Next.js", "AI Analytics", "Multi-Platform APIs"],
    links: { github: "https://github.com/karthikrshet/adintel.ai" },
    overview:
      "A campaign intelligence platform that consolidates ad performance data from Meta, Google, TikTok, and Taboola into one view, using AI to surface root causes of performance shifts and generate executive-ready briefs.",
    problem:
      "Media buyers manage campaigns across multiple ad platforms with no unified view, making it slow to spot underperformance and explain 'why' to stakeholders.",
    solution:
      "A single dashboard that pulls data across ad platforms, applies AI-driven root-cause analysis to performance changes, and auto-generates executive briefs and budget-optimization suggestions.",
    architecture: [
      "Ingestion layer normalizing data from Meta, Google, TikTok, and Taboola APIs into one schema",
      "Analysis layer detecting performance anomalies and attributing likely causes",
      "AI briefing layer summarizing findings into executive-ready reports",
      "Dashboard surfacing budget reallocation recommendations for winning campaigns",
    ],
    challenges: [
      "Reconciling inconsistent metric definitions across four different ad platform APIs into one comparable schema.",
      "Generating root-cause explanations that are genuinely useful rather than generic AI-written summaries.",
    ],
    results: ["Consolidates four ad platforms' data into a single AI-analyzed view for faster campaign decisions."],
    role: "Sole designer and engineer.",
  },
  {
    slug: "auditforge-ai",
    name: "AuditForge AI",
    tagline: "AI-powered website auditing platform for SEO, performance, accessibility, and security",
    category: "AI",
    featured: false,
    stack: ["TypeScript", "Gemini AI", "Lighthouse", "Web Auditing"],
    links: { github: "https://github.com/karthikrshet/auditforge-ai" },
    overview:
      "A platform that audits any website across SEO, performance, accessibility, security, and — notably — AI visibility, then uses Gemini AI to explain findings and prioritize fixes.",
    problem:
      "Website audits are usually spread across multiple disconnected tools (Lighthouse, security scanners, SEO checkers) with no single prioritized action list, and none of them assess how visible a site is to AI crawlers.",
    solution:
      "One platform running SEO, performance, accessibility, and security checks together, with an AI layer that explains each finding in plain language and ranks fixes by impact — plus an AI-visibility check reflecting the same GTM engineering instinct behind Karthik's own llms.txt work.",
    architecture: [
      "Auditing engine running SEO, performance, accessibility, and security checks per URL",
      "AI-visibility module checking crawlability for AI answer engines",
      "Gemini AI layer translating raw audit output into prioritized, plain-language recommendations",
    ],
    challenges: [
      "Combining several categories of website audits into one coherent, non-overwhelming report.",
      "Defining a meaningful 'AI visibility' check before industry-standard tooling for it existed.",
    ],
    results: ["Open-sourced tool for auditing sites across five dimensions including emerging AI-crawler visibility."],
    role: "Sole designer and engineer.",
  },
  {
    slug: "student-result-management-system",
    name: "Student Result Management System",
    tagline: "Web-based academic result management platform for schools and colleges",
    category: "SaaS",
    featured: false,
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    links: { github: "https://github.com/karthikrshet/student-result-management-system" },
    overview:
      "A complete web-based platform for schools and colleges to manage, store, and display student academic performance, with a responsive frontend and a secure PHP/MySQL backend.",
    problem:
      "Smaller educational institutions often manage student results through spreadsheets or paper records, making retrieval, reporting, and error correction slow and error-prone.",
    solution:
      "A structured web application with role-based access for administrators and a clean student-facing results view, backed by a normalized MySQL schema.",
    architecture: [
      "PHP backend handling authentication and result CRUD operations",
      "MySQL schema modeling students, courses, and results",
      "Responsive HTML/CSS/JavaScript frontend for both admin and student views",
    ],
    challenges: [
      "Designing a secure backend for an early-career project — this was a formative project for later authentication and RBAC work on CodeMyFYP Academy.",
    ],
    results: ["A functional, self-contained result management system usable by real institutions."],
    role: "Sole engineer.",
  },
];
