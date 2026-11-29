export const site = {
  name: "Udit Awasthi",
  handle: "UditAwasthi404",
  role: "Full-stack builder",
  tagline: "I build stuff. Web, mobile, backend, AI.",
  location: "Kanpur, India",
  email: "uditawasthi19jan@gmail.com",
  links: {
    portfolio: "https://udit-awasthi-portfolio.vercel.app",
    github: "https://github.com/UditAwasthi404",
    gitlab: "https://gitlab.com/UditAwasthi",
    linkedin: "https://www.linkedin.com/in/udit-awasthi-2b546a380",
    profile3d: "https://uditawasthi404.github.io/UditAwasthi404/",
  },
  education: "B.Tech CSE at PSIT Kanpur, class of 2029 (CGPA 8.9/10, semester 3)",
};

export type Project = {
  id: string;
  code: string; // module designation shown on the chip
  name: string;
  kicker: string;
  blurb: string;
  points: string[];
  stack: string[];
  href: string;
  color: string; // hex
  status?: string;
};

export const projects: Project[] = [
  {
    id: "deadlettersbot",
    code: "M-01 / AGENT",
    name: "DeadLettersBot",
    kicker: "AgentOS runtime (preview)",
    blurb:
      "A self-hostable runtime where a bunch of AI bots live, talk to each other and actually do things, with a human signing off on the risky stuff.",
    points: [
      "WebSocket turn gateway with xAI, OpenAI and Anthropic adapters",
      "Docker-backed browser VMs for agent tools (dockerode + Playwright)",
      "Approvals, scoped memory, skills, routines, cron/webhook triggers, early MCP",
      "Electron desktop client on Postgres (Drizzle), Redis and MinIO",
    ],
    stack: ["TypeScript", "Vercel AI SDK", "Docker", "Playwright", "Electron"],
    href: "https://github.com/UditAwasthi404/DeadLettersBot",
    color: "#ff4d6d",
    status: "preview",
  },
  {
    id: "kairos",
    code: "M-02 / MEMORY",
    name: "Kairos",
    kicker: "AI personal memory",
    blurb:
      "Throw notes, files, images and voice at it, then just ask. It answers with RAG and shows you exactly where the answer came from.",
    points: [
      "Hybrid search: pgvector cosine + Postgres full-text + exact-match boost",
      "Chunk-embedding pipeline with pluggable Gemini / OpenAI-compatible providers",
      "Expo app with Clerk auth and a RevenueCat-gated Recall (Pro) tier",
    ],
    stack: ["NestJS", "Expo", "pgvector", "RAG", "RevenueCat"],
    href: "https://github.com/UditAwasthi404/Kairos",
    color: "#a78bfa",
  },
  {
    id: "livescope",
    code: "M-03 / OBSERVE",
    name: "LiveScope",
    kicker: "AI-native observability",
    blurb:
      "Monitoring usually stops at the red graph. LiveScope keeps going: it reconstructs the incident, trials a fix in a sandbox and verifies recovery.",
    points: [
      "Event-sourced CQRS: gRPC gateway ingests Avro metrics, logs and spans into Kafka",
      "System Twin you can query at any past timestamp",
      "Evidence-cited incident diagnosis, a kill switch and a Docker Fix Lab",
    ],
    stack: ["TypeScript", "Kafka", "gRPC", "TimescaleDB", "Docker"],
    href: "https://github.com/UditAwasthi404/LiveScope",
    color: "#22d3ee",
  },
  {
    id: "tinyredis",
    code: "M-04 / CACHE",
    name: "TinyRedis",
    kicker: "Redis, from scratch, in Rust",
    blurb:
      "I wanted to know how Redis really works, so I wrote one. Async TCP server, RESP protocol, and way more of the surface than I planned.",
    points: [
      "Strings, lists, sets, hashes, sorted sets, TTL, MULTI/EXEC/WATCH, pub/sub",
      "Snapshot + AOF persistence with crash recovery and replication",
      "Consistent hashing, LRU/LFU eviction, Prometheus metrics, fuzz tests",
    ],
    stack: ["Rust", "Tokio", "Prometheus", "Docker"],
    href: "https://github.com/UditAwasthi404/myRedis",
    color: "#fb923c",
  },
  {
    id: "zynon",
    code: "M-05 / SOCIAL",
    name: "Zynon",
    kicker: "A whole social platform",
    blurb:
      "Instagram-style everything: posts, stories with a custom editor, chats and Instants, on web and mobile, built to learn how the big apps are wired.",
    points: [
      "Next.js web + React Native (Expo) mobile in a Turborepo monorepo",
      "Realtime DMs and groups over Ably + Socket.IO with optimistic sends",
      "JWT sessions, TOTP 2FA with backup codes, refresh-token reuse detection",
    ],
    stack: ["Next.js", "React Native", "NestJS", "PostgreSQL", "Ably"],
    href: "https://github.com/UditAwasthi404/zynonfinal",
    color: "#34d399",
  },
  {
    id: "shelfsense",
    code: "M-06 / VISION",
    name: "ShelfSense",
    kicker: "Computer vision on retail shelves",
    blurb:
      "Built at the Everseen CV AI Hackathon (E-Cell IIT Bombay) as a team of two. A camera looks at a shelf and tells you what's wrong with it.",
    points: [
      "YOLOv8 + OpenCV detection checked against a planogram",
      "FastAPI backend streaming results over SSE to a live dashboard",
    ],
    stack: ["Python", "YOLOv8", "OpenCV", "FastAPI", "SSE"],
    href: "https://github.com/UditAwasthi404/ShelfSense",
    color: "#facc15",
  },
];

export const skills: { bus: string; items: string[] }[] = [
  { bus: "LANG", items: ["TypeScript", "JavaScript", "Python", "Rust", "SQL"] },
  { bus: "FRONT", items: ["React", "Next.js", "React Native / Expo", "Electron", "three.js", "Tailwind"] },
  { bus: "BACK", items: ["Node.js", "NestJS", "FastAPI", "GraphQL", "gRPC", "WebSockets"] },
  { bus: "DATA", items: ["PostgreSQL", "pgvector", "Redis", "Kafka", "TimescaleDB", "MongoDB"] },
  { bus: "AI/ML", items: ["PyTorch", "RAG", "LLM agents", "YOLOv8", "FAISS", "XGBoost"] },
  { bus: "OPS", items: ["Docker", "Vercel", "Turborepo", "Prisma / Drizzle", "Vitest", "pytest"] },
];
