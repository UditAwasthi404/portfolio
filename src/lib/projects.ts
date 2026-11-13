import data from "../../content/projects.json";
import legacyMeta from "../../content/legacy-meta.json";
import extraProjectsJson from "../../content/extra-projects.json";

export type BasePortfolioProject = (typeof data.projects)[number] & {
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
  canonicalPath: string;
  relatedRepos: string[];
  apps: string[];
};

export type DisciplineType = "foundation" | "flow" | "craft" | "vision";
export type FolioClass = "magnum" | "workshop" | "apprentice" | "study";
export type EstateWing = "north" | "central" | "south";

export interface FolioSeal {
  name: string;
  type: "Principal Medal" | "Workshop Medal" | "Field Medal" | "Apprentice Medal";
  effect: string;
}

export interface ArchitectureLayer {
  layer: string;
  role: string;
  details: string;
}

export interface EnrichedProject extends BasePortfolioProject {
  folioTitle: string;
  folioClass: FolioClass;
  folioClassLabel: string;
  wing: EstateWing;
  wingLabel: string;
  locationName: string;
  mapCoords: { x: number; y: number };
  discipline: DisciplineType;
  disciplineLabel: string;
  epigraph: string;
  seal: FolioSeal;
  bookImage: string;
  objectives: string[];
  challenges: string[];
  systemLayers: ArchitectureLayer[];
  metrics: { label: string; value: string; sub: string }[];
  githubUrl?: string;
}

type LegacyMeta = {
  locationName: string;
  region: string;
  mapCoords: { x: number; y: number };
  stance: string;
  stanceLabel: string;
  taleType: string;
  bookImage: string;
  haiku: [string, string, string] | string[];
  reward: { name: string; type: string; effect: string };
  objectives: string[];
  combatChallenges: string[];
  systemLayers: ArchitectureLayer[];
  metrics: { label: string; value: string; sub: string }[];
  githubUrl?: string;
};

const REGION_TO_WING: Record<string, EstateWing> = {
  kamiagata: "north",
  toyotama: "central",
  izuhara: "south",
};

const STANCE_TO_DISCIPLINE: Record<string, DisciplineType> = {
  stone: "foundation",
  water: "flow",
  wind: "craft",
  moon: "vision",
};

const TALE_TO_FOLIO: Record<string, FolioClass> = {
  mythic: "magnum",
  sensei: "workshop",
  tales: "apprentice",
  shrine: "study",
};

const WING_LABEL: Record<EstateWing, string> = {
  north: "North Wing · Principal Works",
  central: "Central Wing · Workshop",
  south: "South Wing · Apprentice Years",
};

const FOLIO_LABEL: Record<FolioClass, string> = {
  magnum: "Magnum Opus",
  workshop: "Workshop Folio",
  apprentice: "Apprentice Folio",
  study: "Study Note",
};

const DISCIPLINE_LABEL: Record<DisciplineType, string> = {
  foundation: "Foundation · Systems & Infrastructure",
  flow: "Flow · Distributed & Realtime",
  craft: "Craft · Full-Stack & Surfaces",
  vision: "Vision · AI & Observability",
};

function mapSealType(t: string): FolioSeal["type"] {
  if (t.includes("Mythic") || t.includes("Katana") || t.includes("Armor")) {
    return "Principal Medal";
  }
  if (t.includes("Major")) return "Workshop Medal";
  if (t.includes("Minor")) return "Field Medal";
  return "Apprentice Medal";
}

function victorianLocation(name: string, title: string): string {
  return name
    .replace(/^Citadel of /, "Hall of ")
    .replace(/^Observatory of /, "Gallery of ")
    .replace(/^Shrine of /, "Cabinet of ")
    .replace(/^Dojo of /, "Study of ")
    .replace(/Temple of /, "Annex of ")
    .replace(/Sanctuary of /, "Library of ")
    .replace(/Pavilion of /, "Salon of ")
    .replace(/Watchtower/, "Observatory")
    .replace(/Iron Forge/, "Foundry")
    .replace(/Iron Gatehouse/, "Gatehouse")
    .replace(/First Training Grounds/, "First Studio")
    .replace(/Ghost/, title);
}

function softenCopy(text: string): string {
  return text
    .replace(/\bForge\b/g, "Build")
    .replace(/\bstronghold\b/gi, "system")
    .replace(/\bfortress\b/gi, "architecture")
    .replace(/\bbattle-hardened\b/gi, "production-ready")
    .replace(/\bGuiding Wind\b/g, "navigation")
    .replace(/\bGhost\b/g, "engineer")
    .replace(/\bdojo\b/gi, "studio");
}

function enrich(
  p: BasePortfolioProject,
  meta: LegacyMeta | undefined,
  idx: number
): EnrichedProject {
  const resolvedWing: EstateWing = meta
    ? (REGION_TO_WING[meta.region] ?? "south")
    : idx % 3 === 0
      ? "north"
      : idx % 3 === 1
        ? "central"
        : "south";

  const discipline: DisciplineType = meta
    ? (STANCE_TO_DISCIPLINE[meta.stance] ?? "foundation")
    : "foundation";

  const folioClass: FolioClass = meta
    ? (TALE_TO_FOLIO[meta.taleType] ?? "apprentice")
    : "apprentice";

  const epigraph = meta
    ? meta.haiku.join(" ")
    : p.tagline;

  return {
    ...p,
    folioTitle: `A Treatise on ${p.title}`,
    folioClass,
    folioClassLabel: FOLIO_LABEL[folioClass],
    wing: resolvedWing,
    wingLabel: WING_LABEL[resolvedWing],
    locationName: meta
      ? victorianLocation(meta.locationName, p.title)
      : `Study of ${p.title}`,
    mapCoords: meta?.mapCoords ?? {
      x: 28 + ((idx * 9) % 50),
      y: 20 + ((idx * 13) % 60),
    },
    discipline,
    disciplineLabel: meta
      ? DISCIPLINE_LABEL[discipline]
      : DISCIPLINE_LABEL.foundation,
    epigraph,
    seal: {
      name: meta?.reward.name.replace(/Blade|Charm|Torch|Seal|Hammer|Brush|Key|Flute|Scroll|Amulet|Robes|Scales|Wooden Bokken|Inkstone/gi, (m) => {
        const map: Record<string, string> = {
          Blade: "Medal",
          Charm: "Seal",
          Torch: "Lamp",
          Seal: "Seal",
          Hammer: "Press",
          Brush: "Pen",
          Key: "Key",
          Flute: "Reed",
          Scroll: "Folio",
          Amulet: "Seal",
          Robes: "Coat",
          Scales: "Balance",
          "Wooden Bokken": "First Rule",
          Inkstone: "Inkwell",
        };
        return map[m] ?? m;
      }) ?? `Medal of ${p.title}`,
      type: meta ? mapSealType(meta.reward.type) : "Apprentice Medal",
      effect: meta ? softenCopy(meta.reward.effect) : p.tagline,
    },
    bookImage: meta?.bookImage ?? `/${(idx % 6) + 1}.png`,
    objectives: (meta?.objectives ?? p.highlights ?? [p.mission]).map(softenCopy),
    challenges: (meta?.combatChallenges ?? [p.problem]).map(softenCopy),
    systemLayers: meta?.systemLayers ?? [
      {
        layer: "Core Architecture",
        role: p.stack.slice(0, 3).join(" · "),
        details: p.architecture,
      },
    ],
    metrics: meta?.metrics ?? [
      { label: "Year", value: p.year, sub: p.status },
      { label: "Stack", value: `${p.stack.length} Tools`, sub: p.category },
    ],
    githubUrl: meta?.githubUrl,
  };
}

const extraProjects = extraProjectsJson as BasePortfolioProject[];

const combinedBaseProjects: BasePortfolioProject[] = [
  ...(data.projects as BasePortfolioProject[]),
  ...extraProjects,
];

const metaRecord = legacyMeta as Record<string, LegacyMeta>;

export const allProjects: EnrichedProject[] = combinedBaseProjects.map((p, idx) =>
  enrich(p, metaRecord[p.slug], idx)
);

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

export function getMagnumProjects(): EnrichedProject[] {
  return allProjects.filter((p) => p.folioClass === "magnum");
}

/** @deprecated use getMagnumProjects */
export function getMythicProjects(): EnrichedProject[] {
  return getMagnumProjects();
}

export function getProjectsByWing(wing: EstateWing): EnrichedProject[] {
  return allProjects.filter((p) => p.wing === wing);
}

/** @deprecated use getProjectsByWing */
export function getProjectsByRegion(region: string): EnrichedProject[] {
  const wing = REGION_TO_WING[region];
  return wing ? getProjectsByWing(wing) : [];
}

export function getProjectsByDiscipline(
  discipline: DisciplineType
): EnrichedProject[] {
  return allProjects.filter((p) => p.discipline === discipline);
}

/** @deprecated use getProjectsByDiscipline */
export function getProjectsByStance(stance: string): EnrichedProject[] {
  const discipline = STANCE_TO_DISCIPLINE[stance];
  return discipline ? getProjectsByDiscipline(discipline) : [];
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
  const prev =
    allProjects[(safeIdx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(safeIdx + 1) % allProjects.length];
  return { prev, next };
}
