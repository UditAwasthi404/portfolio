import data from "../../content/projects.json";

export type BasePortfolioProject = (typeof data.projects)[number];

export type StanceType = "stone" | "water" | "wind" | "moon";
export type TaleCategory = "mythic" | "sensei" | "tales" | "shrine";
export type IslandRegion = "kamiagata" | "toyotama" | "izuhara";

export interface TaleReward {
  name: string;
  japanese: string;
  type: "Katana Kit" | "Mythic Technique" | "Major Charm" | "Minor Charm" | "Armor Dye" | "Sacred Relic";
  effect: string;
}

export interface TaleArchitectureLayer {
  layer: string;
  role: string;
  details: string;
}

export interface EnrichedProject extends BasePortfolioProject {
  japaneseTitle: string;
  romaji: string;
  taleType: TaleCategory;
  taleTypeLabel: string;
  act: "Act I · Izuhara" | "Act II · Toyotama" | "Act III · Kamiagata";
  region: IslandRegion;
  locationName: string;
  mapCoords: { x: number; y: number }; // percentage on map
  stance: StanceType;
  stanceLabel: string;
  bannerImage: string;
  bookImage: string;
  haiku: [string, string, string];
  reward: TaleReward;
  objectives: string[];
  combatChallenges: string[];
  systemLayers: TaleArchitectureLayer[];
  metrics: { label: string; value: string; sub: string }[];
  githubUrl?: string;
}

const extraProjects: BasePortfolioProject[] = [
  {
    slug: "agentos",
    title: "AgentOS",
    category: "ai-agents",
    status: "active",
    year: "2025–2026",
    tagline: "Self-hosted AI agent runtime with turn gateways, scoped memory, and peer messaging between bots.",
    description:
      "Building an agentic runtime with a WebSocket turn gateway, LLM provider adapters, scoped memory, human approvals, and peer messaging between bots. Docker-backed browser tools, plus an Electron desktop client backed by PostgreSQL, Redis, and MinIO.",
    mission:
      "Run durable, multi-agent workflows locally with approvals, memory, and tool isolation instead of treating agents as disposable chat sessions.",
    problem:
      "Most agent demos are single-turn chat wrappers. Production agent systems need turn orchestration, memory scoping, human-in-the-loop gates, and safe tool execution.",
    solution:
      "A self-hosted runtime with WebSocket turn gateway, provider adapters, scoped memory, peer bot messaging, Docker browser tools, and an Electron client over PostgreSQL, Redis, and MinIO.",
    architecture:
      "Electron desktop client → WebSocket turn gateway → LLM provider adapters + scoped memory store → approval gates & peer messaging → Docker/Playwright tool sandboxes → PostgreSQL / Redis / MinIO persistence.",
    highlights: [
      "WebSocket turn gateway for multi-step agent loops",
      "Scoped memory with human approval checkpoints",
      "Peer messaging between bots",
      "Docker-backed browser tools via Playwright",
      "Electron desktop client with Postgres, Redis, and MinIO",
    ],
    stack: ["TypeScript", "Vercel AI SDK", "Docker", "Playwright", "Electron", "PostgreSQL", "Redis", "MinIO"],
    canonicalPath: "https://github.com/UditAwasthi404/DeadLettersBot",
    relatedRepos: [],
    apps: ["runtime", "desktop", "tools"],
  },
  {
    slug: "shelfsense",
    title: "ShelfSense",
    category: "computer-vision",
    status: "completed",
    year: "2025",
    tagline: "YOLOv8 shelf auditing against planograms with a live FastAPI dashboard — Everseen CV AI Hackathon.",
    description:
      "Team of two. YOLOv8 and OpenCV shelf auditing against a planogram, with a FastAPI and SSE live dashboard. Built for the Everseen CV AI Hackathon at E-Cell IIT Bombay.",
    mission:
      "Detect planogram compliance in retail shelves in real time and surface mismatches to operators instantly.",
    problem:
      "Manual shelf audits are slow and inconsistent. Retail teams need computer-vision feedback that compares live shelf state to planogram intent.",
    solution:
      "YOLOv8 + OpenCV detection pipeline feeding a FastAPI backend with Server-Sent Events for a live compliance dashboard.",
    architecture:
      "Camera / image ingest → YOLOv8 + OpenCV planogram comparison → FastAPI API → SSE live dashboard.",
    highlights: [
      "YOLOv8 shelf product detection",
      "OpenCV planogram comparison",
      "FastAPI + SSE live dashboard",
      "Everseen CV AI Hackathon, E-Cell IIT Bombay",
    ],
    stack: ["YOLOv8", "OpenCV", "FastAPI", "SSE", "Python"],
    canonicalPath: "portfolio/shelfsense",
    relatedRepos: [],
    apps: ["cv-pipeline", "dashboard"],
  },
  {
    slug: "communication-coach-ai",
    title: "Communication Coach AI",
    category: "ai-coaching",
    status: "active",
    year: "2025",
    tagline: "An AI-powered dojo for mastering speech, articulation, and executive presence through real-time feedback.",
    description:
      "Communication Coach AI is a full-stack Next.js 15 platform built to help engineers and leaders sharpen their spoken communication. It ingests speech and YouTube playlists, analyzes pacing, filler words, clarity, and rhetorical structure, and generates personalized coaching drills.",
    mission:
      "Build an AI-powered platform for improving communication skills through deliberate practice and personalized feedback loops.",
    problem:
      "Most people struggle with public speaking, technical explanations, and high-stakes communication, yet lack access to personalized coaching and immediate objective feedback.",
    solution:
      "A Next.js 15 App Router application combining server components for structured curriculum delivery, interactive client coaching sessions, YouTube playlist ingestion pipelines, and OpenAI-powered speech pattern analysis.",
    architecture:
      "Next.js 15 App Router → Server Actions & API Routes → Speech & Transcript Analysis Pipeline + YouTube Ingestion Worker → Personalized Feedback & Drill Engine.",
    highlights: [
      "Real-time speech pattern and clarity analysis",
      "Automated YouTube playlist ingestion for communication case studies",
      "Personalized speaking drills and iterative feedback loops",
      "Clean, distraction-free dojo interface built with Tailwind CSS",
    ],
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "OpenAI API", "React"],
    canonicalPath: "content/field-reports/communication-coach-ai.mdx",
    relatedRepos: [],
    apps: ["web", "ai-pipeline"],
  },
  {
    slug: "distributed-task-queue",
    title: "KazeQueue — Distributed Task Engine",
    category: "systems",
    status: "completed",
    year: "2024–2025",
    tagline: "A lightweight distributed task queue and worker orchestrator built on Redis primitives.",
    description:
      "An experimental systems project exploring how distributed background job processing works under the hood. Implements producer-consumer queues, delayed scheduling, exponential backoff retries, dead-letter queues, and worker heartbeats using Redis and Node.js worker processes.",
    mission:
      "Understand distributed job orchestration by building a fault-tolerant producer-consumer queue from raw Redis primitives.",
    problem:
      "Treating job queues like BullMQ or Celery as magic black boxes hides critical failure modes: stalled workers, duplicate execution, poison pills, and backpressure.",
    solution:
      "Custom queue engine with atomic Redis operations, leased job locks, heartbeat monitoring, configurable retry policies, and multi-process worker pools.",
    architecture:
      "Producer SDK → Redis Lists/Sorted Sets (Delayed & Active Queues) → Worker Pool Processes → Heartbeat Monitor & Dead-Letter Queue.",
    highlights: [
      "Producer-consumer architecture with atomic job leasing",
      "Exponential backoff retries and dead-letter queue isolation",
      "Worker process supervision and stalled-job recovery",
      "Direct precursor to production queue patterns used in Zynon and LiveScope",
    ],
    stack: ["Node.js", "TypeScript", "Redis", "Worker Threads", "Docker"],
    canonicalPath: "content/experiments",
    relatedRepos: [],
    apps: ["queue-core", "worker-daemon"],
  },
];

const metadataMap: Record<
  string,
  Omit<EnrichedProject, keyof BasePortfolioProject>
> = {
  zynon: {
    japaneseTitle: "瑞音 ・ 共鳴の都",
    romaji: "Zui-on · Kyōmei no Miyako",
    taleType: "mythic",
    taleTypeLabel: "Mythic Tale · 伝承",
    act: "Act III · Kamiagata",
    region: "kamiagata",
    locationName: "Citadel of Zynon",
    mapCoords: { x: 54, y: 18 },
    stance: "wind",
    stanceLabel: "Wind Stance · Full-Stack & Cross-Platform",
    bannerImage: "/tsushima/tale-citadel.jpg",
    bookImage: "/1.png",
    haiku: [
      "Voices in the mist,",
      "Bound not by cold algorithms,",
      "True kinship awakens.",
    ],
    reward: {
      name: "Blade of Shared Identity",
      japanese: "共鳴の太刀",
      type: "Mythic Technique",
      effect: "Unifies Web, Mobile, and GraphQL realms under a single Turborepo strike.",
    },
    objectives: [
      "Forge a unified Turborepo stronghold housing Next.js web, React Native mobile, and NestJS GraphQL servers",
      "Establish type-safe treaties across client and server boundaries using GraphQL schemas and Prisma ORM",
      "Command real-time social flows, media pipelines, and background queues via Redis and BullMQ",
      "Consolidate six historical precursor repositories into one battle-hardened monorepo architecture",
    ],
    combatChallenges: [
      "Designing a scalable social graph capable of feeds, stories, comments, and direct messaging without N+1 bottlenecks",
      "Maintaining strict feature parity and shared TypeScript contracts across Next.js web and React Native mobile clients",
      "Orchestrating secure session management, rate limiting, and media upload pipelines at production scale",
      "Migrating from fragmented Express/MongoDB prototypes into a unified NestJS + PostgreSQL + Redis fortress",
    ],
    systemLayers: [
      {
        layer: "Vanguard Clients (apps/web & apps/mobile)",
        role: "Next.js Web Surface & React Native Mobile App",
        details: "Shared design tokens, Apollo/GraphQL client caching, optimistic UI updates for likes, comments, and stories.",
      },
      {
        layer: "Command Gate (apps/backend)",
        role: "NestJS GraphQL API & Modular Domain Resolvers",
        details: "Domain-driven modules for Auth, Profiles, Posts, Media, Social Graph, and Feeds with guard-level rate limiting.",
      },
      {
        layer: "Wind & Queue Conduit",
        role: "Redis Cache, Sessions & BullMQ Workers",
        details: "Handles feed fan-out, async notification dispatch, session revocation, and hot-path caching.",
      },
      {
        layer: "Iron Vault Persistence",
        role: "PostgreSQL + Prisma ORM (+ MongoDB heritage)",
        details: "Relational integrity for identity, follows, and content metadata, backed by containerized Docker & AWS deployment patterns.",
      },
    ],
    metrics: [
      { label: "Repositories Unified", value: "7 → 1", sub: "Consolidated into ZynonFinal" },
      { label: "Application Surfaces", value: "3 Apps", sub: "Web · Mobile · Backend" },
      { label: "Core Stack Technologies", value: "11+", sub: "TypeScript-first ecosystem" },
      { label: "Campaign Status", value: "Active", sub: "Flagship Social Platform" },
    ],
    githubUrl: "https://gitlab.com/UditAwasthi/zynonforeveryone",
  },

  livescope: {
    japaneseTitle: "生観 ・ 千里眼の陣",
    romaji: "Seikan · Senrigan no Jin",
    taleType: "mythic",
    taleTypeLabel: "Mythic Tale · 伝承",
    act: "Act III · Kamiagata",
    region: "kamiagata",
    locationName: "Observatory of LiveScope",
    mapCoords: { x: 36, y: 14 },
    stance: "moon",
    stanceLabel: "Moon Stance · AI & Autonomous Reliability",
    bannerImage: "/tsushima/tale-observatory.jpg",
    bookImage: "/2.png",
    haiku: [
      "Red embers of fault,",
      "Seen through the twin mirror's eye,",
      "Healed before the fall.",
    ],
    reward: {
      name: "Eye of the System Twin",
      japanese: "千里眼の護符",
      type: "Major Charm",
      effect: "Reconstructs incidents across time and verifies remediations in the isolated Fix Lab.",
    },
    objectives: [
      "Construct an event-sourced CQRS telemetry pipeline powered by Kafka and OpenTelemetry",
      "Maintain a continuously updated System Twin queryable at the present moment or any historical timestamp",
      "Evaluate candidate remediations inside an isolated Fix Lab before touching production infrastructure",
      "Enforce three strict trust planes (Data, Control, AI) with policy-gated execution and automatic rollback",
    ],
    combatChallenges: [
      "Preventing hallucinating AI agents from mutating production on unverified belief alone",
      "Correlating high-volume metrics, logs, traces, and deployment diffs under real-time incident pressure",
      "Structurally guaranteeing that destructive tools cannot exist in the AI execution registry",
      "Coordinating 8 specialized services across stream ingestion, anomaly detection, chaos simulation, and projection",
    ],
    systemLayers: [
      {
        layer: "Data Trust Plane (Ingestion & Kafka)",
        role: "Stream Engine, OpenTelemetry Collector & Kafka Bus",
        details: "Ingests untrusted raw telemetry streams, normalizes signals, and feeds the immutable event log.",
      },
      {
        layer: "Temporal Projection Plane",
        role: "Projection Engine & Time-Travel System Twin",
        details: "Materializes CQRS read views and maintains a queryable twin of system state across any timestamp.",
      },
      {
        layer: "Counterfactual Crucible (Fix Lab)",
        role: "Chaos Engine & Region Simulator",
        details: "Reproduces incident conditions and benchmarks candidate fixes in sandboxed simulations prior to execution.",
      },
      {
        layer: "Control & AI Trust Planes",
        role: "Evidence-Grounded AI + Deterministic Action Engine",
        details: "AI generates hypotheses citing concrete traces/metrics; Action Engine executes under policy with live verification and auto-rollback.",
      },
    ],
    metrics: [
      { label: "Specialized Services", value: "8 Apps", sub: "Turborepo microservices" },
      { label: "Security Architecture", value: "3 Planes", sub: "Data · Control · AI Trust" },
      { label: "Incident Loop", value: "4 Stages", sub: "Observe · Reproduce · Fix · Verify" },
      { label: "Standing LLM Creds", value: "Zero", sub: "Deterministic policy gate" },
    ],
    githubUrl: "https://gitlab.com/UditAwasthi/LiveScope",
  },

  kairos: {
    japaneseTitle: "時空 ・ 記憶の社",
    romaji: "Jikū · Kioku no Yashiro",
    taleType: "mythic",
    taleTypeLabel: "Mythic Tale · 伝承",
    act: "Act III · Kamiagata",
    region: "kamiagata",
    locationName: "Shrine of Eternal Memory",
    mapCoords: { x: 68, y: 24 },
    stance: "moon",
    stanceLabel: "Moon Stance · Semantic Memory & AI Recall",
    bannerImage: "/tsushima/tale-scrolls.jpg",
    bookImage: "/3.png",
    haiku: [
      "Fleeting thoughts captured,",
      "Whispered back in plain language,",
      "Time yields what was lost.",
    ],
    reward: {
      name: "Scroll of Total Recall",
      japanese: "回想の巻物",
      type: "Sacred Relic",
      effect: "Grants semantic search across voice, notes, images, and screen memory via pgvector.",
    },
    objectives: [
      "Enable multimodal capture of notes, files, images, and voice recordings from an Expo React Native client",
      "Embed and index personal knowledge inside PostgreSQL with pgvector for meaning-based retrieval",
      "Deliver natural-language Ask workflows that synthesize answers from captured personal context",
      "Gate Kairos Pro Recall entitlements through RevenueCat webhooks and Clerk authentication",
    ],
    combatChallenges: [
      "Making scattered multimodal captures (voice dumps, screenshots, notes) queryable by meaning rather than exact keywords",
      "Synchronizing mobile entitlement states reliably between RevenueCat webhooks and backend access guards",
      "Designing a Dockerized local stack that seamlessly runs PostgreSQL + pgvector, NestJS API, and web clients",
    ],
    systemLayers: [
      {
        layer: "Capture Vanguard (apps/mobile & apps/web)",
        role: "Expo React Native (`com.kairos.mobile`) & Next.js Web",
        details: "Instant capture flows for voice, images, files, and text with Clerk authentication and RevenueCat SDK.",
      },
      {
        layer: "Semantic Oracle (backend)",
        role: "NestJS API, Embeddings & Ask Pipeline",
        details: "Processes multimodal inputs, generates vector embeddings, and executes RAG queries over personal memory.",
      },
      {
        layer: "Vector Sanctum",
        role: "PostgreSQL + Prisma + pgvector",
        details: "Stores structured metadata alongside high-dimensional vector embeddings for fast similarity recall.",
      },
    ],
    metrics: [
      { label: "Capture Modalities", value: "4 Types", sub: "Notes · Files · Images · Voice" },
      { label: "Vector Engine", value: "pgvector", sub: "Semantic similarity recall" },
      { label: "Monetization", value: "RevenueCat", sub: "Pro Recall Entitlement" },
      { label: "Platform Surface", value: "3 Apps", sub: "Mobile · Web · Backend" },
    ],
    githubUrl: "https://github.com/UditAwasthi404/Kairos",
  },

  tinyredis: {
    japaneseTitle: "紅蓮 ・ 鉄心の炉",
    romaji: "Guren · Tesshin no Ro",
    taleType: "mythic",
    taleTypeLabel: "Mythic Tale · 伝承",
    act: "Act III · Kamiagata",
    region: "kamiagata",
    locationName: "The Iron Forge of TinyRedis",
    mapCoords: { x: 44, y: 28 },
    stance: "stone",
    stanceLabel: "Stone Stance · Rust Systems & Storage Engines",
    bannerImage: "/tsushima/tale-forge.jpg",
    bookImage: "/4.png",
    haiku: [
      "Forged in fearless Rust,",
      "Wire frames dance in memory,",
      "Not a byte is lost.",
    ],
    reward: {
      name: "Hammer of the Iron Cache",
      japanese: "鉄心の槌",
      type: "Katana Kit",
      effect: "Commands raw TCP sockets, RESP frames, AOF persistence, and primary-replica replication.",
    },
    objectives: [
      "Implement a Redis-inspired in-memory database and distributed cache from scratch in Rust using Tokio",
      "Build a custom RESP wire protocol parser and interactive CLI client across a 4-crate Cargo workspace",
      "Engineer snapshot + Append-Only File (AOF) persistence with deterministic crash recovery",
      "Support transactions (MULTI/EXEC/WATCH), pub/sub, Argon2 auth, replication, clustering primitives, and Prometheus/Grafana observability",
    ],
    combatChallenges: [
      "Owning the raw wire protocol (RESP) and concurrent storage engine without wrapping official Redis binaries",
      "Balancing lazy and active TTL expiration sampling with LRU/LFU memory eviction under strict byte ceilings",
      "Implementing optimistic locking (WATCH) and atomic command queues for MULTI/EXEC transactions in async Rust",
      "Streaming state changes across primary/replica nodes while exposing real-time Prometheus metrics",
    ],
    systemLayers: [
      {
        layer: "Protocol Edge (`tinyredis-protocol`)",
        role: "Zero-overhead RESP Codec & Frame Parser",
        details: "Serializes and deserializes RESP frames over async Tokio TCP streams.",
      },
      {
        layer: "Storage Core (`tinyredis-core`)",
        role: "In-Memory Data Structures, TTL & Eviction Engine",
        details: "Implements Strings, Lists, Sets, Hashes, Sorted Sets, LRU/LFU eviction, and MULTI/EXEC/WATCH transactions.",
      },
      {
        layer: "Server Daemon (`tinyredis-server`)",
        role: "Async TCP Server, AOF/Snapshot Persistence & Replication",
        details: "Handles client connections, Argon2 authentication, primary/replica sync, consistent-hash slots, and Prometheus `/metrics`.",
      },
      {
        layer: "Command Blade (`tinyredis-cli`)",
        role: "Interactive Terminal Client",
        details: "REPL interface for issuing commands, inspecting cluster health, and benchmarking throughput.",
      },
    ],
    metrics: [
      { label: "Cargo Workspace", value: "4 Crates", sub: "Core · Protocol · Server · CLI" },
      { label: "Data Structures", value: "5 Core", sub: "String · List · Set · Hash · ZSet" },
      { label: "Persistence", value: "RDB + AOF", sub: "Crash recovery built-in" },
      { label: "Observability", value: "Prometheus", sub: "Grafana Docker stack" },
    ],
    githubUrl: "https://gitlab.com/UditAwasthi/myRedis",
  },

  "uno-multiplayer": {
    japaneseTitle: "風陣 ・ 百戦の遊戯",
    romaji: "Fūjin · Hyakusen no Yūgi",
    taleType: "sensei",
    taleTypeLabel: "Sensei Tale · 師匠の譚",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Pavilion of Swift Turns",
    mapCoords: { x: 48, y: 46 },
    stance: "water",
    stanceLabel: "Water Stance · Event-Driven Microservices",
    bannerImage: "/tsushima/tale-duel.jpg",
    bookImage: "/5.png",
    haiku: [
      "Cards fly on the wind,",
      "Four services speak as one,",
      "Every turn stays true.",
    ],
    reward: {
      name: "Charm of the Four Winds",
      japanese: "四風の護符",
      type: "Major Charm",
      effect: "Harmonizes GraphQL, WebSockets, gRPC, Kafka, and Redis into a single real-time game loop.",
    },
    objectives: [
      "Architect a real-time multiplayer UNO game for iOS and Android where every backend technology solves a distinct domain problem",
      "Connect React Native clients via an Express API gateway with dual GraphQL HTTP and persistent WebSocket channels",
      "Split game, room, card, and notification domains into microservices communicating over gRPC",
      "Stream game lifecycle events over Kafka while maintaining sub-millisecond turn state and leaderboards in Redis",
    ],
    combatChallenges: [
      "Preventing race conditions during simultaneous card plays, UNO calls, and turn timeouts",
      "Keeping ephemeral real-time WebSocket broadcasts strictly aligned with durable PostgreSQL history via Kafka topics",
      "Designing clean gRPC service boundaries between Room Management, Card Rule Validation, and Game State",
    ],
    systemLayers: [
      {
        layer: "Mobile Arena (`mobile`)",
        role: "React Native iOS & Android Game Client",
        details: "Dual connection strategy: GraphQL for lobby/profile mutations and WebSockets for live table state.",
      },
      {
        layer: "Outer Gate (`gateway`)",
        role: "Express API Gateway, JWT Auth & Rate Limiter",
        details: "Authenticates players, enforces global rate limits, and routes GraphQL and WebSocket traffic.",
      },
      {
        layer: "Inner Dojo (`game`, `room`, `card`, `notification`)",
        role: "gRPC Domain Microservices",
        details: "High-speed binary RPC calls for deck shuffling, rule enforcement, room lifecycles, and push alerts.",
      },
      {
        layer: "Event & Memory Stream",
        role: "Kafka Event Bus + Redis Live State + PostgreSQL",
        details: "Kafka propagates `game.events`; Redis holds hot turn state & leaderboards; Postgres records match history.",
      },
    ],
    metrics: [
      { label: "Service Nodes", value: "6 Apps", sub: "Mobile + Gateway + 4 Services" },
      { label: "Protocols", value: "4 Types", sub: "GraphQL · WS · gRPC · Kafka" },
      { label: "State Engine", value: "Redis + PG", sub: "Hot state + durable ledger" },
      { label: "Target Platforms", value: "iOS & Android", sub: "Cross-platform React Native" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  pylotix: {
    japaneseTitle: "翔学 ・ 智恵の道場",
    romaji: "Shōgaku · Chie no Dōjō",
    taleType: "sensei",
    taleTypeLabel: "Sensei Tale · 師匠の譚",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Pylotix Grand Dojo",
    mapCoords: { x: 64, y: 42 },
    stance: "wind",
    stanceLabel: "Wind Stance · Multi-Surface Desktop, Mobile & 3D Web",
    bannerImage: "/tsushima/tale-pavilion.jpg",
    bookImage: "/6.png",
    haiku: [
      "Three realms of study,",
      "Desktop, hand, and glowing web,",
      "Knowledge takes to flight.",
    ],
    reward: {
      name: "Robes of the Polymath Scholar",
      japanese: "博学の装束",
      type: "Armor Dye",
      effect: "Extends AI-assisted learning across Electron 3D desktop, Expo mobile, and Next.js.",
    },
    objectives: [
      "Build an AI-powered learning ecosystem spanning Electron desktop, Expo React Native mobile, and Next.js web",
      "Integrate interactive 3D visualizations using React Three Fiber and Three.js inside desktop and web surfaces",
      "Deliver personalized learning workflows and intelligent study tools across four coordinated repositories",
    ],
    combatChallenges: [
      "Maintaining cohesive brand, motion language, and UX across Electron Forge desktop, Expo mobile, and Next.js",
      "Embedding performant Three.js / React Three Fiber 3D scenes inside an Electron desktop shell",
      "Designing offline-friendly mobile study companions that complement deep desktop sessions",
    ],
    systemLayers: [
      {
        layer: "Desktop Sanctum (`Pylotix`)",
        role: "Electron Forge + React + Vite + React Three Fiber",
        details: "Native desktop workspace featuring 3D interactive learning modules and distraction-free study flows.",
      },
      {
        layer: "Field Companion (`Pylotix-react-native` & `rnpylotix`)",
        role: "Expo / React Native Mobile Apps",
        details: "On-the-go review, habit streaks, and AI study prompts optimized for mobile gestures.",
      },
      {
        layer: "Public Gate (`PylotixWebsite`)",
        role: "Next.js + Three.js + Framer Motion Landing",
        details: "Cinematic 3D product showcase and onboarding portal.",
      },
    ],
    metrics: [
      { label: "Connected Repos", value: "4 Repos", sub: "Desktop · 2 Mobile · Web" },
      { label: "3D Graphics", value: "R3F / Three", sub: "Spatial learning UI" },
      { label: "Client Surfaces", value: "3 Platforms", sub: "Desktop · Mobile · Web" },
      { label: "Domain", value: "AI EdTech", sub: "Personalized workflows" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "feedrank-ai": {
    japaneseTitle: "選別 ・ 智略の天秤",
    romaji: "Senbetsu · Chiryaku no Tenbin",
    taleType: "sensei",
    taleTypeLabel: "Sensei Tale · 師匠の譚",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Hall of FeedRank Scales",
    mapCoords: { x: 34, y: 50 },
    stance: "moon",
    stanceLabel: "Moon Stance · ML Retrieval, Ranking & Explainability",
    bannerImage: "/tsushima/tale-observatory.jpg",
    bookImage: "/1.png",
    haiku: [
      "Ten thousand signals,",
      "Weighed upon the unseen scale,",
      "Order from the storm.",
    ],
    reward: {
      name: "Scales of NDCG Mastery",
      japanese: "天秤の護符",
      type: "Major Charm",
      effect: "Unlocks FAISS vector retrieval, LightGBM/XGBoost/Neural rankers, and SHAP explainability.",
    },
    objectives: [
      "Construct an end-to-end production-style recommendation pipeline from synthetic data generation to live UI serving",
      "Implement multi-stage candidate retrieval using FAISS vector indices, random baselines, and hybrid strategies",
      "Benchmark Random Forest, XGBoost, LightGBM, and PyTorch neural rankers on MAE, RMSE, Precision@K, Recall@K, and NDCG@K",
      "Expose SHAP feature-importance explanations and ranked feeds via FastAPI to an interactive React/Vite dashboard",
    ],
    combatChallenges: [
      "Moving beyond static Jupyter notebooks into a reproducible, Makefile-driven multi-stage ranking architecture",
      "Simulating realistic user scroll sessions, position bias, and engagement decay for training data fidelity",
      "Comparing latency vs. ranking quality across tree ensembles and neural rankers in real time",
    ],
    systemLayers: [
      {
        layer: "Simulation & Feature Forge",
        role: "Synthetic User Generator & Scroll Session Simulator",
        details: "Generates realistic user-item interaction logs and extracts behavioral & content features.",
      },
      {
        layer: "Candidate Retrieval Stage",
        role: "FAISS Vector Search & Hybrid Retrievers",
        details: "Narrows thousands of candidate posts down to high-recall subsets in milliseconds.",
      },
      {
        layer: "Ranking & Explainability Factory",
        role: "XGBoost · LightGBM · Random Forest · PyTorch + SHAP",
        details: "Scores candidates, evaluates NDCG@K / Precision@K, and computes per-prediction SHAP attributions.",
      },
      {
        layer: "Serving & Inspection Layer",
        role: "FastAPI (HTTP/WS) + React/Vite Dashboard",
        details: "Serves ranked feeds live and visualizes model benchmarks and feature weights.",
      },
    ],
    metrics: [
      { label: "Ranking Models", value: "4 Families", sub: "RF · XGB · LGBM · Neural" },
      { label: "Eval Metrics", value: "5 Benchmarks", sub: "NDCG@K · Precision@K · RMSE" },
      { label: "Retrieval Engine", value: "FAISS", sub: "Vector + Hybrid candidate stage" },
      { label: "Explainability", value: "SHAP", sub: "Per-item feature attribution" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "pgrkam-ai": {
    japaneseTitle: "導き ・ 民の羅針盤",
    romaji: "Michibiki · Tami no Rashinban",
    taleType: "sensei",
    taleTypeLabel: "Sensei Tale · 師匠の譚",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Shrine of the Three Tongues",
    mapCoords: { x: 56, y: 55 },
    stance: "moon",
    stanceLabel: "Moon Stance · Multilingual RAG & Anti-Hallucination",
    bannerImage: "/tsushima/tale-scrolls.jpg",
    bookImage: "/2.png",
    haiku: [
      "Three tongues speak as one,",
      "Grounded in verified truth,",
      "No false path is shown.",
    ],
    reward: {
      name: "Seal of Verified Truth (SIH1305)",
      japanese: "誠実の印",
      type: "Sacred Relic",
      effect: "Eliminates hallucinated URLs and grounds career guidance in English, Hindi, and Punjabi.",
    },
    objectives: [
      "Deliver Smart India Hackathon (SIH1305) multilingual AI career assistant for Punjab Ghar Ghar Rozgar (PGRKAM)",
      "Support English, Hindi, and Punjabi conversations with intent routing and profile-aware job recommendations",
      "Enforce strict RAG grounding over pgvector and seeded schemes with an anti-hallucination 'couldn't verify' path",
      "Guarantee zero invented links through a deterministic NavigationMap CTA system",
    ],
    combatChallenges: [
      "Preventing LLM hallucinations when citizens ask about high-stakes government employment schemes and eligibility",
      "Ensuring offline/demo resilience so keyword intent and text RAG still function even without external API keys",
      "Delivering explainable 'why this matches your profile' citations across three languages under hackathon deadlines",
    ],
    systemLayers: [
      {
        layer: "Multilingual Citizen Portal",
        role: "Next.js Web App (English · Hindi · Punjabi)",
        details: "Accessible chat interface, guest JWT mode, full profile onboarding, and explainable match cards.",
      },
      {
        layer: "Intent & Grounding Guard",
        role: "NestJS API + Deterministic NavigationMap + Redis Rate Limiter",
        details: "Classifies user intent, rate-limits abuse, and maps CTAs exclusively to verified portal routes.",
      },
      {
        layer: "Knowledge Vault",
        role: "Neon PostgreSQL + Prisma + pgvector",
        details: "Stores seeded PGRKAM jobs, government schemes, FAQs, and vector embeddings for grounded retrieval.",
      },
    ],
    metrics: [
      { label: "Languages", value: "3 Tongues", sub: "English · Hindi · Punjabi" },
      { label: "Hackathon", value: "SIH 1305", sub: "Smart India Hackathon MVP" },
      { label: "Hallucinated URLs", value: "0%", sub: "Deterministic NavigationMap" },
      { label: "RAG Engine", value: "pgvector", sub: "With offline text fallback" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "modular-auth": {
    japaneseTitle: "関所 ・ 鉄壁の門番",
    romaji: "Sekisho · Teppeki no Monban",
    taleType: "sensei",
    taleTypeLabel: "Sensei Tale · 師匠の譚",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Iron Gatehouse of Auth",
    mapCoords: { x: 42, y: 60 },
    stance: "stone",
    stanceLabel: "Stone Stance · Security Primitives & Clean Architecture",
    bannerImage: "/tsushima/tale-gatehouse.jpg",
    bookImage: "/3.png",
    haiku: [
      "Twin seals at the gate,",
      "Tokens rotate in shadow,",
      "None pass unverified.",
    ],
    reward: {
      name: "Key of the Iron Gatehouse",
      japanese: "関所の鍵",
      type: "Minor Charm",
      effect: "Drops clean service/repository JWT rotation, OAuth, and TOTP 2FA into any backend.",
    },
    objectives: [
      "Design a plug-in authentication engine separating business services from database repositories",
      "Support multi-identifier login (username or email), bcrypt hashing, and short-lived JWT access tokens",
      "Implement server-side refresh token rotation, multi-session tracking, and instant logout invalidation",
      "Integrate Passport Google OAuth and Speakeasy QR-based TOTP two-factor authentication",
    ],
    combatChallenges: [
      "Eliminating copy-pasted, insecure login routes across personal and product repositories",
      "Decoupling core security logic (`auth/services`) from persistence (`auth/repositories`) so Drizzle/Postgres or Mongoose can swap cleanly",
      "Handling refresh token reuse detection and multi-device session revocation safely",
    ],
    systemLayers: [
      {
        layer: "Public Bastion API",
        role: "Express Controllers & Security Middleware",
        details: "Exposes clean signup, login, OAuth callback, 2FA verification, and token refresh endpoints.",
      },
      {
        layer: "Core Security Engine (`auth/services`)",
        role: "Token Rotation, TOTP (Speakeasy) & Password Hashing",
        details: "Pure domain logic for JWT signing, refresh rotation, QR code generation, and credential validation.",
      },
      {
        layer: "Repository Abstraction (`auth/repositories`)",
        role: "Drizzle ORM + Neon PostgreSQL (and Mongoose heritage)",
        details: "Clean data-access contract persisting users, active device sessions, and rotated refresh tokens.",
      },
    ],
    metrics: [
      { label: "Auth Factors", value: "3 Modes", sub: "Password · Google OAuth · TOTP 2FA" },
      { label: "Architecture", value: "Clean Split", sub: "Services ↔ Repositories" },
      { label: "Session Safety", value: "Rotated", sub: "Refresh token rotation" },
      { label: "ORM Layer", value: "Drizzle", sub: "Neon PostgreSQL backed" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "border-sentinel-3d": {
    japaneseTitle: "烽火 ・ 国境の番人",
    romaji: "Noroshi · Kokkyō no Bannin",
    taleType: "sensei",
    taleTypeLabel: "Sensei Tale · 師匠の譚",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Sentinel Watchtower",
    mapCoords: { x: 26, y: 38 },
    stance: "wind",
    stanceLabel: "Wind Stance · 3D Spatial Visualization & CV Lineage",
    bannerImage: "/tsushima/tale-sentinel.jpg",
    bookImage: "/4.png",
    haiku: [
      "Watchfire on the ridge,",
      "Unseen footsteps in the dark,",
      "The border awakens.",
    ],
    reward: {
      name: "Torch of the Sentinel (TechExpo Finalist)",
      japanese: "烽火の誉れ",
      type: "Sacred Relic",
      effect: "Renders spatial intrusion risk in interactive 3D alongside YOLO computer-vision detection.",
    },
    objectives: [
      "Create an interactive 3D spatial visualization for border surveillance and intrusion-alert monitoring",
      "Complement the TechExpo Finalist YOLO computer-vision Border Intruder Alert System with a navigable 3D command view",
      "Ensure zero-latency local execution and demo-day reliability using Vite and Three.js",
    ],
    combatChallenges: [
      "Translating raw 2D camera detections and perimeter alerts into an intuitive 3D spatial terrain",
      "Keeping the dependency surface minimal and frame rates high for live exhibition demonstrations",
    ],
    systemLayers: [
      {
        layer: "3D Terrain Stage",
        role: "Three.js Scene Graph, Lighting & Camera Controls",
        details: "Renders watchtowers, perimeter zones, and spatial alert beacons in real-time WebGL.",
      },
      {
        layer: "Command HUD",
        role: "Vite SPA + Lucide Tactical Chrome",
        details: "Lightweight overlay for toggling surveillance zones, alert states, and camera perspectives.",
      },
    ],
    metrics: [
      { label: "Recognition", value: "Finalist", sub: "TechExpo Intrusion System lineage" },
      { label: "Engine", value: "Three.js", sub: "Real-time WebGL terrain" },
      { label: "CV Lineage", value: "YOLO", sub: "Real-time intrusion detection" },
      { label: "Bundler", value: "Vite", sub: "Instant demo-day boot" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  vibecode: {
    japaneseTitle: "心技 ・ 剣聖の書斎",
    romaji: "Shingi · Kensei no Shosai",
    taleType: "tales",
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Sanctuary of VibeCode",
    mapCoords: { x: 70, y: 50 },
    stance: "wind",
    stanceLabel: "Wind Stance · Spatial Developer Experience",
    bannerImage: "/tsushima/shrine-bamboo.jpg",
    bookImage: "/5.png",
    haiku: [
      "Ink flows on the screen,",
      "Motion breathes between the lines,",
      "Code becomes an art.",
    ],
    reward: {
      name: "Brush of the Spatial Scribe",
      japanese: "心技の筆",
      type: "Katana Kit",
      effect: "Fuses Monaco Editor with React Three Fiber 3D atmosphere and Drizzle persistence.",
    },
    objectives: [
      "Pair the Monaco code editor with Three.js / React Three Fiber ambient 3D scenes and Framer Motion choreography",
      "Persist workspace state and snippets using Drizzle ORM and PostgreSQL inside Next.js App Router",
      "Adopt React Compiler optimization and CVA design primitives for a tactile developer experience",
    ],
    combatChallenges: [
      "Blending 3D WebGL atmosphere and rich motion without degrading Monaco editor typing latency",
      "Structuring a full-stack Next.js editor shell that feels expressive rather than sterile",
    ],
    systemLayers: [
      {
        layer: "Editor Sanctum",
        role: "Monaco Editor + Framer Motion + CVA Tokens",
        details: "Full code editing capabilities wrapped in cinematic transitions and tactile UI chrome.",
      },
      {
        layer: "Ambient Realm",
        role: "React Three Fiber & Drei 3D Canvas",
        details: "Spatial background environments that respond to coding state.",
      },
      {
        layer: "Persistence Scroll",
        role: "Next.js Server Layer + Drizzle ORM",
        details: "Typed relational persistence for workspaces and code artifacts.",
      },
    ],
    metrics: [
      { label: "Editor Core", value: "Monaco", sub: "VS Code editing engine" },
      { label: "Spatial Layer", value: "Three.js", sub: "React Three Fiber + Drei" },
      { label: "Persistence", value: "Drizzle ORM", sub: "Typed database schema" },
      { label: "Compiler", value: "React 19", sub: "React Compiler enabled" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  skilltracker: {
    japaneseTitle: "修練 ・ 師弟の巻",
    romaji: "Shūren · Shitei no Maki",
    taleType: "tales",
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act I · Izuhara",
    region: "izuhara",
    locationName: "Temple of Early Mastery",
    mapCoords: { x: 46, y: 74 },
    stance: "wind",
    stanceLabel: "Wind Stance · Desktop Mentorship & Express API",
    bannerImage: "/tsushima/tale-pavilion.jpg",
    bookImage: "/6.png",
    haiku: [
      "Step by measured step,",
      "The apprentice charts the way,",
      "Mastery takes root.",
    ],
    reward: {
      name: "Amulet of the First Dojo",
      japanese: "修練の護符",
      type: "Minor Charm",
      effect: "Laid the foundation for Pylotix and Kairos through multi-surface desktop + API architecture.",
    },
    objectives: [
      "Unify courses, roadmaps, quizzes, productivity tools, and community inside a dedicated Electron desktop suite",
      "Build the companion ST__V01 Node.js/Express + MongoDB backend with Passport authentication and Cloudinary media",
      "Iterate across multiple desktop shell architectures prior to building Pylotix",
    ],
    combatChallenges: [
      "Coordinating multi-page desktop workflows (dashboard, roadmaps, quizzes, community) with a centralized REST API",
      "Managing user authentication, media uploads, and course completion state across desktop and server repos",
    ],
    systemLayers: [
      {
        layer: "Desktop Shell (`SkillTracker-electron`)",
        role: "Electron Main/Preload + Multi-View Learning UI",
        details: "Dedicated views for roadmaps, quizzes, productivity tracking, and learner profiles.",
      },
      {
        layer: "Mentorship API (`ST__V01`)",
        role: "Express + MongoDB + Passport + Cloudinary",
        details: "Domain controllers for auth, learning content, community threads, and course completion.",
      },
    ],
    metrics: [
      { label: "Repositories", value: "3 Repos", sub: "2 Desktop Shells + 1 API" },
      { label: "Backend", value: "Express/Mongo", sub: "Passport + Cloudinary" },
      { label: "Modules", value: "6 Flows", sub: "Courses · Roadmaps · Quizzes" },
      { label: "Era", value: "2024–2025", sub: "Precursor to Pylotix" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "spotify-clone": {
    japaneseTitle: "音色 ・ 琵琶法師の庵",
    romaji: "Neiro · Biwa Hōshi no Iori",
    taleType: "tales",
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act I · Izuhara",
    region: "izuhara",
    locationName: "Hermitage of Echoing Strings",
    mapCoords: { x: 32, y: 78 },
    stance: "water",
    stanceLabel: "Water Stance · Python Desktop & Media Pipelines",
    bannerImage: "/tsushima/tale-melody.jpg",
    bookImage: "/1.png",
    haiku: [
      "Songs carved into stone,",
      "No distant cloud required here,",
      "Pure sound in the night.",
    ],
    reward: {
      name: "Flute of the Wandering Bard",
      japanese: "琵琶の調",
      type: "Sacred Relic",
      effect: "Acquires, converts, and plays entire artist libraries offline with SQLite persistence.",
    },
    objectives: [
      "Craft a dark-mode Python desktop music player using CustomTkinter that mirrors Spotify's tactile feel",
      "Auto-scan local MP3 libraries, extract ID3 cover art, and build artist pages, custom playlists, and play history",
      "Automate single-track and full-artist YouTube-to-MP3 acquisition using yt-dlp and ffmpeg into SQLite",
    ],
    combatChallenges: [
      "Delivering a responsive, modern dark UI inside Python desktop tooling without web bloat",
      "Coordinating background yt-dlp/ffmpeg audio conversion pipelines with instant SQLite library indexing",
    ],
    systemLayers: [
      {
        layer: "Player Sanctuary (`main.py`)",
        role: "CustomTkinter Dark UI & Audio Playback Engine",
        details: "Transport controls, artist galleries, playlist management, and instant local search.",
      },
      {
        layer: "Acquisition Pipeline (`downloader_script.py`)",
        role: "yt-dlp + ffmpeg / ffprobe Media Converter",
        details: "Fetches tracks or full artist discographies, normalizes MP3 audio, and embeds thumbnails.",
      },
      {
        layer: "Local Ledger (`Spotify.db`)",
        role: "Zero-config SQLite Persistence",
        details: "Stores playlists, play history, artist metadata, and file paths completely offline.",
      },
    ],
    metrics: [
      { label: "Runtime", value: "100% Offline", sub: "Zero cloud dependency after sync" },
      { label: "Database", value: "SQLite", sub: "Self-contained Spotify.db" },
      { label: "Media Pipeline", value: "yt-dlp + ffmpeg", sub: "Automated MP3 & cover art" },
      { label: "UI Toolkit", value: "CustomTkinter", sub: "Native Python dark interface" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "stackoverflow-clone": {
    japaneseTitle: "問答 ・ 賢者の広場",
    romaji: "Mondō · Kenja no Hiroba",
    taleType: "tales",
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act I · Izuhara",
    region: "izuhara",
    locationName: "Courtyard of Ten Thousand Questions",
    mapCoords: { x: 62, y: 72 },
    stance: "water",
    stanceLabel: "Water Stance · Full-Stack Web & BaaS Modeling",
    bannerImage: "/tsushima/tale-scrolls.jpg",
    bookImage: "/2.png",
    haiku: [
      "A question posed clear,",
      "Scholars gather with their ink,",
      "Wisdom rises high.",
    ],
    reward: {
      name: "Scroll of Collective Wisdom",
      japanese: "問答の巻",
      type: "Minor Charm",
      effect: "Models questions, markdown answers, reputation voting, and search over Next.js and Appwrite.",
    },
    objectives: [
      "Rebuild the core Stack Overflow Q&A loop using Next.js App Router, TypeScript, and Appwrite",
      "Implement email/password authentication, markdown answer rendering, upvote/downvote tallying, and comments",
      "Craft a high-contrast developer UI using Tailwind CSS and Magic UI components with light/dark theming",
    ],
    combatChallenges: [
      "Designing Appwrite document collections and indexes to support fast question search and vote aggregation",
      "Cleanly separating client interactions from server-side Node SDK operations in Next.js",
    ],
    systemLayers: [
      {
        layer: "Scholar Interface",
        role: "Next.js App Router + Tailwind CSS + Magic UI",
        details: "Markdown editor, syntax-highlighted answers, vote controls, and theme switching.",
      },
      {
        layer: "Archive Backend",
        role: "Appwrite Auth, Document Collections & Indexes",
        details: "Manages user identities, questions, answers, comments, and reputation tallies.",
      },
    ],
    metrics: [
      { label: "Framework", value: "Next.js", sub: "App Router + TypeScript" },
      { label: "Backend Engine", value: "Appwrite", sub: "Auth + Document Collections" },
      { label: "Content Format", value: "Markdown", sub: "Rich code & answer rendering" },
      { label: "UI System", value: "Magic UI", sub: "Tailwind + theme support" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "yt-clone": {
    japaneseTitle: "映写 ・ 影絵の蔵",
    romaji: "Eisha · Kage-e no Kura",
    taleType: "tales",
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act I · Izuhara",
    region: "izuhara",
    locationName: "Vault of Moving Shadows",
    mapCoords: { x: 52, y: 84 },
    stance: "stone",
    stanceLabel: "Stone Stance · REST API & Media Backend Architecture",
    bannerImage: "/tsushima/tale-citadel.jpg",
    bookImage: "/3.png",
    haiku: [
      "Streams behind the screen,",
      "Routes and schemas stand in line,",
      "Order in the vault.",
    ],
    reward: {
      name: "Seal of the Media Vault",
      japanese: "影絵の印",
      type: "Minor Charm",
      effect: "Structures modular Express controllers, Mongoose schemas, and official YouTube Data API integrations.",
    },
    objectives: [
      "Structure a production-style Node.js and Express backend for a video-sharing platform using MongoDB and Mongoose",
      "Organize clean MVC boundaries across routes, controllers, auth middlewares, and utility layers",
      "Build a companion Google YouTube Data API (`@googleapis/youtube`) laboratory for live metadata and search ingestion",
    ],
    combatChallenges: [
      "Designing relational-style aggregations (channels, subscriptions, videos, comments) inside MongoDB/Mongoose",
      "Decoupling live Google YouTube API experimentation from the core platform database",
    ],
    systemLayers: [
      {
        layer: "API Router & Middleware",
        role: "Express Routes & Auth Guards",
        details: "Validates requests, enforces authentication, and dispatches to domain controllers.",
      },
      {
        layer: "Domain Controllers & Schemas",
        role: "Mongoose Models (`YtClone`)",
        details: "Models users, videos, playlists, likes, and comment threads.",
      },
      {
        layer: "External Ingestion Lab",
        role: "Google YouTube Data API (`Working_with_youtube_api`)",
        details: "Exercises official Google SDKs for live video search and channel metadata retrieval.",
      },
    ],
    metrics: [
      { label: "Repositories", value: "2 Repos", sub: "Core Backend + YT API Lab" },
      { label: "Pattern", value: "Modular MVC", sub: "Routes · Controllers · Models" },
      { label: "Persistence", value: "MongoDB", sub: "Mongoose ODM schemas" },
      { label: "Integration", value: "YouTube API", sub: "Official Google SDK" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  notelyte: {
    japaneseTitle: "墨跡 ・ 静寂の帳面",
    romaji: "Bokuseki · Seijaku no Chōmen",
    taleType: "tales",
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act I · Izuhara",
    region: "izuhara",
    locationName: "Quiet Ink Pavilion",
    mapCoords: { x: 38, y: 68 },
    stance: "wind",
    stanceLabel: "Wind Stance · Native Electron IPC & Packaging",
    bannerImage: "/tsushima/shrine-haiku.jpg",
    bookImage: "/4.png",
    haiku: [
      "Quiet wooden desk,",
      "Thoughts recorded without noise,",
      "Ink dries in the calm.",
    ],
    reward: {
      name: "Inkstone of Stillness",
      japanese: "静寂の硯",
      type: "Minor Charm",
      effect: "Masters Electron main/preload/renderer separation and cross-platform Forge packaging.",
    },
    objectives: [
      "Deliver a calm, distraction-free native desktop notebook using Electron, React, and Vite",
      "Enforce strict process isolation between Electron Main, secure Preload bridges, and the React Renderer",
      "Configure Electron Forge makers for distributable Windows, macOS, and Linux builds (Squirrel, zip, deb, rpm)",
    ],
    combatChallenges: [
      "Exposing file and storage capabilities safely across the Electron context-isolation boundary",
      "Configuring multi-target Vite build pipelines for main process, preload script, and React UI simultaneously",
    ],
    systemLayers: [
      {
        layer: "Renderer Scroll (`NoteBook.jsx`)",
        role: "React + Vite HMR Interface",
        details: "Fast, focused writing surface free from browser tab clutter.",
      },
      {
        layer: "Preload Bridge",
        role: "Context-Isolated IPC Conduit",
        details: "Safely bridges native desktop capabilities to the React UI.",
      },
      {
        layer: "Main Process & Forge Packager",
        role: "Electron Main + Squirrel/Deb/RPM Makers",
        details: "Manages native window lifecycle and packages distributable binaries.",
      },
    ],
    metrics: [
      { label: "Process Model", value: "3-Tier IPC", sub: "Main · Preload · Renderer" },
      { label: "Build Targets", value: "4 Formats", sub: "Squirrel · ZIP · DEB · RPM" },
      { label: "UI Engine", value: "React + Vite", sub: "Instant HMR desktop loop" },
      { label: "Category", value: "Desktop App", sub: "Native notebook" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "todo-desktop": {
    japaneseTitle: "初陣 ・ 一歩の誓い",
    romaji: "Uijin · Ippo no Chikai",
    taleType: "tales",
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act I · Izuhara",
    region: "izuhara",
    locationName: "First Training Grounds",
    mapCoords: { x: 48, y: 90 },
    stance: "stone",
    stanceLabel: "Stone Stance · Pure Electron Fundamentals",
    bannerImage: "/tsushima/shrine-bamboo.jpg",
    bookImage: "/5.png",
    haiku: [
      "Before the great war,",
      "A single wooden sword swings,",
      "Every master starts.",
    ],
    reward: {
      name: "Wooden Bokken of First Resolve",
      japanese: "初陣の木刀",
      type: "Katana Kit",
      effect: "Proves fundamental mastery of BrowserWindow, preload bridges, and zero-framework DOM state.",
    },
    objectives: [
      "Master the foundational Electron lifecycle (`main.js`, `preload.js`, `index.html`) without framework abstractions",
      "Ship a complete, self-contained desktop task manager that paved the path for Notelyte, SkillTracker, and Pylotix",
    ],
    combatChallenges: [
      "Understanding raw BrowserWindow creation, IPC wiring, and renderer state management before adopting React/Vite templates",
    ],
    systemLayers: [
      {
        layer: "Native Window (`main.js` & `preload.js`)",
        role: "Electron Process & Bridge",
        details: "Boots the native desktop shell and manages window lifecycle.",
      },
      {
        layer: "Zero-Framework UI (`index.html` & `script.js`)",
        role: "Pure HTML/CSS/JS Renderer",
        details: "Direct DOM state manipulation for task creation, completion, and filtering.",
      },
    ],
    metrics: [
      { label: "Frameworks Used", value: "Zero", sub: "Pure HTML · CSS · JS + Electron" },
      { label: "Lineage", value: "Origin #1", sub: "Led to 3 larger desktop suites" },
      { label: "Footprint", value: "Minimal", sub: "Fast native window boot" },
      { label: "Status", value: "Completed", sub: "Foundational milestone" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "the-archive": {
    japaneseTitle: "対馬録 ・ 亡霊の年代記",
    romaji: "Tsushima-roku · Bōrei no Nendaiki",
    taleType: "mythic",
    taleTypeLabel: "Mythic Tale · 伝承",
    act: "Act III · Kamiagata",
    region: "kamiagata",
    locationName: "Sanctuary of the Ghost",
    mapCoords: { x: 50, y: 8 },
    stance: "wind",
    stanceLabel: "Wind Stance · Cinematic WebGL & Editorial Craft",
    bannerImage: "/tsushima/hero-tsushima.jpg",
    bookImage: "/6.png",
    haiku: [
      "Leaves fall on the scroll,",
      "Every system told in ink,",
      "The Ghost walks the code.",
    ],
    reward: {
      name: "Armor of the Ghost Architect",
      japanese: "冥人の鎧",
      type: "Armor Dye",
      effect: "Transforms a developer portfolio into a living Ghost of Tsushima world with 3D shrines, Kurosawa mode, and Guiding Wind.",
    },
    objectives: [
      "Craft a monumental, multi-page Ghost of Tsushima inspired developer world that rejects generic portfolio templates",
      "Unify 3D React Three Fiber environments, custom Web Audio procedural soundscapes, Kurosawa black-and-white cinema mode, and Guiding Wind particles",
      "Integrate live GitHub, LeetCode, and competitive programming records alongside deep architectural scrolls for every project",
    ],
    combatChallenges: [
      "Balancing rich 3D WebGL scenes, particle wind physics, and sumi-e artwork with fast Next.js 16 static/dynamic rendering",
      "Giving 16+ engineering projects dedicated, spacious, museum-grade case study pages with authentic samurai narrative framing",
    ],
    systemLayers: [
      {
        layer: "3D Sanctuary & Guiding Wind",
        role: "React Three Fiber + HTML5 Canvas Wind & Leaf Physics",
        details: "Interactive 3D Torii shrine, swaying pampas grass, katana monument, and directional particle wind across all routes.",
      },
      {
        layer: "Kurosawa & Audio Engine",
        role: "CSS Film Grain Filter + Web Audio API Synthesizer",
        details: "Instant 1950s Akira Kurosawa monochrome cinema toggle and procedural taiko/shakuhachi/wind sound effects.",
      },
      {
        layer: "Chronicle & Tale Router",
        role: "Next.js 16 App Router + TypeScript + MDX + Live APIs",
        details: "Dedicated routes for Map, Tales, Mythic Quests, Stances, Gear, Shrines, Chronicles, and War Council.",
      },
    ],
    metrics: [
      { label: "Total Pages", value: "25+ Routes", sub: "Every project + 9 world hubs" },
      { label: "Visual Modes", value: "2 Cinema", sub: "Samurai Color & Kurosawa B&W" },
      { label: "Custom Assets", value: "20+ Artworks", sub: "Sumi-e scrolls & 3D scenes" },
      { label: "Engine", value: "Next.js 16", sub: "React 19 + Three.js + Tailwind 4" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  agentos: {
    japaneseTitle: "機神 ・ 自律の城",
    romaji: "Kishin · Jiritsu no Shiro",
    taleType: "mythic",
    taleTypeLabel: "Mythic Tale · 伝承",
    act: "Act III · Kamiagata",
    region: "kamiagata",
    locationName: "Citadel of AgentOS",
    mapCoords: { x: 60, y: 12 },
    stance: "moon",
    stanceLabel: "Moon Stance · Agentic Runtime & Tool Isolation",
    bannerImage: "/tsushima/tale-observatory.jpg",
    bookImage: "/5.png",
    haiku: [
      "Bots speak across night,",
      "Approvals gate every strike,",
      "Memory holds true.",
    ],
    reward: {
      name: "Seal of the Turn Gateway",
      japanese: "機神の印",
      type: "Mythic Technique",
      effect: "Orchestrates multi-agent turns with scoped memory, peer messaging, and Docker tool sandboxes.",
    },
    objectives: [
      "Build a WebSocket turn gateway for durable multi-step agent loops",
      "Provide LLM provider adapters with scoped memory and human approval gates",
      "Enable peer messaging between bots and Docker-backed browser tools",
      "Ship an Electron desktop client backed by PostgreSQL, Redis, and MinIO",
    ],
    combatChallenges: [
      "Keeping agent turns durable across reconnects without losing approval state",
      "Isolating browser and system tools so agents cannot escape their sandbox",
      "Scoping memory so peer bots share context without leaking private sessions",
    ],
    systemLayers: [
      {
        layer: "Turn Gateway",
        role: "WebSocket orchestration & approval gates",
        details: "Coordinates multi-step agent loops with human-in-the-loop checkpoints.",
      },
      {
        layer: "Provider & Memory Plane",
        role: "LLM adapters + scoped memory",
        details: "Routes model calls and keeps session memory partitioned per agent and task.",
      },
      {
        layer: "Tool Sandboxes",
        role: "Docker / Playwright browser tools",
        details: "Runs untrusted tool actions in isolated containers.",
      },
      {
        layer: "Desktop Citadel",
        role: "Electron + Postgres / Redis / MinIO",
        details: "Local-first client and persistence for runtime state and artifacts.",
      },
    ],
    metrics: [
      { label: "Runtime Surfaces", value: "3 Layers", sub: "Gateway · Tools · Desktop" },
      { label: "AI Stack", value: "Vercel AI SDK", sub: "Provider adapters" },
      { label: "Isolation", value: "Docker", sub: "Playwright tool sandboxes" },
      { label: "Status", value: "Active", sub: "Self-hosted agent runtime" },
    ],
    githubUrl: "https://github.com/UditAwasthi404/DeadLettersBot",
  },

  shelfsense: {
    japaneseTitle: "棚守 ・ 監視の目",
    romaji: "Tanamori · Kanshi no Me",
    taleType: "sensei",
    taleTypeLabel: "Sensei Tale · 師匠の譚",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Watchtower of ShelfSense",
    mapCoords: { x: 40, y: 40 },
    stance: "wind",
    stanceLabel: "Wind Stance · Computer Vision & Live Ops",
    bannerImage: "/tsushima/tale-sentinel.jpg",
    bookImage: "/6.png",
    haiku: [
      "Shelves hold their order,",
      "Eyes of YOLO catch the drift,",
      "Dashboards awaken.",
    ],
    reward: {
      name: "Torch of Planogram Truth",
      japanese: "棚守の灯",
      type: "Major Charm",
      effect: "Audits retail shelves against planograms with YOLOv8 and streams live SSE alerts.",
    },
    objectives: [
      "Detect shelf products with YOLOv8 and OpenCV",
      "Compare live shelf state against planogram intent",
      "Stream compliance updates through a FastAPI + SSE dashboard",
    ],
    combatChallenges: [
      "Handling occlusion and lighting variance on retail shelves",
      "Keeping detection-to-dashboard latency low enough for live audits",
    ],
    systemLayers: [
      {
        layer: "Vision Blade",
        role: "YOLOv8 + OpenCV",
        details: "Detects products and compares against planogram layout.",
      },
      {
        layer: "Live Command HUD",
        role: "FastAPI + SSE",
        details: "Streams compliance events to operators in real time.",
      },
    ],
    metrics: [
      { label: "Hackathon", value: "Everseen CV", sub: "E-Cell IIT Bombay" },
      { label: "Detector", value: "YOLOv8", sub: "OpenCV planogram audit" },
      { label: "Dashboard", value: "FastAPI SSE", sub: "Live compliance feed" },
      { label: "Team", value: "2", sub: "Completed campaign" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "communication-coach-ai": {
    japaneseTitle: "言霊 ・ 弁論の道場",
    romaji: "Kotodama · Benron no Dōjō",
    taleType: "sensei",
    taleTypeLabel: "Sensei Tale · 師匠の譚",
    act: "Act II · Toyotama",
    region: "toyotama",
    locationName: "Dojo of the Spoken Word",
    mapCoords: { x: 58, y: 36 },
    stance: "moon",
    stanceLabel: "Moon Stance · AI Speech Coaching & Media Ingestion",
    bannerImage: "/tsushima/tale-melody.jpg",
    bookImage: "/1.png",
    haiku: [
      "Words sharp as a blade,",
      "Polished in the quiet hall,",
      "Spoken without fear.",
    ],
    reward: {
      name: "Charm of Resonant Voice",
      japanese: "言霊の護符",
      type: "Major Charm",
      effect: "Analyzes speech cadence and ingests YouTube playlists into personalized coaching drills.",
    },
    objectives: [
      "Build an AI-powered communication coaching platform using Next.js 15 App Router and OpenAI",
      "Analyze speech patterns, filler density, and rhetorical structure to generate actionable feedback loops",
      "Ingest YouTube playlists to turn real talks and interviews into interactive communication case studies",
    ],
    combatChallenges: [
      "Structuring low-latency feedback loops between client practice sessions and server-side LLM evaluation",
      "Extracting clean transcripts and coaching rubrics from arbitrary YouTube playlist streams",
    ],
    systemLayers: [
      {
        layer: "Practice Dojo UI",
        role: "Next.js 15 Client & Server Components",
        details: "Interactive speaking sessions, rubric scorecards, and progress tracking.",
      },
      {
        layer: "Speech & Playlist Analyzer",
        role: "OpenAI API + YouTube Ingestion Pipeline",
        details: "Evaluates transcripts against communication frameworks and generates tailored practice prompts.",
      },
    ],
    metrics: [
      { label: "Framework", value: "Next.js 15", sub: "App Router architecture" },
      { label: "AI Engine", value: "OpenAI", sub: "Speech & transcript analysis" },
      { label: "Ingestion", value: "YouTube", sub: "Automated playlist pipeline" },
      { label: "Status", value: "Active", sub: "Field Report documented" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },

  "distributed-task-queue": {
    japaneseTitle: "疾風 ・ 任務の陣列",
    romaji: "Shippū · Ninmu no Jinretsu",
    taleType: "tales",
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act I · Izuhara",
    region: "izuhara",
    locationName: "Outpost of Relay Riders",
    mapCoords: { x: 28, y: 64 },
    stance: "stone",
    stanceLabel: "Stone Stance · Distributed Workers & Redis Locks",
    bannerImage: "/tsushima/tale-forge.jpg",
    bookImage: "/2.png",
    haiku: [
      "Messengers ride fast,",
      "If one falls along the road,",
      "Another carries on.",
    ],
    reward: {
      name: "Seal of Unbroken Dispatch",
      japanese: "疾風の印",
      type: "Minor Charm",
      effect: "Ensures producer-consumer job delivery with Redis locks, retries, and dead-letter isolation.",
    },
    objectives: [
      "Build a lightweight distributed task queue from scratch using Redis and multi-process Node.js workers",
      "Implement atomic job leasing, worker heartbeats, exponential backoff retries, and dead-letter queues",
    ],
    combatChallenges: [
      "Preventing double execution when multiple worker processes compete for the same queued task",
      "Recovering orphaned jobs when a worker process crashes mid-execution",
    ],
    systemLayers: [
      {
        layer: "Producer Dispatch",
        role: "Task Enqueue SDK",
        details: "Serializes payloads, assigns priorities/TTL, and pushes into Redis structures.",
      },
      {
        layer: "Worker Cavalry",
        role: "Multi-Process Node.js Consumers",
        details: "Polls queues atomically, maintains lease heartbeats, and routes failures to dead-letter queues.",
      },
    ],
    metrics: [
      { label: "Broker", value: "Redis", sub: "Atomic queue primitives" },
      { label: "Pattern", value: "Producer/Worker", sub: "Distributed multi-process" },
      { label: "Resilience", value: "DLQ + Retry", sub: "Exponential backoff" },
      { label: "Role", value: "Systems Lab", sub: "Foundation for Zynon queues" },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  },
};

const combinedBaseProjects: BasePortfolioProject[] = [
  ...data.projects,
  ...extraProjects,
];

export const allProjects: EnrichedProject[] = combinedBaseProjects.map((p, idx) => {
  const meta = metadataMap[p.slug] ?? {
    japaneseTitle: "武芸 ・ 秘伝の巻",
    romaji: "Bugei · Hiden no Maki",
    taleType: "tales" as TaleCategory,
    taleTypeLabel: "Tale of Tsushima · 浮世草子",
    act: "Act I · Izuhara" as const,
    region: "izuhara" as IslandRegion,
    locationName: p.title,
    mapCoords: { x: 30 + (idx * 7) % 45, y: 30 + (idx * 11) % 55 },
    stance: "stone" as StanceType,
    stanceLabel: "Stone Stance · Systems Engineering",
    bannerImage: "/tsushima/tale-citadel.jpg",
    bookImage: `/${(idx % 6) + 1}.png`,
    haiku: [
      "Code written in night,",
      "Systems tempered by the wind,",
      "Built to stand the storm.",
    ] as [string, string, string],
    reward: {
      name: `Scroll of ${p.title}`,
      japanese: "秘伝の巻",
      type: "Sacred Relic" as const,
      effect: p.tagline,
    },
    objectives: p.highlights || [p.mission],
    combatChallenges: [p.problem],
    systemLayers: [
      {
        layer: "Core Architecture",
        role: p.stack.slice(0, 3).join(" · "),
        details: p.architecture,
      },
    ],
    metrics: [
      { label: "Year", value: p.year, sub: p.status },
      { label: "Stack Size", value: `${p.stack.length} Tools`, sub: p.category },
    ],
    githubUrl: "https://github.com/UditAwasthi404",
  };

  return {
    ...p,
    ...meta,
  };
});

export type PortfolioProject = EnrichedProject;

export const featuredSlugs = [
  "zynon",
  "agentos",
  "livescope",
  "kairos",
  "tinyredis",
  "shelfsense",
  "feedrank-ai",
  "uno-multiplayer",
] as const;

export function getFeaturedProjects(): EnrichedProject[] {
  return featuredSlugs
    .map((slug) => allProjects.find((p) => p.slug === slug))
    .filter(Boolean) as EnrichedProject[];
}

export function getMythicProjects(): EnrichedProject[] {
  return allProjects.filter((p) => p.taleType === "mythic");
}

export function getProjectsByRegion(region: IslandRegion): EnrichedProject[] {
  return allProjects.filter((p) => p.region === region);
}

export function getProjectsByStance(stance: StanceType): EnrichedProject[] {
  return allProjects.filter((p) => p.stance === stance);
}

export function getProject(slug: string): EnrichedProject | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: EnrichedProject;
  next: EnrichedProject;
} {
  const idx = allProjects.findIndex((p) => p.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev = allProjects[(safeIdx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(safeIdx + 1) % allProjects.length];
  return { prev, next };
}
