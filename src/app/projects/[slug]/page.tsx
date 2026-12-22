import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Github,
  Package,
} from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return pageMetadata("Project not found", "Project not found.", "/projects");
  return pageMetadata(`${project.name} — Case Study`, project.summary, `/projects/${slug}`);
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All projects
      </Link>

      <Reveal>
        <header className="mt-8 border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-border-strong bg-surface-raised px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-soft">
              {project.category}
            </span>
            <span className="rounded border border-border bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              {project.status}
            </span>
            <span className="font-mono text-[11px] text-ink-subtle">{project.period}</span>
          </div>

          <h1 className="mt-6 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-accent-soft">
            {project.subtitle}
          </p>
          <p className="mt-6 text-base leading-relaxed text-ink-muted">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub repository
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {project.releaseUrl && (
              <a
                href={project.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface-raised px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60"
              >
                <Package className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                Release / APK
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              </a>
            )}
            {project.docsUrl && (
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Documentation
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink"
              >
                Live demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>
      </Reveal>

      {/* Highlights */}
      <section className="py-10">
        <p className="eyebrow">At a glance</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-ink-muted"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Problem */}
      <section className="border-t border-border py-10">
        <p className="eyebrow">01 / Problem</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
          What this solves
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {project.problem}
        </p>
      </section>

      {/* Implementation */}
      <section className="border-t border-border py-10">
        <p className="eyebrow">02 / Implementation</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
          What I built
        </h2>
        <ol className="mt-6 space-y-5">
          {project.implementation.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-border-strong bg-surface-raised font-mono text-[11px] text-accent-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[15px] leading-relaxed text-ink-muted">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Architecture */}
      <section className="border-t border-border py-10">
        <p className="eyebrow">03 / System design</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
          Architecture &amp; workflow
        </h2>
        <div className="mt-6">
          <ArchitectureDiagram project={project} />
        </div>
      </section>

      {/* Visuals */}
      {project.visuals && project.visuals.length > 0 && (
        <section className="border-t border-border py-10">
          <p className="eyebrow">04 / Application visuals</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
            Repository screenshots
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {project.visuals.map((visual) => (
              <figure
                key={visual.src}
                className="overflow-hidden rounded-xl border border-border bg-surface"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={visual.src}
                  alt={visual.alt}
                  loading="lazy"
                  className="mx-auto max-h-[420px] w-auto max-w-full object-contain"
                />
                <figcaption className="border-t border-border px-4 py-3 text-xs text-ink-subtle">
                  {visual.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Stack */}
      <section className="border-t border-border py-10">
        <p className="eyebrow">05 / Technology stack</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
          Tools &amp; libraries
        </h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-ink-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Challenges */}
      <section className="border-t border-border py-10">
        <p className="eyebrow">06 / Engineering challenges</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
          Trade-offs &amp; resolutions
        </h2>
        <div className="mt-6 space-y-4">
          {project.challenges.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {item.resolution}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Verification */}
      <section className="border-t border-border py-10">
        <p className="eyebrow">07 / Verification &amp; scope</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
          Evidence &amp; honest limitations
        </h2>
        <ul className="mt-6 space-y-3">
          {project.verification.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {project.note && (
          <p className="mt-6 rounded-lg border border-border bg-canvas/60 px-4 py-3 text-xs leading-relaxed text-ink-subtle">
            {project.note}
          </p>
        )}
      </section>

      {/* Next project */}
      <div className="border-t border-border pt-10">
        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
        >
          <div>
            <p className="eyebrow">Next project</p>
            <p className="mt-2 text-lg font-medium text-ink">{next.name}</p>
            <p className="mt-1 text-xs text-ink-subtle">{next.subtitle}</p>
          </div>
          <ArrowRight
            className="h-5 w-5 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-1 group-hover:text-accent-soft"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}
