import { Github } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/site";
import { ProjectFilter } from "@/components/project-filter";
import { Reveal } from "@/components/reveal";

export const metadata = pageMetadata(
  "Projects",
  "Engineering case studies by Hemant Verma: applied AI agents, full-stack ML systems, and Android ECG signal processing.",
  "/projects"
);

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <p className="eyebrow">Engineering portfolio</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">
          Projects
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
          Public repositories with real implementations, documented trade-offs, and
          honest status labels. Featured systems are distinguished from early
          prototypes and exploratory builds.
        </p>
      </Reveal>

      <div className="mt-12">
        <ProjectFilter projects={projects} />
      </div>

      <Reveal>
        <div className="mt-14 flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-ink">
              Looking at the full GitHub profile?
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Source code, release artifacts, CI workflows, and documentation are public.
            </p>
          </div>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-border-strong bg-surface-raised px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            github.com/He-maxed
          </a>
        </div>
      </Reveal>
    </div>
  );
}
