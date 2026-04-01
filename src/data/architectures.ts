export type ArchNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: "client" | "gateway" | "service" | "db" | "cache" | "queue" | "cdn" | "external";
  detail: string;
};

export type ArchEdge = { from: string; to: string; label?: string };

export type Architecture = {
  slug: string;
  name: string;
  summary: string;
  trafficEstimate: string;
  databaseChoices: string[];
  scalingDecisions: string[];
  tradeoffs: string[];
  nodes: ArchNode[];
  edges: ArchEdge[];
};

// NOTE: These are generic, educational, publicly-known conceptual patterns
// commonly associated with large-scale systems of this type. They are
// illustrative approximations for teaching system design, not verbatim
// or proprietary internal architectures of any company.

export const architectures: Architecture[] = [
  {
    slug: "video-streaming",
    name: "Video Streaming Platform (Netflix-style)",
    summary:
      "A globally distributed video-on-demand system optimized for low-latency playback start and adaptive bitrate streaming at massive scale.",
    trafficEstimate: "Hundreds of millions of daily active viewers; peak concurrent streams in the tens of millions.",
    databaseChoices: [
      "Cassandra / wide-column store for viewing history and recommendations at write-heavy scale",
      "MySQL/Postgres for billing and account data requiring strong consistency",
      "Elasticsearch for title and metadata search",
    ],
    scalingDecisions: [
      "Pre-transcode content into multiple bitrates/resolutions and cache on CDN edge nodes close to users",
      "Use adaptive bitrate streaming (ABR) so the client adjusts quality to available bandwidth",
      "Separate control plane (browse, search, account) from the data plane (video delivery) so each scales independently",
    ],
    tradeoffs: [
      "Eventual consistency for recommendations/history in exchange for write throughput",
      "Heavy CDN pre-positioning cost in exchange for low playback start latency globally",
    ],
    nodes: [
      { id: "client", label: "Client Apps", x: 60, y: 220, kind: "client", detail: "Web, mobile, TV apps requesting playback and browsing catalog." },
      { id: "cdn", label: "CDN Edge Cache", x: 260, y: 100, kind: "cdn", detail: "Pre-positioned video segments served from edge locations close to users to minimize latency." },
      { id: "gateway", label: "API Gateway", x: 260, y: 340, kind: "gateway", detail: "Routes browsing, search, and account requests to backend services; independent from video delivery path." },
      { id: "recsvc", label: "Recommendation Service", x: 480, y: 240, kind: "service", detail: "Generates personalized rows using viewing history and collaborative filtering models." },
      { id: "catalog", label: "Catalog Service", x: 480, y: 400, kind: "service", detail: "Serves title metadata, artwork, and availability by region." },
      { id: "encodesvc", label: "Encoding Pipeline", x: 480, y: 80, kind: "service", detail: "Transcodes source video into multiple resolutions/bitrates ahead of time for ABR streaming." },
      { id: "historydb", label: "Viewing History Store", x: 700, y: 240, kind: "db", detail: "Wide-column store optimized for very high write throughput of playback events." },
      { id: "billingdb", label: "Billing DB", x: 700, y: 400, kind: "db", detail: "Strongly consistent relational store for subscriptions and payments." },
    ],
    edges: [
      { from: "client", to: "cdn", label: "video segments" },
      { from: "client", to: "gateway", label: "browse/search" },
      { from: "gateway", to: "recsvc" },
      { from: "gateway", to: "catalog" },
      { from: "encodesvc", to: "cdn", label: "publish renditions" },
      { from: "recsvc", to: "historydb" },
      { from: "catalog", to: "billingdb" },
    ],
  },
  {
    slug: "ride-hailing",
    name: "Ride-Hailing Dispatch System (Uber-style)",
    summary:
      "A real-time marketplace matching riders and drivers using continuously updated geospatial location data and dynamic pricing.",
    trafficEstimate: "Millions of location pings per second globally; matching latency budget in the low seconds.",
    databaseChoices: [
      "Geospatial index (e.g., quad-tree / geohash-based) for nearest-driver queries",
      "Redis for hot driver-location cache with short TTLs",
      "Postgres/MySQL for trip and payment records requiring durability",
    ],
    scalingDecisions: [
      "Partition the world into geo-cells so matching only searches nearby cells instead of the whole map",
      "Push driver location updates through a streaming pipeline rather than polling",
      "Compute surge pricing asynchronously per geo-cell based on real-time supply/demand ratios",
    ],
    tradeoffs: [
      "Slight staleness in driver location (few seconds) traded for massively reduced write load on the matching index",
      "Regional sharding by geo-cell improves latency but complicates cross-region trips",
    ],
    nodes: [
      { id: "rider", label: "Rider App", x: 60, y: 140, kind: "client", detail: "Requests a ride, sends destination, receives ETA and match." },
      { id: "driver", label: "Driver App", x: 60, y: 340, kind: "client", detail: "Streams GPS location continuously; receives trip offers." },
      { id: "gateway", label: "API Gateway", x: 260, y: 240, kind: "gateway", detail: "Entry point for rider and driver requests." },
      { id: "locsvc", label: "Location Ingest Service", x: 480, y: 340, kind: "service", detail: "Consumes driver GPS pings and updates the geospatial index." },
      { id: "matchsvc", label: "Matching Engine", x: 480, y: 140, kind: "service", detail: "Finds nearest available drivers in the rider's geo-cell and proposes a match." },
      { id: "geoindex", label: "Geospatial Index (Redis)", x: 700, y: 240, kind: "cache", detail: "In-memory index of active driver locations partitioned by geo-cell for fast nearest-neighbor lookup." },
      { id: "tripdb", label: "Trip & Payment DB", x: 480, y: 480, kind: "db", detail: "Durable relational store for trip lifecycle and billing." },
      { id: "queue", label: "Location Event Stream", x: 260, y: 440, kind: "queue", detail: "High-throughput stream decoupling location ingestion from downstream consumers." },
    ],
    edges: [
      { from: "rider", to: "gateway", label: "request ride" },
      { from: "driver", to: "queue", label: "GPS pings" },
      { from: "queue", to: "locsvc" },
      { from: "locsvc", to: "geoindex" },
      { from: "gateway", to: "matchsvc" },
      { from: "matchsvc", to: "geoindex", label: "nearest drivers" },
      { from: "matchsvc", to: "tripdb" },
    ],
  },
  {
    slug: "messaging-app",
    name: "End-to-End Encrypted Messaging (WhatsApp-style)",
    summary:
      "A globally scaled real-time messaging system prioritizing message durability, ordering, and end-to-end encryption.",
    trafficEstimate: "Tens of billions of messages per day; delivery latency budget in the hundreds of milliseconds.",
    databaseChoices: [
      "Distributed key-value store for message queues per user (offline delivery)",
      "Metadata store separate from message content for read receipts/typing indicators",
    ],
    scalingDecisions: [
      "Persistent connections (long-lived sockets) per online client, load-balanced across connection servers",
      "Store-and-forward queue per recipient so offline users receive messages on reconnect",
      "End-to-end encryption performed client-side so servers only relay ciphertext",
    ],
    tradeoffs: [
      "Server cannot inspect message content (by design), limiting server-side spam/content filtering to metadata signals",
      "Maintaining millions of persistent sockets requires connection-server sharding and careful reconnection/backoff logic",
    ],
    nodes: [
      { id: "sender", label: "Sender Client", x: 60, y: 160, kind: "client", detail: "Encrypts message client-side before sending." },
      { id: "receiver", label: "Receiver Client", x: 60, y: 380, kind: "client", detail: "Decrypts message client-side on receipt; may be offline." },
      { id: "connsvc", label: "Connection Server", x: 300, y: 260, kind: "gateway", detail: "Maintains persistent socket connections and routes ciphertext between clients." },
      { id: "presence", label: "Presence Service", x: 540, y: 140, kind: "service", detail: "Tracks online/offline status and typing indicators." },
      { id: "mq", label: "Per-User Message Queue", x: 540, y: 300, kind: "queue", detail: "Store-and-forward queue holding undelivered ciphertext for offline recipients." },
      { id: "metadb", label: "Metadata Store", x: 540, y: 440, kind: "db", detail: "Read receipts, delivery status, group membership — no message content." },
    ],
    edges: [
      { from: "sender", to: "connsvc", label: "ciphertext" },
      { from: "connsvc", to: "receiver", label: "deliver if online" },
      { from: "connsvc", to: "mq", label: "queue if offline" },
      { from: "mq", to: "receiver", label: "deliver on reconnect" },
      { from: "connsvc", to: "presence" },
      { from: "connsvc", to: "metadb" },
    ],
  },
  {
    slug: "professional-network",
    name: "Professional Network Feed (LinkedIn-style)",
    summary:
      "A social graph and content feed system balancing fan-out write costs against personalized read-time ranking.",
    trafficEstimate: "Hundreds of millions of users; feed reads far outnumber writes.",
    databaseChoices: [
      "Graph-oriented store or graph-index atop a distributed database for the connection graph",
      "Wide-column store for feed/timeline entries",
      "Search index (e.g., Elasticsearch) for people/job/company search",
    ],
    scalingDecisions: [
      "Hybrid fan-out: fan-out-on-write for most users, fan-out-on-read for very high-follower accounts to avoid write amplification",
      "Precompute a ranked feed asynchronously, refreshed on a schedule plus real-time re-ranking signals",
      "Shard the social graph by user ID with replication for read-heavy access patterns",
    ],
    tradeoffs: [
      "Fan-out-on-write speeds up reads but risks write storms for celebrity accounts — mitigated with the hybrid model",
      "Precomputed feeds reduce read latency at the cost of some staleness until the next refresh",
    ],
    nodes: [
      { id: "client", label: "Web/Mobile Client", x: 60, y: 240, kind: "client", detail: "Requests feed, profile, and search." },
      { id: "gateway", label: "API Gateway", x: 260, y: 240, kind: "gateway", detail: "Routes to feed, graph, and search services." },
      { id: "graphsvc", label: "Social Graph Service", x: 480, y: 120, kind: "service", detail: "Manages connections/follows; determines fan-out strategy per user." },
      { id: "feedsvc", label: "Feed Ranking Service", x: 480, y: 280, kind: "service", detail: "Builds and ranks the personalized timeline from graph + content signals." },
      { id: "searchsvc", label: "Search Service", x: 480, y: 420, kind: "service", detail: "Full-text and faceted search over people, jobs, and companies." },
      { id: "feedstore", label: "Timeline Store", x: 700, y: 280, kind: "db", detail: "Precomputed per-user feed entries for fast reads." },
      { id: "graphdb", label: "Graph Store", x: 700, y: 120, kind: "db", detail: "Stores the connection graph with high read fan-out." },
    ],
    edges: [
      { from: "client", to: "gateway" },
      { from: "gateway", to: "graphsvc" },
      { from: "gateway", to: "feedsvc" },
      { from: "gateway", to: "searchsvc" },
      { from: "graphsvc", to: "graphdb" },
      { from: "feedsvc", to: "feedstore" },
      { from: "graphsvc", to: "feedsvc", label: "fan-out event" },
    ],
  },
  {
    slug: "ai-agent-architecture",
    name: "AI Agent Architecture",
    summary:
      "A pattern for building reliable multi-agent LLM systems: an orchestrator agent decomposes tasks and delegates to specialist agents with tool access and shared memory.",
    trafficEstimate: "Bursty, per-user-session traffic; the bottleneck is LLM inference latency and cost, not raw request volume.",
    databaseChoices: [
      "Vector database (e.g., pgvector on Postgres) for semantic memory / retrieval",
      "Relational store for structured agent state, task queues, and audit logs",
    ],
    scalingDecisions: [
      "Cache and reuse embeddings/retrieval results across similar queries to cut redundant LLM calls",
      "Run independent specialist agents concurrently where their outputs don't depend on each other",
      "Add a human-in-the-loop checkpoint before high-stakes actions (e.g., sending an email, making a purchase)",
    ],
    tradeoffs: [
      "Chaining multiple LLM calls increases latency and cost versus a single large prompt, but improves reliability and auditability per step",
      "Strict JSON-contract handoffs between agents reduce flexibility but prevent context drift and hallucinated fields",
    ],
    nodes: [
      { id: "user", label: "User Request", x: 60, y: 240, kind: "client", detail: "Natural language task submitted by the user." },
      { id: "orchestrator", label: "Orchestrator Agent", x: 280, y: 240, kind: "service", detail: "Decomposes the task into subtasks and routes to specialist agents." },
      { id: "retriever", label: "Retrieval Agent", x: 500, y: 120, kind: "service", detail: "Queries the vector store for relevant context (RAG) before generation." },
      { id: "specialist", label: "Specialist Agent(s)", x: 500, y: 280, kind: "service", detail: "Executes one well-scoped subtask, e.g. drafting, summarizing, or calling a tool." },
      { id: "tools", label: "External Tools / APIs", x: 720, y: 280, kind: "external", detail: "Calendar, email, search, code execution — real-world actions the agent can invoke." },
      { id: "vectordb", label: "Vector Store", x: 500, y: 420, kind: "db", detail: "Embeddings of documents/resume/projects for semantic retrieval." },
      { id: "memory", label: "Shared Session Memory", x: 280, y: 420, kind: "cache", detail: "Structured state passed between agents across the task lifecycle." },
    ],
    edges: [
      { from: "user", to: "orchestrator" },
      { from: "orchestrator", to: "retriever" },
      { from: "retriever", to: "vectordb" },
      { from: "orchestrator", to: "specialist" },
      { from: "specialist", to: "tools" },
      { from: "orchestrator", to: "memory" },
      { from: "specialist", to: "memory" },
    ],
  },
  {
    slug: "saas-multi-tenant",
    name: "SaaS Multi-Tenant Architecture",
    summary:
      "A pattern for serving many independent customer organizations from a shared codebase while enforcing strict data isolation and per-tenant scaling.",
    trafficEstimate: "Variable per tenant; must isolate noisy-neighbor tenants from affecting others.",
    databaseChoices: [
      "Shared database with tenant_id row-level isolation for small/medium tenants",
      "Dedicated schema or database for large enterprise tenants requiring stronger isolation or compliance",
      "Redis for per-tenant caching and rate-limit counters",
    ],
    scalingDecisions: [
      "Enforce tenant_id filtering at the ORM/query layer by default so no query can accidentally leak cross-tenant data",
      "Rate-limit and cache per tenant so one tenant's spike doesn't degrade others",
      "Support tiered isolation: shared schema for most tenants, dedicated infra for enterprise tiers",
    ],
    tradeoffs: [
      "Shared-schema multi-tenancy is cheaper to operate but requires rigorous query-layer discipline to prevent data leaks",
      "Dedicated-tenant infrastructure improves isolation and compliance posture but increases operational cost per customer",
    ],
    nodes: [
      { id: "tenantA", label: "Tenant A Users", x: 60, y: 140, kind: "client", detail: "Users belonging to organization A." },
      { id: "tenantB", label: "Tenant B Users", x: 60, y: 340, kind: "client", detail: "Users belonging to organization B." },
      { id: "gateway", label: "API Gateway + Tenant Resolver", x: 280, y: 240, kind: "gateway", detail: "Resolves tenant from subdomain/JWT claim and attaches tenant context to every request." },
      { id: "appsvc", label: "Application Service", x: 500, y: 240, kind: "service", detail: "Shared business logic; every query is scoped by tenant_id at the ORM layer." },
      { id: "ratelimit", label: "Per-Tenant Rate Limiter", x: 500, y: 400, kind: "cache", detail: "Redis-backed limiter preventing one tenant from starving others." },
      { id: "shareddb", label: "Shared DB (row-level isolation)", x: 720, y: 160, kind: "db", detail: "Default tier: all tenants share tables, isolated by tenant_id." },
      { id: "dedicateddb", label: "Dedicated DB (enterprise tier)", x: 720, y: 320, kind: "db", detail: "High-tier tenants get a dedicated schema/database for stronger isolation." },
    ],
    edges: [
      { from: "tenantA", to: "gateway" },
      { from: "tenantB", to: "gateway" },
      { from: "gateway", to: "appsvc" },
      { from: "appsvc", to: "ratelimit" },
      { from: "appsvc", to: "shareddb" },
      { from: "appsvc", to: "dedicateddb", label: "enterprise tenants" },
    ],
  },
];
