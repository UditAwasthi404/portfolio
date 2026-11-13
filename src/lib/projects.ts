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

export type StanceType = "stone" | "water" | "wind" | "moon";
export type TaleCategory = "mythic" | "sensei" | "tales" | "shrine";
export type IslandRegion = "kamiagata" | "toyotama" | "izuhara";

export interface FolioSeal {
  name: string;
  type: "Principal Medal" | "Workshop Medal" | "Field Medal" | "Apprentice Medal";
  effect: string;
}

export interface TaleReward {
  name: string;
  japanese: string;
  type:
    | "Katana Kit"
    | "Mythic Technique"
    | "Major Charm"
    | "Minor Charm"
    | "Armor Dye"
    | "Sacred Relic";
  effect: string;
}

export interface ArchitectureLayer {
  layer: string;
  role: string;
  details: string;
}

export interface EnrichedProject extends BasePortfolioProject {
  // Victorian
  folioTitle: string;
  folioClass: FolioClass;
  folioClassLabel: string;
  wing: EstateWing;
  wingLabel: string;
  discipline: DisciplineType;
  disciplineLabel: string;
  epigraph: string;
  seal: FolioSeal;
  challenges: string[];

  // Shared
  locationName: string;
  mapCoords: { x: number; y: number };
  bookImage: string;
  objectives: string[];
  systemLayers: ArchitectureLayer[];
  metrics: { label: string; value: string; sub: string }[];
  githubUrl?: string;

  // Ghost of Tsushima
  japaneseTitle: string;
  romaji: string;
  taleType: TaleCategory;
  taleTypeLabel: string;
  act: "Act I · Izuhara" | "Act II · Toyotama" | "Act III · Kamiagata";
  region: IslandRegion;
  stance: StanceType;
  stanceLabel: string;
  bannerImage: string;
  haiku: [string, string, string];
  reward: TaleReward;
  combatChallenges: string[];
}

type LegacyMeta = {
  japaneseTitle?: string;
  romaji?: string;
  taleType: string;
  taleTypeLabel?: string;
  act?: string;
  locationName: string;
  region: string;
  mapCoords: { x: number; y: number };
  stance: string;
  stanceLabel: string;
  bannerImage?: string;
  bookImage: string;
  haiku: [string, string, string] | string[];
  reward: {
    name: string;
    japanese?: string;
    type: string;
    effect: string;
  };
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

const REGION_ACT: Record<
  IslandRegion,
  "Act I · Izuhara" | "Act II · Toyotama" | "Act III · Kamiagata"
> = {
  izuhara: "Act I · Izuhara",
  toyotama: "Act II · Toyotama",
  kamiagata: "Act III · Kamiagata",
};

const TALE_LABEL: Record<TaleCategory, string> = {
  mythic: "Mythic Tale · 伝承",
  sensei: "Sensei Tale · 師匠の譚",
  tales: "Tale of Tsushima · 浮世草子",
  shrine: "Shrine Record · 社",
};

function mapSealType(t: string): FolioSeal["type"] {
  if (t.includes("Mythic") || t.includes("Katana") || t.includes("Armor")) {
    return "Principal Medal";
  }
  if (t.includes("Major")) return "Workshop Medal";
  if (t.includes("Minor")) return "Field Medal";
  return "Apprentice Medal";
}

function mapRewardType(t: string): TaleReward["type"] {
  if (t.includes("Katana")) return "Katana Kit";
  if (t.includes("Mythic")) return "Mythic Technique";
  if (t.includes("Major")) return "Major Charm";
  if (t.includes("Minor")) return "Minor Charm";
  if (t.includes("Armor")) return "Armor Dye";
  return "Sacred Relic";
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
  const region: IslandRegion = (meta?.region as IslandRegion) || "izuhara";
  const stance: StanceType = (meta?.stance as StanceType) || "stone";
  const taleType: TaleCategory = (meta?.taleType as TaleCategory) || "tales";

  const resolvedWing: EstateWing = REGION_TO_WING[region] ?? "south";
  const discipline: DisciplineType = STANCE_TO_DISCIPLINE[stance] ?? "foundation";
  const folioClass: FolioClass = TALE_TO_FOLIO[taleType] ?? "apprentice";

  const haiku = (meta?.haiku ?? [
    "Code written in night,",
    "Systems tempered by the wind,",
    "Built to stand the storm.",
  ]) as [string, string, string];

  const objectives = meta?.objectives ?? p.highlights ?? [p.mission];
  const combatChallenges = meta?.combatChallenges ?? [p.problem];
  const systemLayers = meta?.systemLayers ?? [
    {
      layer: "Core Architecture",
      role: p.stack.slice(0, 3).join(" · "),
      details: p.architecture,
    },
  ];
  const metrics = meta?.metrics ?? [
    { label: "Year", value: p.year, sub: p.status },
    { label: "Stack", value: `${p.stack.length} Tools`, sub: p.category },
  ];

  const reward: TaleReward = {
    name: meta?.reward.name ?? `Scroll of ${p.title}`,
    japanese: meta?.reward.japanese ?? "秘伝の巻",
    type: mapRewardType(meta?.reward.type ?? "Sacred Relic"),
    effect: meta?.reward.effect ?? p.tagline,
  };

  return {
    ...p,
    // Victorian
    folioTitle: `A Treatise on ${p.title}`,
    folioClass,
    folioClassLabel: FOLIO_LABEL[folioClass],
    wing: resolvedWing,
    wingLabel: WING_LABEL[resolvedWing],
    discipline,
    disciplineLabel: DISCIPLINE_LABEL[discipline],
    epigraph: haiku.join(" "),
    seal: {
      name: reward.name,
      type: mapSealType(reward.type),
      effect: softenCopy(reward.effect),
    },
    challenges: combatChallenges.map(softenCopy),

    // Shared — Victorian softens location for estate copy; GoT keeps original via gotLocation
    locationName: meta?.locationName ?? `Study of ${p.title}`,
    mapCoords: meta?.mapCoords ?? {
      x: 28 + ((idx * 9) % 50),
      y: 20 + ((idx * 13) % 60),
    },
    bookImage: meta?.bookImage ?? `/${(idx % 6) + 1}.png`,
    objectives,
    systemLayers,
    metrics,
    githubUrl: meta?.githubUrl,

    // GoT
    japaneseTitle: meta?.japaneseTitle ?? "武芸 ・ 秘伝の巻",
    romaji: meta?.romaji ?? "Bugei · Hiden no Maki",
    taleType,
    taleTypeLabel: meta?.taleTypeLabel ?? TALE_LABEL[taleType],
    act: REGION_ACT[region],
    region,
    stance,
    stanceLabel: meta?.stanceLabel ?? `Stone Stance · Systems Engineering`,
    bannerImage: meta?.bannerImage ?? "/tsushima/tale-citadel.jpg",
    haiku,
    reward,
    combatChallenges,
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

export function getMythicProjects(): EnrichedProject[] {
  return allProjects.filter((p) => p.taleType === "mythic");
}

export function getProjectsByWing(wing: EstateWing): EnrichedProject[] {
  return allProjects.filter((p) => p.wing === wing);
}

export function getProjectsByRegion(region: IslandRegion): EnrichedProject[] {
  return allProjects.filter((p) => p.region === region);
}

export function getProjectsByDiscipline(
  discipline: DisciplineType
): EnrichedProject[] {
  return allProjects.filter((p) => p.discipline === discipline);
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
  const prev =
    allProjects[(safeIdx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(safeIdx + 1) % allProjects.length];
  return { prev, next };
}

/** Victorian-facing location label */
export function victorianLocationName(project: EnrichedProject): string {
  return victorianLocation(project.locationName, project.title);
}
