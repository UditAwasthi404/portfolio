"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  projectFilters,
  type FilterId,
  type PortfolioProject,
} from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const [filter, setFilter] = useState<FilterId>("all");
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((project) => project.filters.includes(filter));
  }, [filter, projects]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-hairline)] pb-3">
        <div className="flex flex-wrap items-center">
          {projectFilters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="filter-chip shrink-0"
                data-active={active}
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[0.68rem] text-[var(--color-faint)]">
          {visible.length} {visible.length === 1 ? "entry" : "entries"}
        </span>
      </div>

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project, idx) => (
            <motion.div
              key={project.slug}
              className="h-full"
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: 6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} index={idx} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
