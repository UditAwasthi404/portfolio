import type { StanceType } from "./projects";

export interface StanceDiscipline {
  id: StanceType;
  name: string;
  japanese: string;
  romaji: string;
  subtitle: string;
  counterTarget: string;
  philosophy: string;
  accent: string;
  banner: string;
  techniques: {
    name: string;
    japanese: string;
    mastery: string;
    description: string;
    tools: string[];
  }[];
}

export const fourStances: StanceDiscipline[] = [
  {
    id: "stone",
    name: "Stone Stance",
    japanese: "岩の型",
    romaji: "Iwa no Kata",
    subtitle: "Systems Engineering, Rust & Core Infrastructure",
    counterTarget: "Effective against Latency, Memory Leaks & Fragile Foundations",
    philosophy:
      "Unshakeable as the cliffs of Tsushima. Before any interface or AI agent can stand, the wire protocol, storage engine, and security gatehouse must be forged with zero compromise.",
    accent: "#e2b857",
    banner: "/tsushima/tale-forge.jpg",
    techniques: [
      {
        name: "Piercing Protocol Strike",
        japanese: "通信貫き",
        mastery: "Mastered · TinyRedis",
        description:
          "Implementing raw TCP servers, custom RESP wire codecs, and async Tokio runtimes in Rust without black-box wrappers.",
        tools: ["Rust", "Tokio", "RESP", "TCP Sockets", "Cargo Workspaces"],
      },
      {
        name: "Immortal Persistence Guard",
        japanese: "不滅の蔵",
        mastery: "Mastered · TinyRedis & Modular Auth",
        description:
          "Combining snapshot + Append-Only File (AOF) crash recovery, LRU/LFU eviction, and relational PostgreSQL schemas via Prisma and Drizzle ORM.",
        tools: ["PostgreSQL", "Prisma", "Drizzle ORM", "Redis", "SQLite", "MongoDB"],
      },
      {
        name: "Iron Gatehouse Seal",
        japanese: "鉄壁の関",
        mastery: "Mastered · Modular Auth Engine",
        description:
          "Service-repository clean architecture for authentication: Argon2/bcrypt hashing, rotated refresh tokens, Google OAuth, and Speakeasy TOTP 2FA.",
        tools: ["JWT Rotation", "Argon2", "bcrypt", "TOTP 2FA", "Passport", "Clerk"],
      },
      {
        name: "Container & Siege Fortification",
        japanese: "陣城構築",
        mastery: "Mastered · LiveScope & Zynon",
        description:
          "Reproducible multi-service deployments with Docker Compose, Prometheus metrics scraping, Grafana dashboards, and Turborepo workspaces.",
        tools: ["Docker", "Prometheus", "Grafana", "Turborepo", "AWS", "Linux"],
      },
    ],
  },
  {
    id: "water",
    name: "Water Stance",
    japanese: "水の型",
    romaji: "Mizu no Kata",
    subtitle: "Distributed Streams, Event Pipelines & Realtime APIs",
    counterTarget: "Effective against Traffic Surges, Race Conditions & Stale State",
    philosophy:
      "Flowing and relentless. Events stream through Kafka, state ripples across WebSockets, and microservices converse over gRPC without blocking the blade.",
    accent: "#5ec2d6",
    banner: "/tsushima/tale-duel.jpg",
    techniques: [
      {
        name: "Flowing Event Torrent",
        japanese: "流水の陣",
        mastery: "Mastered · LiveScope & UNO Multiplayer",
        description:
          "Event-sourced CQRS pipelines and Kafka topic choreography that keep real-time fan-out and durable databases in strict alignment.",
        tools: ["Kafka", "CQRS", "Event Sourcing", "BullMQ", "OpenTelemetry"],
      },
      {
        name: "Twin-Channel Barrage",
        japanese: "双竜の撃",
        mastery: "Mastered · Zynon & UNO Multiplayer",
        description:
          "Pairing GraphQL schemas for rich domain queries with persistent WebSockets and gRPC binary inter-service calls.",
        tools: ["GraphQL", "NestJS", "gRPC", "WebSockets", "Express", "FastAPI"],
      },
      {
        name: "Whirlpool Pub/Sub Sync",
        japanese: "渦潮の響",
        mastery: "Mastered · UNO Multiplayer & KazeQueue",
        description:
          "Sub-millisecond room state, live leaderboards, distributed job locks, and rate limiting backed by Redis primitives.",
        tools: ["Redis Pub/Sub", "Distributed Locks", "Rate Limiting", "Worker Queues"],
      },
    ],
  },
  {
    id: "wind",
    name: "Wind Stance",
    japanese: "風の型",
    romaji: "Kaze no Kata",
    subtitle: "Full-Stack Product Surfaces, Mobile, Desktop & 3D Web",
    counterTarget: "Effective against Fragmented UX, Sterile Interfaces & Platform Silos",
    philosophy:
      "Swift and omnipresent. Meeting users wherever they stand — across Next.js web, Expo/React Native mobile, Electron desktop shells, and spatial Three.js worlds.",
    accent: "#d9534f",
    banner: "/tsushima/hero-tsushima.jpg",
    techniques: [
      {
        name: "Gale of Three Realms",
        japanese: "三界の疾風",
        mastery: "Mastered · Zynon, Kairos & Pylotix",
        description:
          "Shipping unified product ecosystems across Next.js App Router web apps, React Native / Expo mobile clients, and Electron desktop suites.",
        tools: ["Next.js 16", "React 19", "React Native", "Expo", "Electron Forge", "TypeScript"],
      },
      {
        name: "Spatial Horizon Slash",
        japanese: "空域の太刀",
        mastery: "Mastered · Border Sentinel 3D, VibeCode & The Archive",
        description:
          "Crafting atmospheric 3D scenes, shaders, and interactive environments with Three.js, React Three Fiber, Drei, and Framer Motion.",
        tools: ["Three.js", "React Three Fiber", "Drei", "Framer Motion", "Tailwind CSS 4", "Monaco"],
      },
      {
        name: "Silent IPC Bridge",
        japanese: "隠密の橋",
        mastery: "Mastered · Notelyte, Pylotix & Spotify Clone",
        description:
          "Context-isolated Electron main/preload/renderer architectures and native Python desktop media pipelines.",
        tools: ["Electron IPC", "Vite", "CustomTkinter", "yt-dlp", "ffmpeg"],
      },
    ],
  },
  {
    id: "moon",
    name: "Moon Stance",
    japanese: "月の型",
    romaji: "Tsuki no Kata",
    subtitle: "AI Systems, Vector Recall, ML Ranking & Autonomous Reliability",
    counterTarget: "Effective against Hallucinations, Information Overload & Blind Incidents",
    philosophy:
      "Luminous in the darkest night. Grounding intelligence in hard evidence — vector embeddings, explainable ML rankers, counterfactual Fix Labs, and zero-hallucination RAG.",
    accent: "#c8a2ff",
    banner: "/tsushima/tale-observatory.jpg",
    techniques: [
      {
        name: "System Twin Clairvoyance",
        japanese: "千里眼の月",
        mastery: "Mastered · LiveScope",
        description:
          "Evidence-grounded AI incident diagnosis that cites concrete traces/metrics, tests fixes in a sandboxed Fix Lab, and enforces policy-gated execution with auto-rollback.",
        tools: ["System Twin", "Fix Lab", "Policy Engine", "Anomaly Detection", "Chaos Sim"],
      },
      {
        name: "Semantic Memory Recall",
        japanese: "記憶の月影",
        mastery: "Mastered · Kairos & PGRKAM AI",
        description:
          "Multimodal embeddings and multilingual (EN/HI/PA) Retrieval-Augmented Generation over PostgreSQL pgvector with deterministic anti-hallucination fallbacks.",
        tools: ["pgvector", "OpenAI API", "Multimodal RAG", "Intent Routing", "Citations"],
      },
      {
        name: "Ten-Thousand Signal Scale",
        japanese: "万象の天秤",
        mastery: "Mastered · FeedRankAI",
        description:
          "Two-stage recommendation engine combining FAISS candidate retrieval with XGBoost, LightGBM, Random Forest, and PyTorch neural rankers evaluated on NDCG@K and SHAP.",
        tools: ["Python", "FAISS", "XGBoost", "LightGBM", "PyTorch", "scikit-learn", "SHAP"],
      },
    ],
  },
];

export interface ArmorSet {
  id: string;
  name: string;
  japanese: string;
  role: string;
  tier: "Mythic Armor" | "Clan Armor" | "Ronin Attire";
  description: string;
  perks: string[];
  linkedProjectSlug: string;
  linkedProjectTitle: string;
}

export const ghostArmorSets: ArmorSet[] = [
  {
    id: "ghost-architect",
    name: "Armor of the Ghost Architect",
    japanese: "冥人棟梁の鎧",
    role: "Monorepo & Full-Stack Command",
    tier: "Mythic Armor",
    description:
      "Forged across seven iterations of Zynon and tempered in LiveScope. Designed for engineers who move fluidly from database locks and Kafka streams to mobile gestures and 3D shaders.",
    perks: [
      "Reduces context-switching penalty between Web (Next.js), Mobile (React Native), and Backend (NestJS/Rust) by 100%",
      "Turborepo shared type definitions automatically guard against cross-boundary breaking changes",
      "Grants Guiding Wind navigation across complex multi-service repositories",
    ],
    linkedProjectSlug: "zynon",
    linkedProjectTitle: "Zynon",
  },
  {
    id: "senrigan-warden",
    name: "Warden Robes of the System Twin",
    japanese: "千里眼守護の装束",
    role: "Autonomous Reliability & Observability",
    tier: "Mythic Armor",
    description:
      "Worn inside the Observatory of LiveScope. Separates untrusted telemetry from control policies and refuses to let AI agents hold standing production credentials.",
    perks: [
      "Reconstructs system state at any historical timestamp via event-sourced CQRS projections",
      "Evaluates candidate remediations inside an isolated Fix Lab before production execution",
      "Automatically triggers rollback if post-remediation live telemetry fails verification",
    ],
    linkedProjectSlug: "livescope",
    linkedProjectTitle: "LiveScope",
  },
  {
    id: "iron-forge-plate",
    name: "Crimson Plate of the Iron Forge",
    japanese: "紅蓮鉄心の具足",
    role: "Systems Programming & Wire Protocols",
    tier: "Clan Armor",
    description:
      "Hammered in pure Rust inside the TinyRedis workspace. Built to withstand raw TCP concurrency, memory pressure, and sudden process crashes.",
    perks: [
      "Parses RESP wire frames over async Tokio sockets with zero runtime garbage collection",
      "Combines RDB snapshots and Append-Only File (AOF) logs for deterministic crash recovery",
      "Exposes real-time Prometheus metrics and primary-replica replication streams",
    ],
    linkedProjectSlug: "tinyredis",
    linkedProjectTitle: "TinyRedis",
  },
  {
    id: "scholar-traveler",
    name: "Traveler's Attire of Eternal Recall",
    japanese: "時空旅人の装束",
    role: "AI Memory, RAG & EdTech",
    tier: "Ronin Attire",
    description:
      "Crafted across Kairos, Pylotix, and PGRKAM AI. Captures fleeting notes, voice recordings, and multilingual knowledge so nothing learned is ever lost.",
    perks: [
      "Indexes voice, images, files, and notes into pgvector for natural-language recall",
      "Speaks English, Hindi, and Punjabi with zero-hallucination verified citations",
      "Synchronizes desktop 3D learning environments with mobile Expo companions",
    ],
    linkedProjectSlug: "kairos",
    linkedProjectTitle: "Kairos",
  },
];

export interface SacredCharm {
  name: string;
  japanese: string;
  slot: "Major Charm · 護符" | "Minor Charm · 小護符";
  domain: string;
  effect: string;
  sourceProject: string;
}

export const sacredCharms: SacredCharm[] = [
  {
    name: "Charm of the System Twin",
    japanese: "双影の護符",
    slot: "Major Charm · 護符",
    domain: "Event Sourcing & CQRS",
    effect: "Every state mutation is recorded as an immutable event, allowing time-travel queries and deterministic replay.",
    sourceProject: "LiveScope",
  },
  {
    name: "Charm of Unbroken RESP",
    japanese: "鉄鎖の護符",
    slot: "Major Charm · 護符",
    domain: "Rust & Async TCP",
    effect: "Grants MULTI/EXEC/WATCH transaction isolation and LRU/LFU eviction under strict memory bounds.",
    sourceProject: "TinyRedis",
  },
  {
    name: "Charm of Semantic Recall",
    japanese: "回想の護符",
    slot: "Major Charm · 護符",
    domain: "pgvector & Embeddings",
    effect: "Retrieves personal memories and government schemes by semantic meaning rather than brittle keyword matching.",
    sourceProject: "Kairos & PGRKAM AI",
  },
  {
    name: "Charm of the Four Winds",
    japanese: "四風の護符",
    slot: "Major Charm · 護符",
    domain: "Microservice Choreography",
    effect: "Aligns GraphQL HTTP queries, WebSockets, gRPC service calls, and Kafka event streams inside a single domain.",
    sourceProject: "UNO Multiplayer",
  },
  {
    name: "Charm of SHAP Clarity",
    japanese: "天秤の護符",
    slot: "Minor Charm · 小護符",
    domain: "Explainable Machine Learning",
    effect: "Reveals exact feature attributions behind XGBoost, LightGBM, and Neural feed rankings.",
    sourceProject: "FeedRankAI",
  },
  {
    name: "Charm of Rotated Seals",
    japanese: "関所の護符",
    slot: "Minor Charm · 小護符",
    domain: "Zero-Trust Auth",
    effect: "Rotates refresh tokens on every use and enforces Speakeasy TOTP 2FA across clean service/repository layers.",
    sourceProject: "Modular Auth Engine",
  },
  {
    name: "Charm of Spatial Presence",
    japanese: "空域の護符",
    slot: "Minor Charm · 小護符",
    domain: "3D WebGL & Motion",
    effect: "Infuses React interfaces with Three.js / React Three Fiber scenes and Framer Motion choreography.",
    sourceProject: "Border Sentinel 3D & VibeCode",
  },
  {
    name: "Charm of Offline Sovereignty",
    japanese: "孤高の護符",
    slot: "Minor Charm · 小護符",
    domain: "Local-First Engineering",
    effect: "Ensures full application utility even when disconnected from cloud APIs via SQLite and local fallbacks.",
    sourceProject: "Spotify Clone & PGRKAM AI",
  },
];

export interface HaikuOption {
  theme: string;
  japanese: string;
  firstLine: string[];
  secondLine: string[];
  thirdLine: string[];
  headbandReward: string;
  headbandJapanese: string;
}

export const haikuThemes: HaikuOption[] = [
  {
    theme: "Reflect on Systems & Resilience",
    japanese: "堅牢なる仕組みを想う",
    firstLine: [
      "Packets in the storm,",
      "Beneath the quiet screen,",
      "Iron roots run deep,",
    ],
    secondLine: [
      "Every fault is traced in light,",
      "Memory holds fast and true,",
      "Ten thousand requests arrive,",
    ],
    thirdLine: [
      "The system stands whole.",
      "Silence after chaos.",
      "Zero bytes are lost.",
    ],
    headbandReward: "Headband of Unbroken Uptime",
    headbandJapanese: "不落の鉢巻",
  },
  {
    theme: "Reflect on Craft & Iteration",
    japanese: "鍛錬と創造を想う",
    firstLine: [
      "First a wooden blade,",
      "Late night in the glow,",
      "Simple lines of code,",
    ],
    secondLine: [
      "Tempered by a hundred bugs,",
      "Shaped for human eyes to read,",
      "Shipped before the dawn awakes,",
    ],
    thirdLine: [
      "Mastery takes form.",
      "Built to last the years.",
      "Craft outlives the storm.",
    ],
    headbandReward: "Headband of Relentless Craft",
    headbandJapanese: "鍛錬の鉢巻",
  },
  {
    theme: "Reflect on Intelligence & Truth",
    japanese: "知性と誠実を想う",
    firstLine: [
      "Whispers in the mist,",
      "Vectors in the vault,",
      "Questions asked in trust,",
    ],
    secondLine: [
      "Grounded in verified truth,",
      "Weighed upon the unseen scale,",
      "Guided by the bukti of logs,",
    ],
    thirdLine: [
      "Wisdom answers clear.",
      "No false path remains.",
      "Light cuts through the fog.",
    ],
    headbandReward: "Headband of Clear Sight",
    headbandJapanese: "明鏡の鉢巻",
  },
];
