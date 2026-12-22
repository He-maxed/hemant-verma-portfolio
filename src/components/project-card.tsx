import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <article className="card group relative flex h-full flex-col rounded-xl p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded border border-border-strong bg-surface-raised px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-soft">
            {project.category}
          </span>
          <span className="font-mono text-[11px] text-ink-subtle">
            {project.period}
          </span>
        </div>
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.name} case study`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-ink-subtle transition-colors hover:border-border-strong hover:text-ink"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-ink">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {project.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm font-medium text-accent-soft/90">
        {project.subtitle}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        {compact ? project.summary.slice(0, 175) + "…" : project.summary}
      </p>

      {!compact && (
        <ul className="mt-5 space-y-2">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, compact ? 5 : 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-canvas/60 px-2 py-1 font-mono text-[11px] text-ink-subtle"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="text-xs text-ink-subtle">{project.status}</span>
          <div className="relative z-10 flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              Source
            </a>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-accent-soft transition-colors hover:text-ink"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
