"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { PortfolioProject } from "@/lib/projects";
import ProjectVisual, { getProjectTheme } from "@/components/work/ProjectVisual";

const SLIDE_DURATION_MS = 6500;

export default function ShowreelShowcase({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  const count = projects.length;
  const active = projects[index] ?? projects[0];
  const theme = getProjectTheme(active.slug);
  const isRunning = playing && !hovered && !reduce && count > 1;

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isRunning, count, index]);

  function prevSlide() {
    setIndex((prev) => (prev - 1 + count) % count);
  }

  function nextSlide() {
    setIndex((prev) => (prev + 1) % count);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevSlide();
    } else if (event.key === " ") {
      event.preventDefault();
      setPlaying((v) => !v);
    }
  }

  return (
    <div
      className="plate-frame bg-[var(--color-surface)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={onKeyDown}
      tabIndex={0}
      aria-label="Featured technical plates reel"
    >
      {/* Top drafting sheet header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-hairline)] px-5 py-3 font-mono text-[0.66rem] tracking-[0.11em] uppercase">
        <div className="flex items-center gap-4">
          <span className="text-[var(--color-blueprint)]">Plate Index</span>
          <span className="text-[var(--color-faint)]">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-4 text-[var(--color-muted)]">
          <button
            type="button"
            onClick={prevSlide}
            className="cursor-pointer transition-colors hover:text-[var(--color-blueprint)]"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="cursor-pointer transition-colors hover:text-[var(--color-blueprint)]"
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="cursor-pointer transition-colors hover:text-[var(--color-blueprint)]"
          >
            Next
          </button>
        </div>
      </div>

      {/* Main animated plate stage */}
      <div className="min-h-[380px] p-5 md:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-7 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10"
          >
            <Link href={`/work/${active.slug}`} className="group block">
              <ProjectVisual project={active} size="reel" index={index} />
            </Link>

            <div className="flex flex-col justify-between py-1">
              <div>
                <p className="fig-label mb-3" style={{ color: theme.accent }}>
                  {active.flagship ? "Flagship" : theme.label} · {active.year}
                </p>
                <h3 className="font-serif text-3xl font-normal tracking-[-0.025em] text-[var(--color-text)] sm:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-4 text-[0.95rem] leading-7 text-[var(--color-muted)]">
                  {active.tagline}
                </p>

                {active.highlights.length > 0 ? (
                  <ul className="mt-5 space-y-2 border-t border-[var(--color-hairline)] pt-4 text-sm leading-6 text-[var(--color-muted)]">
                    {active.highlights.slice(0, 2).map((point) => (
                      <li key={point} className="line-clamp-2">
                        — {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link href={`/work/${active.slug}`} className="btn btn-primary">
                  Open case study
                </Link>
                {active.githubUrl ? (
                  <a
                    className="editorial-link"
                    href={active.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Source
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom plate index strip */}
      <div className="grid grid-cols-2 border-t border-[var(--color-hairline)] sm:grid-cols-3 lg:grid-cols-6">
        {projects.map((project, idx) => {
          const isActive = idx === index;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => setIndex(idx)}
              className={`relative cursor-pointer border-r border-[var(--color-hairline)] px-4 py-3 text-left last:border-r-0 transition-colors hover:bg-[var(--color-canvas)] ${
                isActive ? "bg-[var(--color-canvas)]" : ""
              }`}
            >
              <span className="font-mono text-[0.6rem] tracking-[0.08em] text-[var(--color-faint)]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <p
                className={`mt-1 truncate text-xs tracking-tight ${
                  isActive
                    ? "font-medium text-[var(--color-blueprint)]"
                    : "text-[var(--color-muted)]"
                }`}
              >
                {project.title}
              </p>

              {isActive ? (
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--color-hairline)]">
                  {isRunning ? (
                    <motion.div
                      key={`prog-${index}-${playing}-${hovered}`}
                      className="h-full origin-left bg-[var(--color-blueprint)]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: SLIDE_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                    />
                  ) : (
                    <div className="h-full w-full bg-[var(--color-blueprint)] opacity-60" />
                  )}
                </div>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
