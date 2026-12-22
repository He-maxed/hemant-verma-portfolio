import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";
import { featuredProjects, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ContactEmail } from "@/components/contact-panel";

export const metadata = pageMetadata(
  "Hemant Verma — AI / ML Engineer",
  "AI / ML Engineer working on applied NLP, Python backend systems, local-LLM tooling, and Android ECG signal processing.",
  "/"
);

const capabilities = [
  {
    icon: BrainCircuit,
    title: "Applied AI & NLP",
    body: "Local-LLM workflows, structured extraction with provenance checks, and text classification services built to degrade gracefully.",
  },
  {
    icon: Terminal,
    title: "Python Backend Systems",
    body: "Django, DRF, Flask, and SQLite/PostgreSQL services with clean data models, audit trails, and reproducible tests.",
  },
  {
    icon: Cpu,
    title: "On-Device Signal Processing",
    body: "Native Android Kotlin apps that stream Polar H10 BLE ECG and compute filtering, R-peak detection, and HRV metrics on-device.",
  },
];

export default function HomePage() {
  const primaryFeatured = featuredProjects.slice(0, 4);
  const otherProjects = projects.slice(4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-mask" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Available for AI / ML &amp; software engineering roles
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-ink sm:text-6xl">
              {profile.name}
              <span className="block text-ink-muted">
                AI / ML Engineer.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl font-mono text-xs tracking-wide text-accent-soft sm:text-sm">
              {profile.positioning}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {profile.headline} {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-white"
              >
                View projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={profile.links.cv}
                download
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent/60"
              >
                <Download className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                Download CV
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md px-4 py-3 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 font-mono text-xs text-ink-subtle">
              <span>M.Tech AI &amp; Data Science · C-DAC Noida / GGSIPU</span>
              <span>B.Tech Information Technology</span>
              <a href={`mailto:${profile.email}`} className="hover:text-ink">
                {profile.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="eyebrow">What I build</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-border bg-surface p-6">
                  <Icon className="h-5 w-5 text-accent-soft" strokeWidth={1.6} aria-hidden="true" />
                  <h2 className="mt-5 text-base font-semibold tracking-tight text-ink">
                    {title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section id="featured" className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Selected engineering work"
            title="Featured projects"
            description="Systems built from first principles — each with a public repository, documented architecture, and real implementation details."
            action={{ href: "/projects", label: "All projects" }}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {primaryFeatured.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-5 rounded-xl border border-border bg-surface p-6 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow">More in the repository</p>
                  <p className="mt-2 text-sm text-ink-muted">
                    Earlier iterations and exploratory builds, documented with the same accuracy.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent-soft hover:text-ink"
                >
                  Browse all {projects.length} projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="mt-5 grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
                {otherProjects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group flex items-start justify-between gap-2 rounded-lg border border-border bg-canvas/60 p-3.5 transition-colors hover:border-border-strong"
                    >
                      <div>
                        <p className="text-sm font-medium text-ink">{project.name}</p>
                        <p className="mt-1 text-xs text-ink-subtle">{project.status}</p>
                      </div>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle transition-colors group-hover:text-accent-soft"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Skills */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Technical toolkit"
            title="Technologies I actually use"
            description="Grounded in the code and repositories above — not a keyword list of unfamiliar tools."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skills.map((group, i) => (
              <Reveal key={group.group} delay={(i % 3) * 0.05}>
                <div className="h-full rounded-xl border border-border bg-surface p-6">
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-accent-soft">
                    {group.group}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-border bg-canvas/60 px-2.5 py-1.5 text-xs text-ink-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Background"
            title="Education & experience"
            action={{ href: "/about", label: "About me" }}
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-subtle">
                Education
              </h3>
              <div className="mt-5 space-y-4">
                {profile.education.map((edu) => (
                  <div key={edu.degree} className="rounded-xl border border-border bg-surface p-6">
                    <p className="text-base font-medium text-ink">{edu.degree}</p>
                    {"institution" in edu && edu.institution && (
                      <p className="mt-1 text-sm text-accent-soft">{edu.institution}</p>
                    )}
                    {edu.detail && (
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {edu.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-subtle">
                Experience
              </h3>
              <div className="mt-5 space-y-4">
                {profile.experience.map((exp) => (
                  <div key={exp.title} className="rounded-xl border border-border bg-surface p-6">
                    <p className="text-base font-medium text-ink">{exp.title}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {exp.detail}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-border bg-canvas/60 px-2 py-1 font-mono text-[11px] text-ink-subtle"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <p className="eyebrow">Get in touch</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                    Let&apos;s build something useful.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                    Open to AI / ML, NLP, Python, applied AI, and backend engineering
                    opportunities. Reach out by email or inspect the work on GitHub.
                  </p>
                  <div className="mt-7">
                    <ContactEmail email={profile.email} />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface-raised px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface-raised px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </a>
                  <a
                    href={profile.links.cv}
                    download
                    className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    CV
                  </a>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-2 border-t border-border pt-5 text-xs text-ink-subtle">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Response to role enquiries and technical discussions.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
