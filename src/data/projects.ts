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
    slug: "rag-chat-engine",
    name: "RAG Chat Engine",
    tagline: "Production-grade Retrieval-Augmented Generation API with vector search and Gemini",
    category: "AI",
    featured: true,
    stack: ["TypeScript", "Node.js", "Gemini AI", "Vector Embeddings", "Cosine Similarity", "Next.js", "PostgreSQL"],
    links: { github: "https://github.com/karthikrshet/rag-chat-engine" },
    overview:
      "A full Retrieval-Augmented Generation pipeline that embeds a custom knowledge corpus into vector space, retrieves semantically relevant chunks on each query, and feeds them as context to Gemini AI — grounding every response in real source documents rather than hallucinated knowledge.",
    problem:
      "General-purpose LLMs confidently hallucinate when asked domain-specific questions. RAG systems ground responses in verified source documents, but building a production-quality pipeline requires non-trivial work on chunking, embedding, retrieval, and context assembly.",
    solution:
      "A corpus builder that chunks source documents by section, a Gemini-powered embedding pipeline that converts chunks to vectors, a cosine-similarity retrieval layer, and a chat API that assembles retrieved chunks into a grounded context window before calling Gemini for generation.",
    architecture: [
      "Corpus builder parses MDX/text documents into semantically meaningful chunks",
      "Embedding pipeline calls Gemini text-embedding-004 to convert each chunk to a 768-dim vector",
      "Embeddings persisted as JSON for zero-infrastructure local deployment",
      "Query-time: embed the user question, compute cosine similarity against all chunks, retrieve top-K",
      "Chat API assembles retrieved chunks as context and calls Gemini for grounded generation",
      "Next.js API route exposes the full pipeline as a streaming chat endpoint",
    ],
    challenges: [
      "Chunking strategy significantly affects retrieval quality — too small loses context, too large dilutes relevance.",
      "Cosine similarity at scale requires efficient vector operations without a dedicated vector database.",
      "Balancing context window size (more chunks = more context = higher cost and latency) against response quality.",
    ],
    results: [
      "Powers the AI chat widget on this portfolio — every answer is grounded in actual portfolio content.",
      "Zero external vector database dependency — embeddings stored as JSON, retrieval in TypeScript.",
      "Demonstrates a complete RAG pipeline in under 200 lines of core logic.",
    ],
    role: "Sole architect and engineer — corpus design, embedding pipeline, retrieval, and chat API.",
  },
  {
    slug: "dsa-visualizer",
    name: "DSA Algorithm Visualizer",
    tagline: "Interactive step-by-step visualizations of sorting, graph, and tree algorithms",
    category: "Open Source",
    featured: false,
    stack: ["React.js", "TypeScript", "Canvas API", "Framer Motion", "Tailwind CSS"],
    links: { github: "https://github.com/karthikrshet/dsa-visualizer" },
    overview:
      "An interactive web application that animates 20+ data structure and algorithm implementations step-by-step — sorting algorithms, graph traversals, tree operations, and dynamic programming — with speed controls and live pseudocode highlighting.",
    problem:
      "Most DSA learners struggle to build intuition for algorithms because static explanations and pseudocode don't convey the temporal sequence of operations. Visual step-by-step animation dramatically improves comprehension.",
    solution:
      "A React application where each algorithm runs as a generator function yielding visualization frames. The UI renders each frame with controlled animation speed, highlights the active pseudocode line, and labels data structure state at each step.",
    architecture: [
      "Algorithm implementations as JavaScript generator functions yielding state snapshots",
      "React state machine consuming generator frames at configurable playback speed",
      "Canvas-based rendering for graph and tree visualizations",
      "Framer Motion for array/bar animations in sorting algorithms",
      "Pseudocode panel with line highlighting synchronized to algorithm state",
    ],
    challenges: [
      "Representing arbitrary algorithm state as a serializable snapshot for frame-by-frame playback.",
      "Laying out graph nodes automatically for visually clean BFS/DFS animations without overlapping edges.",
    ],
    results: [
      "20+ algorithms visualized including QuickSort, MergeSort, Dijkstra, BFS, DFS, AVL rotations, and DP table fills.",
      "Open-sourced as a learning resource for DSA students.",
    ],
    role: "Sole engineer.",
  },
  {
    slug: "url-shortener-analytics",
    name: "URL Shortener with Analytics",
    tagline: "Distributed URL shortener with real-time click analytics and geographic tracking",
    category: "Infrastructure",
    featured: false,
    stack: ["Node.js", "TypeScript", "Redis", "PostgreSQL", "Docker", "REST APIs"],
    links: { github: "https://github.com/karthikrshet/url-shortener-analytics" },
    overview:
      "A production-grade URL shortener that handles redirect at sub-10ms latency via Redis caching, captures click events asynchronously for real-time analytics, and provides a dashboard showing geographic distribution, referrer breakdown, and click-over-time charts.",
    problem:
      "Short URL services require two conflicting optimization goals: the redirect path must be as fast as possible (users notice latency), while analytics capture must be complete and accurate (business requirement) — doing both synchronously in the redirect handler is not feasible at scale.",
    solution:
      "A decoupled architecture: the redirect handler reads from Redis (sub-1ms cache hit) and writes a click event to a queue asynchronously. A background worker drains the queue into PostgreSQL. Analytics queries run against the DB, never blocking redirects.",
    architecture: [
      "Short code → long URL mapping cached in Redis with TTL fallback to PostgreSQL",
      "Redirect handler returns 302 in <10ms via Redis hit",
      "Click events (IP, user agent, referrer, timestamp) written to an in-process queue",
      "Background worker batches queue events into PostgreSQL analytics tables",
      "Dashboard API aggregates click data with geographic IP resolution",
      "Dockerized for reproducible local and cloud deployment",
    ],
    challenges: [
      "Guaranteeing click events are not lost if the server restarts before the queue is flushed — addressed with a persistent queue backed by Redis Streams.",
      "Preventing short code collisions under concurrent creation requests using database-level unique constraints and retry logic.",
    ],
    results: [
      "Redirect latency under 10ms on cache hit, under 50ms on cache miss.",
      "Analytics pipeline handles 10k+ clicks/minute without blocking the redirect path.",
    ],
    role: "Sole engineer — system design, implementation, and Dockerization.",
  },
  {
    slug: "ai-code-reviewer",
    name: "AI Code Reviewer",
    tagline: "GitHub-integrated AI code review bot that comments on PRs with actionable feedback",
    category: "AI",
    featured: true,
    stack: ["TypeScript", "Node.js", "GitHub API", "Gemini AI", "Webhooks", "Express.js"],
    links: { github: "https://github.com/karthikrshet/ai-code-reviewer" },
    overview:
      "A GitHub App that listens for pull request events via webhooks, fetches the diff, sends each changed file to Gemini AI for review, and posts structured inline comments directly on the PR — covering code quality, security, performance, and test coverage gaps.",
    problem:
      "Code review is one of the highest-leverage activities in software engineering, but reviewers are limited in time and attention. An AI reviewer can do a first pass for mechanical issues — leaving human reviewers to focus on design and intent.",
    solution:
      "A GitHub App registered with `pull_request` webhook events. On each PR, the app fetches the diff, chunks it by file, sends each chunk to Gemini with a structured review prompt, parses the structured feedback, and posts inline PR comments via the GitHub REST API.",
    architecture: [
      "GitHub App webhook receiver validates HMAC signatures and processes `pull_request.opened/synchronize` events",
      "Diff fetcher retrieves the full PR diff via GitHub API",
      "File-level chunking with context assembly for each changed file",
      "Gemini AI review with structured output: issues, severity, line references, suggestions",
      "GitHub Review API posts inline comments at the specific diff lines referenced in AI feedback",
      "Summary comment posted as a PR review with aggregate findings",
    ],
    challenges: [
      "GitHub's diff format requires careful parsing to map AI-referenced line numbers back to the correct diff position for inline comments.",
      "Keeping review feedback actionable rather than verbose — prompt engineering to force concise, specific suggestions with code examples.",
      "Handling large PRs that exceed context window limits by prioritizing the most changed/complex files.",
    ],
    results: [
      "Functional GitHub App deployable to any repository as a reviewer bot.",
      "Reduces trivial review comments (formatting, obvious bugs, missing error handling) by automating the first-pass review.",
    ],
    role: "Sole designer and engineer.",
  },
  {
    slug: "multi-agent-research-assistant",
    name: "Multi-Agent Research Assistant",
    tagline: "Autonomous research pipeline using specialized agents for search, synthesis, and citation",
    category: "AI",
    featured: true,
    stack: ["TypeScript", "Node.js", "OpenAI API", "Tavily Search API", "Multi-Agent Systems", "REST APIs"],
    links: { github: "https://github.com/karthikrshet/multi-agent-research-assistant" },
    overview:
      "An autonomous research pipeline where a Planner Agent decomposes a research question into sub-queries, a Search Agent fetches real-time web results via Tavily, a Synthesis Agent extracts and merges relevant information, and a Writer Agent produces a structured report with citations.",
    problem:
      "Deep research on any topic requires multiple iterations of searching, reading, cross-referencing, and synthesizing — work that's time-consuming for humans and poorly handled by single LLM calls that lack real-time web access.",
    solution:
      "A four-agent pipeline with a shared research context object: Planner decomposes the topic → Search fetches live sources → Synthesis extracts claims and evidence → Writer assembles a structured, cited report. Each agent receives only the context slice it needs.",
    architecture: [
      "Planner Agent decomposes the research question into 3-5 targeted sub-queries",
      "Search Agent calls Tavily API for each sub-query, retrieving ranked, real-time web results",
      "Synthesis Agent reads all search results and extracts key claims, evidence, and source URLs",
      "Writer Agent structures extracted knowledge into a sectioned report with inline citations",
      "Shared ResearchContext object typed in TypeScript, validated at each agent handoff",
      "Orchestrator manages agent sequence and handles retries on structured output validation failures",
    ],
    challenges: [
      "Source quality varies significantly — Synthesis Agent must distinguish authoritative sources from low-quality content using domain signals and recency.",
      "Agent pipelines can drift — each agent must receive a typed context contract to prevent downstream hallucination from context ambiguity.",
      "Cost management: Planner runs on a small model; only Synthesis and Writer use full GPT-4.",
    ],
    results: [
      "Produces citation-backed research reports on arbitrary topics in under 2 minutes.",
      "Demonstrates the orchestrator + specialist-agent pattern applied to information retrieval rather than task automation.",
    ],
    role: "Sole architect and engineer — agent design, orchestration, and prompt engineering.",
  },
  {
    slug: "realtime-collab-notes",
    name: "Real-Time Collaborative Notes",
    tagline: "Multiplayer note-taking with operational transforms, presence indicators, and conflict resolution",
    category: "SaaS",
    featured: false,
    stack: ["Next.js", "TypeScript", "Socket.io", "Node.js", "MongoDB", "Redis", "Operational Transforms"],
    links: { github: "https://github.com/karthikrshet/realtime-collab-notes" },
    overview:
      "A real-time collaborative note editor supporting simultaneous multi-user editing with conflict-free merging via Operational Transforms, live cursor presence for all active editors, and persistent versioned history.",
    problem:
      "Building real-time collaborative text editors is notoriously difficult: concurrent edits from multiple users must be merged without losing anyone's changes, and the user experience must feel instantaneous even over network-latency connections.",
    solution:
      "Socket.io for real-time bidirectional events, Operational Transforms for conflict-free concurrent edit merging, a Redis pub/sub layer for horizontal scaling across multiple server instances, and MongoDB for document persistence with version history.",
    architecture: [
      "Next.js frontend with a rich text editor and Socket.io client",
      "Socket.io server room per document — all editors in a document room receive real-time events",
      "Operational Transform engine merging concurrent edits server-side before broadcasting to all clients",
      "Redis pub/sub enabling multiple server instances to broadcast to the same document room",
      "MongoDB storing document state and a version history for undo/restore",
      "Presence system broadcasting cursor positions and active users in each document",
    ],
    challenges: [
      "Implementing correct Operational Transforms for text insertions and deletions that preserve intent across concurrent edits from multiple users.",
      "Managing connection state and re-synchronization when a user reconnects after a brief disconnect without losing their unsaved edits.",
    ],
    results: [
      "Supports 10+ simultaneous editors per document with sub-100ms perceived edit latency.",
      "Demonstrates OT-based CRDT fundamentals applicable to collaborative tools like Notion, Figma, and Google Docs.",
    ],
    role: "Sole engineer — architecture, OT implementation, and real-time infrastructure.",
  },
];

