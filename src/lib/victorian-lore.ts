import type { DisciplineType } from "./projects";

export interface Discipline {
  id: DisciplineType;
  name: string;
  subtitle: string;
  counterTarget: string;
  philosophy: string;
  accent: string;
  techniques: {
    name: string;
    mastery: string;
    description: string;
    tools: string[];
  }[];
}

export const disciplines: Discipline[] = [
  {
    id: "foundation",
    name: "Foundation",
    subtitle: "Systems Engineering, Rust & Core Infrastructure",
    counterTarget: "Latency, memory leaks, and fragile foundations",
    philosophy:
      "Before any interface or agent can stand, the wire protocol, storage engine, and security gatehouse must be forged without compromise.",
    accent: "#c4623a",
    techniques: [
      {
        name: "Protocol Craft",
        mastery: "Mastered · TinyRedis",
        description:
          "Raw TCP servers, custom RESP codecs, and async Tokio runtimes in Rust without black-box wrappers.",
        tools: ["Rust", "Tokio", "RESP", "TCP", "Cargo"],
      },
      {
        name: "Durable Persistence",
        mastery: "Mastered · TinyRedis & Modular Auth",
        description:
          "Snapshot + AOF crash recovery, eviction policies, and relational schemas via Prisma and Drizzle.",
        tools: ["PostgreSQL", "Prisma", "Drizzle", "Redis", "SQLite"],
      },
      {
        name: "Identity Gatehouse",
        mastery: "Mastered · Modular Auth",
        description:
          "Clean service/repository auth: hashing, rotated refresh tokens, OAuth, and TOTP 2FA.",
        tools: ["JWT", "Argon2", "bcrypt", "TOTP", "Passport", "Clerk"],
      },
      {
        name: "Fortified Deployment",
        mastery: "Mastered · LiveScope & Zynon",
        description:
          "Reproducible multi-service deployments with Docker, metrics, and monorepo workspaces.",
        tools: ["Docker", "Prometheus", "Grafana", "Turborepo", "AWS"],
      },
    ],
  },
  {
    id: "flow",
    name: "Flow",
    subtitle: "Distributed Streams, Event Pipelines & Realtime APIs",
    counterTarget: "Traffic surges, race conditions, and stale state",
    philosophy:
      "Events move through brokers, state ripples across sockets, and services converse without blocking the ledger.",
    accent: "#7a9eae",
    techniques: [
      {
        name: "Event Choreography",
        mastery: "Mastered · UNO & LiveScope",
        description:
          "Kafka topics, gRPC boundaries, and WebSocket fan-out kept in strict alignment.",
        tools: ["Kafka", "gRPC", "WebSockets", "Redis"],
      },
      {
        name: "Realtime Social Conduit",
        mastery: "Mastered · Zynon",
        description:
          "Feeds, stories, and messaging with queues, caching, and typed GraphQL contracts.",
        tools: ["GraphQL", "BullMQ", "Ably", "Socket.IO"],
      },
    ],
  },
  {
    id: "craft",
    name: "Craft",
    subtitle: "Full-Stack Surfaces, Desktop Shells & Cross-Platform Work",
    counterTarget: "Fragmented clients and brittle shared contracts",
    philosophy:
      "One design language across web, mobile, and desktop — shipped with shared types and deliberate UX.",
    accent: "#6e1f24",
    techniques: [
      {
        name: "Cross-Platform Estate",
        mastery: "Mastered · Zynon & Pylotix",
        description:
          "Next.js, React Native, and Electron surfaces bound by shared TypeScript contracts.",
        tools: ["Next.js", "React Native", "Electron", "TypeScript"],
      },
      {
        name: "Spatial Interfaces",
        mastery: "Practiced · Border Sentinel & VibeCode",
        description:
          "Three.js / React Three Fiber scenes woven into product shells without drowning interaction.",
        tools: ["Three.js", "R3F", "Framer Motion", "Vite"],
      },
    ],
  },
  {
    id: "vision",
    name: "Vision",
    subtitle: "AI Agents, Retrieval, Ranking & Observability",
    counterTarget: "Hallucination, opaque rankings, and ungrounded automation",
    philosophy:
      "Intelligence must cite evidence. Agents act under policy. Rankings explain themselves.",
    accent: "#5f7d62",
    techniques: [
      {
        name: "Grounded Recall",
        mastery: "Mastered · Kairos & PGRKAM",
        description:
          "pgvector RAG with citations, entitlements, and anti-hallucination paths.",
        tools: ["pgvector", "RAG", "NestJS", "Clerk"],
      },
      {
        name: "Agentic Runtime",
        mastery: "Active · AgentOS",
        description:
          "Turn gateways, scoped memory, approvals, and sandboxed tools for durable agents.",
        tools: ["Vercel AI SDK", "Docker", "Playwright", "Electron"],
      },
      {
        name: "Evidence Observability",
        mastery: "Active · LiveScope",
        description:
          "System Twin time travel, Fix Lab sandboxes, and policy-gated remediation.",
        tools: ["Kafka", "CQRS", "OpenTelemetry", "TimescaleDB"],
      },
    ],
  },
];

export interface CabinetInstrument {
  id: string;
  name: string;
  role: string;
  tier: string;
  description: string;
  perks: string[];
  linkedProjectSlug: string;
  linkedProjectTitle: string;
}

export const cabinetInstruments: CabinetInstrument[] = [
  {
    id: "monorepo-ledger",
    name: "Monorepo Ledger",
    role: "Full-Stack Command",
    tier: "Principal Instrument",
    description:
      "Turborepo shared types and modular services spanning web, mobile, and backend — tempered across Zynon iterations.",
    perks: [
      "Shared TypeScript contracts across clients and servers",
      "GraphQL-first modular NestJS domains",
      "Queues and cache paths via Redis / BullMQ",
    ],
    linkedProjectSlug: "zynon",
    linkedProjectTitle: "Zynon",
  },
  {
    id: "system-twin-glass",
    name: "System Twin Glass",
    role: "Autonomous Reliability",
    tier: "Principal Instrument",
    description:
      "Event-sourced projections and an isolated Fix Lab so remediations are proven before production touch.",
    perks: [
      "Time-travel queries over system state",
      "Policy-gated action engine",
      "Automatic rollback on failed verification",
    ],
    linkedProjectSlug: "livescope",
    linkedProjectTitle: "LiveScope",
  },
  {
    id: "iron-cache-press",
    name: "Iron Cache Press",
    role: "Systems Programming",
    tier: "Workshop Instrument",
    description:
      "A Rust RESP server with persistence, replication, and Prometheus metrics — built without wrapping Redis.",
    perks: [
      "Async TCP with custom protocol codec",
      "RDB + AOF crash recovery",
      "Primary/replica streaming and metrics",
    ],
    linkedProjectSlug: "tinyredis",
    linkedProjectTitle: "TinyRedis",
  },
  {
    id: "memory-cabinet",
    name: "Memory Cabinet",
    role: "Personal Knowledge & RAG",
    tier: "Field Instrument",
    description:
      "Multimodal capture and semantic recall across notes, voice, images, and files.",
    perks: [
      "pgvector similarity recall",
      "Plain-language Ask workflows",
      "Entitlement-gated Pro features",
    ],
    linkedProjectSlug: "kairos",
    linkedProjectTitle: "Kairos",
  },
];

export interface BrassSeal {
  name: string;
  slot: "Major Seal" | "Minor Seal";
  domain: string;
  effect: string;
  sourceProject: string;
}

export const brassSeals: BrassSeal[] = [
  {
    name: "Seal of the System Twin",
    slot: "Major Seal",
    domain: "Event Sourcing & CQRS",
    effect: "Immutable events enable time-travel queries and deterministic replay.",
    sourceProject: "LiveScope",
  },
  {
    name: "Seal of Unbroken RESP",
    slot: "Major Seal",
    domain: "Rust & Async TCP",
    effect: "MULTI/EXEC/WATCH isolation with LRU/LFU eviction under memory bounds.",
    sourceProject: "TinyRedis",
  },
  {
    name: "Seal of Semantic Recall",
    slot: "Major Seal",
    domain: "pgvector & Embeddings",
    effect: "Retrieves memory and schemes by meaning rather than brittle keywords.",
    sourceProject: "Kairos & PGRKAM AI",
  },
  {
    name: "Seal of Four Conduits",
    slot: "Major Seal",
    domain: "Microservice Choreography",
    effect: "Aligns GraphQL, WebSockets, gRPC, and Kafka inside one domain.",
    sourceProject: "UNO Multiplayer",
  },
  {
    name: "Seal of SHAP Clarity",
    slot: "Minor Seal",
    domain: "Explainable ML",
    effect: "Feature attributions behind ranking ensembles.",
    sourceProject: "FeedRankAI",
  },
  {
    name: "Seal of Rotated Tokens",
    slot: "Minor Seal",
    domain: "Zero-Trust Auth",
    effect: "Refresh rotation and TOTP across clean service layers.",
    sourceProject: "Modular Auth",
  },
  {
    name: "Seal of Spatial Presence",
    slot: "Minor Seal",
    domain: "3D & Motion",
    effect: "Three.js scenes and motion without drowning the product.",
    sourceProject: "Border Sentinel 3D & VibeCode",
  },
  {
    name: "Seal of Offline Sovereignty",
    slot: "Minor Seal",
    domain: "Local-First",
    effect: "Utility without cloud via SQLite and local fallbacks.",
    sourceProject: "Spotify Clone & PGRKAM AI",
  },
];

export const estateWings = [
  {
    id: "north" as const,
    name: "North Wing",
    era: "Principal Works",
    focus: "Flagship platforms, autonomous AI, and storage engines",
    description:
      "The principal gallery — Zynon, AgentOS, LiveScope, Kairos, TinyRedis, and related magnum works.",
  },
  {
    id: "central" as const,
    name: "Central Wing",
    era: "Workshop",
    focus: "Distributed systems, ranking, coaching, and spatial experiments",
    description:
      "The working galleries — multiplayer engines, ML rankers, multilingual assistants, and 3D studies.",
  },
  {
    id: "south" as const,
    name: "South Wing",
    era: "Apprentice Years",
    focus: "Foundational desktop, media, and queue experiments",
    description:
      "Where the craft began — desktop shells, offline media, Q&A clones, and worker queues.",
  },
];
