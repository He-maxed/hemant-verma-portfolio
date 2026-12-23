
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Github, Package } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { repoMetrics } from "@/data/metrics";
import { pageMetadata } from "@/lib/site";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { InteractiveArchitecture } from "@/components/showcase/interactive-architecture";
import { EcgLab } from "@/components/showcase/ecg-lab";
import { ScoreWeightsChart } from "@/components/charts/score-weights-chart";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return pageMetadata("Project not found", "Project not found.", "/projects");
  return pageMetadata(`${project.name} ? Case Study`, project.summary, `/projects/${slug}`);
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const metric = repoMetrics.find((r) => r.slug === project.slug);

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <Link href="/projects" className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle transition-colors hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All projects
      </Link>

      <Reveal>
        <header className="mt-8 border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-border-strong bg-surface-raised px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-soft">{project.category}</span>
            <span className="rounded border border-border bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">{project.status}</span>
            <span className="font-mono text-[11px] text-ink-subtle">{project.period}</span>
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-6xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-xl font-medium tracking-tight text-ink-muted">{project.subtitle}</p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">{project.summary}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-white">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub repository <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {project.releaseUrl && (
              <a href={project.releaseUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-raised px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60">
                <Package className="h-4 w-4 text-ink-muted" aria-hidden="true" /> Release / APK <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              </a>
            )}
            {project.docsUrl && (
              <a href={project.docsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> Documentation
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink">
                Live demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {metric && (
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
              {[
                { k: "Source files", v: String(metric.files) },
                { k: "Commits", v: String(metric.commits) },
                { k: "Code size", v: `${(metric.codeBytes / 1024).toFixed(1)} KB` },
                { k: metric.tests ? metric.tests.label : "Primary language", v: metric.tests ? String(metric.tests.value) : metric.primaryLanguage },
              ].map((s) => (
                <div key={s.k} className="bg-canvas px-4 py-4">
                  <p className="text-xl font-semibold tracking-tight text-ink">{s.v}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink-subtle">{s.k}</p>
                </div>
              ))}
            </div>
          )}
        </header>
      </Reveal>

      <section className="py-10">
        <p className="eyebrow">At a glance</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-3 rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-ink-muted">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" strokeWidth={1.7} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border py-10">
        <p className="eyebrow">01 / Problem</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">The real-world problem</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted">{project.problem}</p>
      </section>

      <section className="border-t border-border py-10">
        <p className="eyebrow">02 / Implementation</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">How it was built</h2>
        <ol className="mt-6 max-w-3xl space-y-5">
          {project.implementation.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-border-strong bg-surface-raised font-mono text-[11px] text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-[15px] leading-relaxed text-ink-muted">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-border py-10">
        <p className="eyebrow">03 / System design</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">Architecture &amp; workflow</h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">{project.architecture.caption}</p>
        <div className="mt-8">
          <InteractiveArchitecture project={project} />
        </div>
        <details className="mt-4 rounded-xl border border-border bg-surface/40 p-4">
          <summary className="cursor-pointer font-mono text-[11px] uppercase tracking-wider text-ink-subtle">Linear stage view</summary>
          <div className="mt-4">
            <ArchitectureDiagram project={project} />
          </div>
        </details>
      </section>

      {project.slug === "job-agent" && (
        <section className="border-t border-border py-10">
          <p className="eyebrow">04 / Scoring model</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">Deterministic fit scoring (real weights)</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">The score is computed in <code className="font-mono text-[12px] text-ink">score.py</code> as a weighted 0?100 value with hard blockers and A?D tiers. LLM output (when used) is structured extraction only and never overrides hard constraints.</p>
          <div className="mt-6 max-w-2xl rounded-2xl border border-border bg-surface p-5">
            <ScoreWeightsChart />
          </div>
          <p className="mt-3 text-[11px] text-ink-subtle">Weights and behavior verified from the public source; not a performance/accuracy claim.</p>
        </section>
      )}

      {(project.slug === "polar-app" || project.slug === "polar-open-source-app" || project.slug === "polarecg-app") && (
        <section className="border-t border-border py-10">
          <p className="eyebrow">04 / Signal view</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">ECG processing, visualized</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">Schematic waveform illustrating the filtering ? R-peak detection concept used by the Polar apps. This is an explanatory visualization (not recorded patient data and not a medical claim).</p>
          <div className="mt-6">
            <EcgLab />
          </div>
        </section>
      )}

      {project.visuals && project.visuals.length > 0 && (
        <section className="border-t border-border py-10">
          <p className="eyebrow">Product visuals</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">Real project assets</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">Screens captured from the repository/documentation (not fabricated mockups).</p>
          <div className={`mt-6 grid gap-4 ${project.visuals.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {project.visuals.map((v) => (
              <figure key={v.src} className="overflow-hidden rounded-2xl border border-border bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.src} alt={v.alt} className="h-auto w-full" loading="lazy" />
                <figcaption className="border-t border-border px-4 py-3 text-[11px] leading-relaxed text-ink-subtle">{v.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-border py-10">
        <p className="eyebrow">05 / Engineering challenges</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">Constraints &amp; decisions</h2>
        <div className="mt-6 max-w-3xl space-y-4">
          {project.challenges.map((c) => (
            <div key={c.title} className="rounded-xl border border-border bg-surface p-5">
              <p className="text-sm font-medium text-ink">{c.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.resolution}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border py-10">
        <p className="eyebrow">06 / Verification</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">How it was checked</h2>
        <ul className="mt-6 max-w-3xl space-y-4">
          {project.verification.map((v) => (
            <li key={v} className="flex gap-3 text-[15px] leading-relaxed text-ink-muted">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle" strokeWidth={1.7} aria-hidden="true" />
              <span>{v}</span>
            </li>
          ))}
        </ul>
        {metric?.tests && (
          <p className="mt-5 rounded-lg border border-border bg-surface/50 px-4 py-3 text-[12px] leading-relaxed text-ink-subtle">
            <span className="text-ink-muted">Measured:</span> {metric.tests.value} {metric.tests.label.toLowerCase()}. {metric.tests.note}
          </p>
        )}
      </section>

      <section className="border-t border-border py-10">
        <p className="eyebrow">Stack</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-ink-muted">{tech}</span>
          ))}
        </div>
      </section>

      {project.note && (
        <section className="border-t border-border py-10">
          <p className="eyebrow">Notes &amp; honesty</p>
          <div className="mt-5">
            <p className="rounded-lg border border-border bg-surface/60 px-4 py-3 text-sm leading-relaxed text-ink-muted">{project.note}</p>
          </div>
        </section>
      )}

      <nav className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-8">
        <Link href="/projects" className="text-sm text-ink-muted transition-colors hover:text-ink">Back to projects</Link>
        <Link href={`/projects/${next.slug}`} className="group inline-flex items-center gap-2 text-sm font-medium text-ink">
          <span className="text-ink-muted">Next:</span>
          <span className="transition-colors group-hover:text-accent-soft">{next.name}</span>
          <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
