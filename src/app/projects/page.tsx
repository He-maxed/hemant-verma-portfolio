import { pageMetadata } from "@/lib/site";
import { projects } from "@/data/projects";
import { repoMetrics } from "@/data/metrics";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { Reveal } from "@/components/reveal";

export const metadata = pageMetadata(
  "Projects",
  "Case studies of real engineering work: deterministic LLM job-search tooling, full-stack ML systems, and Android ECG signal-processing apps — with architecture, evidence, and honest notes.",
  "/projects"
);

export default function ProjectsPage() {
  const totalFiles = repoMetrics.reduce((a, r) => a + r.files, 0);
  const totalCommits = repoMetrics.reduce((a, r) => a + r.commits, 0);
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <Reveal>
        <header className="max-w-3xl border-b border-border pb-10">
          <p className="eyebrow">Case studies</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-6xl">
            Built to be inspected.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            Each project below is grounded in a public repository. You’ll find real architecture, implementation detail,
            measured repo properties, and explicit notes where something is a prototype, synthetic demo, or research-only.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] text-ink-subtle">
            <span><span className="text-ink-muted">{projects.length}</span> case studies</span>
            <span><span className="text-ink-muted">{totalFiles}+</span> source files (counted)</span>
            <span><span className="text-ink-muted">{totalCommits}</span> commits (public)</span>
            <span><span className="text-ink-muted">0</span> fabricated metrics</span>
          </div>
        </header>
      </Reveal>

      <div className="mt-10">
        <ProjectsExplorer projects={projects} />
      </div>
    </div>
  );
}
