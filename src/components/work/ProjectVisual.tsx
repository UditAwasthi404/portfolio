import Image from "next/image";
import type { PortfolioProject } from "@/lib/projects";

export interface ProjectTheme {
  image?: string;
  label: string;
  blueprint: boolean;
  accent: string;
}

const THEMES: Record<string, ProjectTheme> = {
  agentos: {
    image: "/plates/agentos.jpg",
    label: "Agent Runtime",
    blueprint: true,
    accent: "#163a70",
  },
  livescope: {
    image: "/plates/livescope.png",
    label: "Observability",
    blueprint: false,
    accent: "#b83728",
  },
  tinyredis: {
    image: "/plates/tinyredis.png",
    label: "Systems · Rust",
    blueprint: true,
    accent: "#163a70",
  },
  kairos: {
    image: "/plates/kairos.png",
    label: "Personal Memory",
    blueprint: false,
    accent: "#b83728",
  },
  zynon: {
    image: "/plates/zynon.jpg",
    label: "Social Platform",
    blueprint: true,
    accent: "#163a70",
  },
  shelfsense: {
    image: "/plates/shelfsense.jpg",
    label: "Computer Vision",
    blueprint: false,
    accent: "#b83728",
  },
  "feedrank-ai": {
    image: "/plates/feedrank-ai.jpg",
    label: "Ranking Engine",
    blueprint: true,
    accent: "#163a70",
  },
  "border-sentinel-3d": {
    image: "/plates/border-sentinel-3d.jpg",
    label: "3D Simulation",
    blueprint: false,
    accent: "#b83728",
  },
  pylotix: {
    image: "/plates/pylotix.png",
    label: "Desktop App",
    blueprint: true,
    accent: "#163a70",
  },
};

export function getProjectTheme(slug: string): ProjectTheme {
  return (
    THEMES[slug] ?? {
      label: "Software",
      blueprint: false,
      accent: "#163a70",
    }
  );
}

export default function ProjectVisual({
  project,
  size = "card",
  index,
}: {
  project: PortfolioProject;
  size?: "card" | "hero" | "reel";
  index?: number;
}) {
  const theme = getProjectTheme(project.slug);
  const fig =
    typeof index === "number"
      ? `Fig. ${String(index + 1).padStart(2, "0")}`
      : project.flagship
        ? "Fig. 01"
        : "Plate";

  const heightClass =
    size === "hero"
      ? "aspect-[16/9]"
      : size === "reel"
        ? "aspect-[16/9] h-full min-h-[260px]"
        : "aspect-[16/9]";

  if (theme.image) {
    return (
      <figure className="plate-frame overflow-hidden bg-[var(--color-surface)]">
        <div
          className={`relative w-full overflow-hidden ${heightClass} ${
            theme.blueprint ? "bg-[#193e72]" : "bg-[#f3f0e7]"
          }`}
        >
          <Image
            src={theme.image}
            alt={`${project.title} — ${theme.label} technical blueprint plate`}
            fill
            quality={92}
            sizes={
              size === "card"
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 1024px) 100vw, 60vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            priority={project.flagship && size !== "card"}
          />
        </div>
        <figcaption className="flex items-center justify-between gap-3 border-t border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 py-2 font-mono text-[0.62rem] tracking-[0.09em] uppercase text-[var(--color-faint)]">
          <span>
            <span className="text-[var(--color-blueprint)]">{fig}</span> — {theme.label}
          </span>
          <span>{project.year}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="plate-frame overflow-hidden bg-[var(--color-surface)]">
      <div
        className={`relative flex w-full flex-col justify-between p-5 ${heightClass}`}
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,58,112,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(22,58,112,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          backgroundColor: "#f2efe6",
        }}
      >
        <div className="flex items-center justify-between font-mono text-[0.62rem] tracking-[0.1em] uppercase text-[var(--color-faint)]">
          <span>{theme.label}</span>
          <span>{project.year}</span>
        </div>
        <p className="font-serif text-2xl leading-tight tracking-[-0.025em] text-[var(--color-text)] sm:text-3xl">
          {project.title}
        </p>
        <p className="font-mono text-[0.62rem] text-[var(--color-muted)]">
          {project.stack.slice(0, 3).join(" / ")}
        </p>
      </div>
      <figcaption className="flex items-center justify-between gap-3 border-t border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 py-2 font-mono text-[0.62rem] tracking-[0.09em] uppercase text-[var(--color-faint)]">
        <span>
          <span className="text-[var(--color-blueprint)]">{fig}</span> — {project.status}
        </span>
        <span>{project.year}</span>
      </figcaption>
    </figure>
  );
}
