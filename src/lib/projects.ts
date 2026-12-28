import data from "../../content/projects.json";
import extraProjectsJson from "../../content/extra-projects.json";

export type ProjectCategory =
  | "ai-agents"
  | "observability"
  | "systems"
  | "productivity"
  | "social-platform"
  | "computer-vision"
  | "machine-learning"
  | "visualization"
  | "edtech"
  | "gaming"
  | "hackathon"
  | "infrastructure"
  | "desktop-app"
  | "web-app"
  | "backend"
  | "developer-tools"
  | "portfolio"
  | "ai-coaching";

export type FilterId =
  | "all"
  | "ai"
  | "systems"
  | "fullstack"
  | "mobile"
  | "ml";

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  status: string;
  year: string;
  tagline: string;
  description: string;
  mission: string;
  problem: string;
  solution: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  apps: string[];
  githubUrl?: string;
  featured: boolean;
  flagship: boolean;
  filters: FilterId[];
}

type RawProject = {
  slug: string;
  title: string;
  category: string;
  status: string;
  year: string;
  tagline: string;
  description: string;
  mission: string;
  problem: string;
  solution: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  apps?: string[];
};

const GITHUB_URLS: Record<string, string> = {
  agentos: "https://github.com/UditAwasthi404/DeadLettersBot",
  livescope: "https://github.com/UditAwasthi404/LiveScope",
  tinyredis: "https://github.com/UditAwasthi404/myRedis",
  kairos: "https://github.com/UditAwasthi404/Kairos",
  zynon: "https://github.com/UditAwasthi404/zynonfinal",
  shelfsense: "https://github.com/UditAwasthi404/XYZ",
  "feedrank-ai": "https://github.com/UditAwasthi404/FeedRankAi",
  "border-sentinel-3d": "https://github.com/UditAwasthi404/Protech",
  pylotix: "https://github.com/UditAwasthi404/Pylotix",
};

const FEATURED_ORDER = [
  "agentos",
  "livescope",
  "tinyredis",
  "kairos",
  "zynon",
  "shelfsense",
  "feedrank-ai",
  "border-sentinel-3d",
  "pylotix",
] as const;

const DISPLAY: Record<
  string,
  Partial<Pick<PortfolioProject, "title" | "tagline" | "description" | "stack">>
> = {
  agentos: {
    title: "DeadLettersBot",
    tagline:
      "Self-hosted multi-bot AI agent runtime and desktop app, with PC control, browser VMs, and human approvals.",
    description:
      "DeadLettersBot (AgentOS) is a self-hosted multi-bot AI agent runtime and Windows desktop app. It can drive the local machine, run Docker-backed browser VMs, route turns through a multi-provider Decision API, keep a fast native host lane, and stop for human-in-the-loop approvals.",
    stack: ["TypeScript", "Electron", "Docker", "AI Agents"],
  },
  livescope: {
    title: "LiveScope",
    tagline:
      "AI-native observability and reliability platform with a Fix Lab to observe, reproduce, fix, and verify incidents.",
    stack: ["TypeScript", "AI", "Observability"],
  },
  tinyredis: {
    title: "TinyRedis",
    tagline:
      "Redis-inspired in-memory database and cache built from scratch in Rust, with RESP, replication, and persistence.",
    stack: ["Rust", "Systems", "Networking"],
  },
  kairos: {
    title: "Kairos",
    tagline:
      "Personal memory app to capture notes, files, images, and voice, then search and ask in plain language.",
    stack: ["TypeScript", "Expo", "React Native"],
  },
  zynon: {
    title: "Zynon",
    tagline:
      "Full-stack social product monorepo built around communities and identity across web, mobile, and backend.",
    stack: ["Next.js", "Expo", "NestJS", "TypeScript"],
  },
  shelfsense: {
    title: "ShelfSense",
    tagline:
      "Real-time retail shelf auditing using YOLOv8 against planograms, with a live FastAPI dashboard.",
    stack: ["Python", "YOLOv8", "FastAPI"],
  },
  "feedrank-ai": {
    title: "FeedRankAI",
    tagline:
      "Recommendation engine that trains, benchmarks, and serves retrieval and ranking models with FastAPI and a React dashboard.",
    stack: ["Python", "FastAPI", "React", "ML"],
  },
  "border-sentinel-3d": {
    title: "Border Intruder Alert",
    tagline:
      "3D border-defense simulation with a control-room HUD, threat detection, and response commands. TechExpo and ProTech finalist.",
    stack: ["JavaScript", "3D", "Simulation"],
  },
  pylotix: {
    title: "Pylotix",
    tagline: "Desktop skill tracker built with Electron, React, and Vite.",
    description:
      "Pylotix is a desktop skill tracker. You sign in, open a command-center dashboard, and work through courses, a roadmap, quizzes, docs, community, and productivity tools.",
    stack: ["Electron", "React", "Vite"],
  },
};

const FILTERS: Record<string, FilterId[]> = {
  agentos: ["ai", "fullstack"],
  livescope: ["ai", "systems"],
  tinyredis: ["systems"],
  kairos: ["mobile", "ai"],
  zynon: ["fullstack", "mobile"],
  shelfsense: ["ml"],
  "feedrank-ai": ["ml", "ai"],
  "border-sentinel-3d": ["systems"],
  pylotix: ["fullstack"],
  "uno-multiplayer": ["mobile", "systems"],
  "pgrkam-ai": ["ai", "fullstack"],
  "modular-auth": ["systems"],
  vibecode: ["fullstack"],
  "communication-coach-ai": ["ai", "fullstack"],
  "distributed-task-queue": ["systems"],
  "spotify-clone": [],
  "todo-desktop": [],
  notelyte: [],
  skilltracker: ["fullstack"],
  "stackoverflow-clone": ["fullstack"],
  "yt-clone": [],
};

function inferFilters(project: RawProject): FilterId[] {
  if (FILTERS[project.slug]) return FILTERS[project.slug];
  const haystack = `${project.category} ${project.stack.join(" ")}`.toLowerCase();
  const filters: FilterId[] = [];
  if (/(ai|agent|llm|openai)/.test(haystack)) filters.push("ai");
  if (/(rust|redis|kafka|systems|grpc)/.test(haystack)) filters.push("systems");
  if (/(next\.js|nestjs|full-stack|social)/.test(haystack)) filters.push("fullstack");
  if (/(expo|react native|mobile)/.test(haystack)) filters.push("mobile");
  if (/(yolo|machine-learning|computer-vision|pytorch)/.test(haystack))
    filters.push("ml");
  return filters;
}

function normalize(project: RawProject): PortfolioProject {
  const display = DISPLAY[project.slug] ?? {};
  return {
    slug: project.slug,
    title: display.title ?? project.title,
    category: project.category,
    status: project.status,
    year: project.year,
    tagline: display.tagline ?? project.tagline,
    description: display.description ?? project.description,
    mission: project.mission,
    problem: project.problem,
    solution: project.solution,
    architecture: project.architecture,
    highlights: project.highlights,
    stack: display.stack ?? project.stack,
    apps: project.apps ?? [],
    githubUrl: GITHUB_URLS[project.slug],
    featured: FEATURED_ORDER.includes(
      project.slug as (typeof FEATURED_ORDER)[number]
    ),
    flagship: project.slug === "agentos",
    filters: inferFilters(project),
  };
}

const combined = [
  ...(extraProjectsJson as RawProject[]),
  ...(data.projects as RawProject[]),
];

const seen = new Set<string>();
const unique = combined.filter((project) => {
  if (seen.has(project.slug)) return false;
  seen.add(project.slug);
  return project.slug !== "the-archive";
});

export const allProjects: PortfolioProject[] = unique
  .map(normalize)
  .sort((a, b) => {
    const ai = FEATURED_ORDER.indexOf(a.slug as (typeof FEATURED_ORDER)[number]);
    const bi = FEATURED_ORDER.indexOf(b.slug as (typeof FEATURED_ORDER)[number]);
    if (ai === -1 && bi === -1) return a.title.localeCompare(b.title);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

export const featuredSlugs = FEATURED_ORDER;

export const projectFilters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI" },
  { id: "systems", label: "Systems" },
  { id: "fullstack", label: "Full-stack" },
  { id: "mobile", label: "Mobile" },
  { id: "ml", label: "ML" },
];

export function getFeaturedProjects(): PortfolioProject[] {
  return FEATURED_ORDER.map((slug) =>
    allProjects.find((project) => project.slug === slug)
  ).filter(Boolean) as PortfolioProject[];
}

export function getFlagshipProject(): PortfolioProject {
  return allProjects.find((project) => project.flagship) ?? allProjects[0];
}

export function getProject(slug: string): PortfolioProject | undefined {
  return allProjects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: PortfolioProject;
  next: PortfolioProject;
} {
  const idx = allProjects.findIndex((project) => project.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev =
    allProjects[(safeIdx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(safeIdx + 1) % allProjects.length];
  return { prev, next };
}

export function getProjectsByFilter(filter: FilterId): PortfolioProject[] {
  if (filter === "all") return allProjects;
  return allProjects.filter((project) => project.filters.includes(filter));
}

export const categoryLabels: Record<string, string> = {
  "ai-agents": "AI agents",
  observability: "Observability",
  systems: "Systems",
  productivity: "Productivity",
  "social-platform": "Social",
  "computer-vision": "Vision",
  "machine-learning": "Machine learning",
  visualization: "Simulation",
  edtech: "Learning",
  gaming: "Games",
  hackathon: "Hackathon",
  infrastructure: "Infrastructure",
  "desktop-app": "Desktop",
  "web-app": "Web",
  backend: "Backend",
  "developer-tools": "Developer tools",
  portfolio: "Portfolio",
  "ai-coaching": "AI coaching",
};
