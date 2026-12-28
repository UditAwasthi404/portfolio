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
      <div className="mb-6 flex flex-wrap gap-2">
        {projectFilters.map((item) => (
          <button
            key={item.id}
            type="button"
            className="filter-chip shrink-0"
            data-active={filter === item.id}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.slug}
              className="h-full"
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: 6 }}
              transition={{ duration: 0.22 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
