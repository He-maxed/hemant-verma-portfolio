import Link from "next/link";
import { ArrowLeft, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "CV / Résumé",
  "Curriculum vitae of Hemant Verma, AI / ML Engineer — education, experience, projects, and technical skills.",
  "/cv"
);

export default function CvPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Home
        </Link>
        <a
          href={profile.links.cv}
          download
          className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-white"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download PDF
        </a>
      </div>

      <article className="mt-8 rounded-2xl border border-border bg-surface p-7 sm:p-12">
        <header className="border-b border-border pb-8">
          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-2 font-mono text-xs text-accent-soft sm:text-sm">
            {profile.positioning}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-muted">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-ink">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.email}
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              github.com/He-maxed
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              linkedin.com/in/hemaxed
            </a>
          </div>
        </header>

        <section className="mt-8">
          <h2 className="eyebrow">Profile</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {profile.intro}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="eyebrow">Education</h2>
          <div className="mt-4 space-y-4">
            {profile.education.map((edu) => (
              <div key={edu.degree}>
                <p className="text-sm font-medium text-ink">{edu.degree}</p>
                {"institution" in edu && edu.institution && (
                  <p className="mt-0.5 text-xs text-accent-soft">{edu.institution}</p>
                )}
                {edu.detail && (
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{edu.detail}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="eyebrow">Experience</h2>
          <div className="mt-4 space-y-4">
            {profile.experience.map((exp) => (
              <div key={exp.title}>
                <p className="text-sm font-medium text-ink">{exp.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{exp.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="eyebrow">Certifications</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            {profile.certifications.map((cert) => (
              <li key={cert.name}>
                <span className="text-ink">{cert.name}</span> — {cert.issuer} ({cert.date})
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="eyebrow">Selected projects</h2>
          <div className="mt-4 space-y-4">
            {featuredProjects.map((p) => (
              <div key={p.slug}>
                <p className="text-sm font-medium text-ink">
                  {p.name} <span className="font-normal text-ink-subtle">— {p.subtitle}</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {p.highlights.slice(0, 2).join(" ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="eyebrow">Technical skills</h2>
          <div className="mt-4 space-y-2.5">
            {profile.skills.map((group) => (
              <p key={group.group} className="text-sm leading-relaxed text-ink-muted">
                <span className="font-medium text-ink">{group.group}:</span>{" "}
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
