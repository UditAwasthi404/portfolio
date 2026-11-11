export type Project = {
  name: string;
  subtitle: string;
  description: string;
  tags: readonly string[];
  href?: string;
  repoLabel?: string;
};

export type SkillGroup = {
  name: string;
  items: readonly string[];
  testing?: readonly string[];
};

export type ContactLink = {
  label: string;
  href: string;
  text: string;
  external: boolean;
};

export const name = "Udit Awasthi";

export const role = "CSE student at PSIT Kanpur, class of 2029";

export const summary =
  "Building full-stack, real-time and AI agent systems.";

export const description = `${role}. ${summary}`;

export const projects: readonly Project[] = [
  {
    name: "Zynon",
    subtitle: "Zynon for everyone",
    description:
      "Instagram-style social platform as a Next.js web app and React Native (Expo) mobile app, with posts, comments, likes, follows, stories with a custom story editor, and Instants. Real-time direct and group messaging over Ably and Socket.IO, with JWT sessions and TOTP 2FA.",
    tags: ["Next.js", "React Native", "NestJS", "PostgreSQL", "Ably"],
    href: "https://gitlab.com/UditAwasthi/zynonforeveryone",
    repoLabel: "gitlab.com/UditAwasthi/zynonforeveryone",
  },
  {
    name: "AgentOS",
    subtitle: "Self-Hosted AI Agent Runtime",
    description:
      "Building an agentic runtime with a WebSocket turn gateway, LLM provider adapters, scoped memory, human approvals, and peer messaging between bots. Docker-backed browser tools, plus an Electron desktop client backed by PostgreSQL, Redis, and MinIO.",
    tags: ["TypeScript", "Vercel AI SDK", "Docker", "Playwright"],
    href: "https://github.com/UditAwasthi404/DeadLettersBot",
    repoLabel: "github.com/UditAwasthi404/DeadLettersBot",
  },
  {
    name: "Kairos",
    subtitle: "AI Personal Memory App",
    description:
      "Captures notes, files, images, and voice and answers plain-language questions with retrieval-augmented generation and resolved source citations. Hybrid search fuses pgvector cosine similarity with PostgreSQL full-text ranking.",
    tags: ["NestJS", "Expo", "pgvector", "RAG"],
    href: "https://github.com/UditAwasthi404/Kairos",
    repoLabel: "github.com/UditAwasthi404/Kairos",
  },
  {
    name: "LiveScope",
    subtitle: "AI-Native Observability Platform",
    description:
      "Event-sourced platform where a gateway ingests metrics, logs, and spans into Kafka, with a System Twin of services queryable at any past timestamp. Incident diagnosis cites evidence, with approvals, a kill switch, and a Fix Lab that trials fixes in isolated Docker sandboxes.",
    tags: ["TypeScript", "Kafka", "gRPC", "TimescaleDB"],
    href: "https://gitlab.com/UditAwasthi/LiveScope",
    repoLabel: "gitlab.com/UditAwasthi/LiveScope",
  },
  {
    name: "TinyRedis",
    subtitle: "Redis-Inspired In-Memory Database",
    description:
      "Async TCP key-value server with a RESP-style protocol, covering strings, lists, sets, hashes, sorted sets, TTL expiry, MULTI/EXEC/WATCH transactions, and pub/sub. Snapshot and AOF persistence with crash recovery, primary/replica replication, and Prometheus metrics.",
    tags: ["Rust", "Tokio", "Prometheus", "Docker"],
    href: "https://gitlab.com/UditAwasthi/myRedis",
    repoLabel: "gitlab.com/UditAwasthi/myRedis",
  },
];

export const otherProjects: readonly Project[] = [
  {
    name: "ShelfSense",
    subtitle: "Everseen CV AI Hackathon, E-Cell IIT Bombay",
    description:
      "Team of two. YOLOv8 and OpenCV shelf auditing against a planogram, with a FastAPI and SSE live dashboard.",
    tags: ["YOLOv8", "OpenCV", "FastAPI", "SSE"],
  },
  {
    name: "FeedRankAI",
    subtitle: "Recommendation lab",
    description:
      "FAISS retrieval with XGBoost, LightGBM, and PyTorch rankers, benchmarked on Precision@K, Recall@K, and NDCG@K.",
    tags: ["FAISS", "XGBoost", "LightGBM", "PyTorch"],
  },
];

export const allProjects: readonly Project[] = [...projects, ...otherProjects];

export const skillGroups: readonly SkillGroup[] = [
  {
    name: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Rust", "SQL"],
  },
  {
    name: "AI/ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Agentic AI / LLM Agents",
      "Generative AI",
    ],
  },
  {
    name: "AI/ML Tools",
    items: [
      "PyTorch",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "FAISS",
      "Ultralytics YOLOv8",
      "OpenCV",
      "Vercel AI SDK",
      "pgvector",
      "RAG",
    ],
  },
  {
    name: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "FastAPI",
      "GraphQL",
      "REST",
      "WebSockets",
      "Socket.IO",
      "Ably",
      "gRPC",
    ],
  },
  {
    name: "Frontend & Mobile",
    items: [
      "React",
      "Next.js",
      "React Native (Expo)",
      "Electron",
      "Vite",
      "Tailwind CSS",
    ],
  },
  {
    name: "Data & Infra",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Kafka",
      "TimescaleDB",
      "Prisma",
      "Drizzle ORM",
      "Docker",
      "AWS S3",
      "Vercel",
      "Turborepo",
    ],
    testing: ["Vitest", "pytest"],
  },
];

export const education = {
  school: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
  degree: "B.Tech, Computer Science Engineering",
  cgpa: "8.9/10",
  expected: "2029",
  status: "Currently in Semester 3",
};

export const contactLinks: readonly ContactLink[] = [
  {
    label: "Email",
    href: "mailto:uditawasthi19jan@gmail.com",
    text: "uditawasthi19jan@gmail.com",
    external: false,
  },
  {
    label: "GitHub",
    href: "https://github.com/UditAwasthi404",
    text: "github.com/UditAwasthi404",
    external: true,
  },
  {
    label: "GitLab",
    href: "https://gitlab.com/UditAwasthi",
    text: "gitlab.com/UditAwasthi",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/udit-awasthi-2b546a380",
    text: "linkedin.com/in/udit-awasthi-2b546a380",
    external: true,
  },
];

export const menuItems = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;
