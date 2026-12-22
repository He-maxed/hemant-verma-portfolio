"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";

const filters: ("All" | ProjectCategory | "Experiments")[] = [
  "All",
  "AI & Agents",
  "Full-Stack ML",
  "Android & Signal Processing",
  "Experiments",
];

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const visible = useMemo(() => {
    if (active === "All") return projects;
    if (active === "Experiments")
      return projects.filter((p) => p.status === "Exploratory prototype");
    return projects.filter((p) => p.category === active);
  }, [active, projects]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const selected = active === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={selected}
              className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                selected
                  ? "border-accent/60 bg-surface-raised text-ink"
                  : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <p className="mt-5 font-mono text-xs text-ink-subtle">
        Showing {visible.length} of {projects.length} repositories
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            compact={project.status === "Exploratory prototype"}
          />
        ))}
      </div>
    </div>
  );
}
