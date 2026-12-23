"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { repoMetrics } from "@/data/metrics";

const filters = ["All", "AI & Agents", "Full-Stack ML", "Android & Signal Processing"] as const;
type Filter = (typeof filters)[number];

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return projects.filter((p) => {
      const matchFilter = filter === "All" || p.category === filter;
      const hay = `${p.name} ${p.subtitle} ${p.summary} ${p.stack.join(" ")} ${p.category}`.toLowerCase();
      const matchQ = !query || hay.includes(query);
      return matchFilter && matchQ;
    });
  }, [projects, filter, q]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${filter === f ? "border-accent/60 bg-accent/10 text-ink" : "border-border bg-surface text-ink-muted hover:text-ink"}`}>
              {f}
            </button>
          ))}
        </div>
        <label className="relative block w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by name, stack..."
            className="w-full rounded-full border border-border bg-surface py-2.5 pl-9 pr-4 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent/60" />
        </label>
      </div>

      <div className="mt-8 grid gap-6">
        {filtered.map((project) => {
          const metric = repoMetrics.find((r) => r.slug === project.slug);
          return (
            <article key={project.slug} className="group grid gap-6 rounded-2xl border border-border bg-surface/60 p-6 transition-colors hover:border-border-strong hover:bg-surface sm:p-7 lg:grid-cols-[1fr_auto] lg:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-border-strong bg-surface-raised px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-soft">{project.category}</span>
                  <span className="rounded border border-border bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">{project.status}</span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">{project.name}</h2>
                <p className="mt-2 text-base font-medium text-ink-muted">{project.subtitle}</p>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 6).map((s) => (
                    <span key={s} className="rounded-md border border-border bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-subtle">{s}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-ink transition group-hover:text-accent">
                    Open case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-ink-muted transition hover:text-ink">
                    Source <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border lg:w-72">
                {[
                  { k: "Files", v: metric ? String(metric.files) : "—" },
                  { k: "Commits", v: metric ? String(metric.commits) : "—" },
                  { k: metric?.tests ? "Tests" : "Lang", v: metric ? (metric.tests ? String(metric.tests.value) : metric.primaryLanguage) : "—" },
                ].map((s) => (
                  <div key={s.k} className="bg-canvas px-3 py-4">
                    <p className="text-lg font-semibold tracking-tight text-ink">{s.v}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">{s.k}</p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && (
          <p className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-ink-muted">No projects match that filter.</p>
        )}
      </div>
    </div>
  );
}
