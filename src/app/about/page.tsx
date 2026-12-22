import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/site";
import { Reveal } from "@/components/reveal";

export const metadata = pageMetadata(
  "About",
  "Background, education, experience, and engineering interests of Hemant Verma, AI / ML Engineer.",
  "/about"
);

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <p className="eyebrow">About</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">
          Engineering at the intersection of AI and reliable software.
        </h1>
        <p className="mt-7 text-base leading-relaxed text-ink-muted sm:text-lg">
          I&apos;m {profile.name}, an {profile.role.toLowerCase()} focused on applied
          NLP, Python backend engineering, and signal-processing systems. My M.Tech
          is in Artificial Intelligence &amp; Data Science, and I care about making
          intelligent systems explainable, resilient, and genuinely useful.
        </p>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {profile.intro}
        </p>
      </Reveal>

      <section className="mt-14 border-t border-border pt-10">
        <p className="eyebrow">Education</p>
        <div className="mt-6 space-y-4">
          {profile.education.map((edu) => (
            <div key={edu.degree} className="rounded-xl border border-border bg-surface p-6">
              <h2 className="text-lg font-medium text-ink">{edu.degree}</h2>
              {"institution" in edu && edu.institution && (
                <p className="mt-1 text-sm font-medium text-accent-soft">
                  {edu.institution}
                </p>
              )}
              {edu.detail && (
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {edu.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <p className="eyebrow">Experience</p>
        <div className="mt-6 space-y-4">
          {profile.experience.map((exp) => (
            <div key={exp.title} className="rounded-xl border border-border bg-surface p-6">
              <h2 className="text-lg font-medium text-ink">{exp.title}</h2>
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
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <p className="eyebrow">Certifications</p>
        <ul className="mt-6 space-y-3">
          {profile.certifications.map((cert) => (
            <li
              key={cert.name}
              className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-border bg-surface px-5 py-4"
            >
              <span className="text-sm font-medium text-ink">{cert.name}</span>
              <span className="font-mono text-xs text-ink-subtle">
                {cert.issuer} · {cert.date}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <p className="eyebrow">Technical interests</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {profile.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-ink-muted"
            >
              {interest}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <p className="eyebrow">How I work</p>
        <div className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
          <p>
            Prefer explicit interfaces and deterministic cores over implicit magic —
            whether that is a swappable job-source adapter, a timeout-bounded ML
            service, or a device-source abstraction for hardware-independent testing.
          </p>
          <p>
            Document limits honestly: synthetic training data is labelled as such,
            prototypes are separated from released applications, and no claim is made
            that research signal-processing tools are certified medical devices.
          </p>
        </div>
      </section>

      <div className="mt-14 flex flex-wrap gap-3 border-t border-border pt-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-white"
        >
          Explore projects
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
      </div>
    </div>
  );
}
