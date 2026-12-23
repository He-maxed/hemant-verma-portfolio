import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Download, Github, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { portfolioTotals, repoMetrics } from "@/data/metrics";
import { pageMetadata } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { MetricCounter } from "@/components/visuals/metric-counter";
import { SystemBlueprint } from "@/components/showcase/system-blueprint";
import { InteractiveArchitecture } from "@/components/showcase/interactive-architecture";
import { EcgLab } from "@/components/showcase/ecg-lab";
import { RepoMetricsChart } from "@/components/charts/repo-metrics-chart";
import { LanguageMixChart } from "@/components/charts/language-mix-chart";
import { ScoreWeightsChart } from "@/components/charts/score-weights-chart";

export const metadata = pageMetadata(
  "Hemant Verma — AI / ML Engineer",
  "Engineering portfolio of Hemant Verma: applied AI systems, deterministic LLM workflows, full-stack ML products, and Android ECG signal processing. Built from real public repositories.",
  "/"
);

const flagship = ["job-agent", "taskflow-ai", "polar-app", "polar-open-source-app"]
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter(Boolean) as typeof projects;

const proof = [
  { label: "Public repos engineered", value: portfolioTotals.reposShown, suffix: "" , note: "Authored repositories represented with verified case studies." },
  { label: "Source files across repos", value: portfolioTotals.totalFiles, suffix: "+", note: "Counted from repository trees (GitHub API)." },
  { label: "Total commits (shown repos)", value: portfolioTotals.totalCommits, suffix: "", note: "Public commit history across the showcased repositories." },
  { label: "Pytest cases (job-agent)", value: 472, suffix: "", note: "Collected locally from the job_agent test suite (22 modules)." },
];

const capabilities = [
  { name: "Applied AI / NLP", detail: "Local LLM integration (Ollama), text classification (FastAI), structured extraction with guardrails and fallback behavior.", tools: ["Ollama", "FastAI", "Hugging Face concepts", "Prompt constraints"] },
  { name: "Backend systems", detail: "Deterministic pipelines, REST APIs, auth, per-user isolation, and service boundaries that fail safely.", tools: ["Python", "Django/DRF", "Flask", "FastAPI", "PostgreSQL/SQLite"] },
  { name: "Signal processing / Android", detail: "BLE data acquisition, real-time filtering, R-peak/HRV computation, and on-device visualization/export.", tools: ["Kotlin", "Jetpack Compose", "Polar SDK", "Room", "Canvas/PDF"] },
  { name: "Engineering discipline", detail: "Tests, typed interfaces, evidence/provenance rules, and measurable repo-backed claims over hype.", tools: ["pytest", "Ruff", "GitHub Actions", "Docker"] },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid bg-grid-mask opacity-70" aria-hidden="true" />
        <div className="absolute left-1/2 top-[-120px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/12 blur-[140px]" aria-hidden="true" />
        <div className="absolute bottom-0 right-[-10%] h-[360px] w-[360px] rounded-full bg-[#7dd3c7]/8 blur-[120px]" aria-hidden="true" />
        <div className="relative mx-auto grid min-h-[78svh] max-w-7xl items-end gap-10 px-5 pb-14 pt-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-28">
          <div>
            <Reveal><p className="eyebrow">Engineering portfolio / 2026</p></Reveal>
            <Reveal delay={0.05}>
              <h1 className="display mt-5 max-w-3xl text-balance">
                <span className="text-ink">Hemant Verma.</span>
                <span className="block text-ink-muted">I build AI systems that hold up under inspection.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {profile.positioning}. M.Tech in AI &amp; Data Science. I design applied ML and backend systems
                where the architecture, trade-offs, and evidence are visible — from deterministic LLM workflows
                to on-device ECG signal processing.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="#work" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas transition hover:bg-white">
                  Explore the work <ArrowDownRight className="h-4 w-4" />
                </Link>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/70 px-6 py-3 text-sm font-medium text-ink transition hover:border-accent/50 hover:bg-surface-raised">
                  <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
                </a>
                <a href={profile.links.cv} download className="inline-flex items-center gap-2 rounded-full px-2 py-3 text-sm text-ink-muted transition hover:text-ink">
                  <Download className="h-4 w-4" /> Download CV
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-wide text-ink-subtle">
                <span className="text-ink-muted">Python</span><span>/</span>
                <span className="text-ink-muted">Kotlin</span><span>/</span>
                <span className="text-ink-muted">Django + FastAPI/Flask</span><span>/</span>
                <span className="text-ink-muted">ML + NLP</span><span>/</span>
                <span className="text-ink-muted">Signal processing</span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="min-w-0">
            <SystemBlueprint />
          </Reveal>
        </div>

        {/* proof strip */}
        <div className="relative border-t border-border bg-surface/40">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border sm:grid-cols-4">
            {proof.map((p) => (
              <div key={p.label} className="bg-canvas px-5 py-6 sm:px-8">
                <div className="metric-value text-ink"><MetricCounter value={p.value} suffix={p.suffix} /></div>
                <p className="mt-2 text-sm font-medium text-ink-muted">{p.label}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-subtle">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK / FLAGSHIP */}
      <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title mt-4 text-balance">Four systems. Each built for a real constraint.</h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              Not a card grid — a technical walkthrough. Every project below is backed by a public repository,
              real architecture, and measured properties. No fabricated users, accuracy claims, or metrics.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-24 sm:space-y-32">
          {flagship.map((project, index) => (
            <Reveal key={project.slug}>
              <article className="grid gap-8 border-t border-border pt-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-12">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent">0{index + 1}</span>
                    <span className="h-px w-8 bg-border-strong" />
                    <span className="eyebrow">{project.category}</span>
                  </div>
                  <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">{project.name}</h3>
                  <p className="mt-3 text-base font-medium text-ink-muted">{project.subtitle}</p>
                  <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">{project.summary}</p>

                  <div className="mt-7 space-y-3">
                    {project.highlights.slice(0, 3).map((h) => (
                      <div key={h} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.stack.slice(0, 5).map((s) => (
                      <span key={s} className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-ink-muted">{s}</span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link href={"/projects/" + project.slug} className="inline-flex items-center gap-2 text-sm font-medium text-ink transition hover:text-accent">
                      Read case study <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-ink-muted transition hover:text-ink">
                      Source <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {project.slug === "job-agent" && (
                    <p className="mt-6 rounded-lg border border-border bg-surface/60 px-4 py-3 text-[11px] leading-relaxed text-ink-subtle">
                      <span className="text-ink-muted">Safety boundary:</span> no automated submission. Browser assist fills only provenance-backed fields and stops before submit.
                    </p>
                  )}
                  {project.slug === "taskflow-ai" && (
                    <p className="mt-6 rounded-lg border border-border bg-surface/60 px-4 py-3 text-[11px] leading-relaxed text-ink-subtle">
                      <span className="text-ink-muted">Model note:</span> priority classifier is a compact FastAI AWD_LSTM trained on a synthetic demo dataset (per repo docs) — shown as an engineering integration, not a benchmark claim.
                    </p>
                  )}
                  {(project.slug === "polar-app" || project.slug === "polar-open-source-app") && (
                    <p className="mt-6 rounded-lg border border-border bg-surface/60 px-4 py-3 text-[11px] leading-relaxed text-ink-subtle">
                      <span className="text-ink-muted">Disclaimer:</span> engineering/research software for signal exploration — not a certified medical device.
                    </p>
                  )}
                </div>

                <div className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:self-start">
                  <div className="relative">
                    <div className="absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-b from-accent/10 via-transparent to-transparent blur-2xl" aria-hidden="true" />
                    <InteractiveArchitecture project={project} />
                  </div>
                  {project.slug === "job-agent" && (
                    <div className="rounded-2xl border border-border bg-surface p-5">
                      <div className="mb-4 flex items-end justify-between gap-4">
                        <div>
                          <p className="eyebrow">Deterministic scoring model</p>
                          <p className="mt-1 text-sm text-ink-muted">5 weighted components (0–100) + hard blockers. Extracted from <code className="font-mono text-[11px] text-ink-subtle">score.py</code>.</p>
                        </div>
                        <span className="mono-label">real weights</span>
                      </div>
                      <ScoreWeightsChart />
                    </div>
                  )}
                  {project.slug === "taskflow-ai" && project.visuals && (
                    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                      <div className="flex items-center justify-between border-b border-border px-5 py-3">
                        <span className="eyebrow">Product surface / real repo assets</span>
                        <span className="mono-label">not a mockup</span>
                      </div>
                      <div className="grid gap-px bg-border sm:grid-cols-2">
                        {project.visuals.map((v) => (
                          <figure key={v.src} className="group relative bg-canvas-soft">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={v.src} alt={v.alt} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" loading="lazy" />
                            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-[10px] text-white/80 opacity-0 transition group-hover:opacity-100">Repository asset</figcaption>
                          </figure>
                        ))}
                      </div>
                      <p className="px-5 py-3 text-[11px] text-ink-subtle">Actual repository assets from TaskFlow-AI (public/assets). The ML accuracy number in README is from a synthetic demo dataset and is intentionally not presented as a benchmark.</p>
                    </div>
                  )}
                  {project.slug === "polar-app" && <EcgLab />}
                  {project.slug === "polar-open-source-app" && (
                    <div className="grid gap-4 sm:grid-cols-3">
                      {[
                        { k: "130 Hz", v: "ECG sample rate", d: "Raw ECG via Polar PMD service (per repo)." },
                        { k: "2", v: "Device sources", d: "Real BLE + simulated P-QRS-T through one pipeline." },
                        { k: "PDF", v: "Native export", d: "Multi-page Holter report via android.graphics.pdf.PdfDocument." },
                      ].map((m) => (
                        <div key={m.k} className="rounded-2xl border border-border bg-surface p-5">
                          <p className="text-2xl font-semibold tracking-tight text-ink">{m.k}</p>
                          <p className="mt-1 text-sm font-medium text-ink-muted">{m.v}</p>
                          <p className="mt-2 text-[11px] leading-relaxed text-ink-subtle">{m.d}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
            <p className="text-sm text-ink-muted">Also built: <Link className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent" href="/projects/polarecg-app">PolarECG-APP</Link>, <Link className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent" href="/projects/laughing-carnival">laughing-carnival</Link>, <Link className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent" href="/projects/kaibot">KAIBOT</Link> <span className="text-ink-subtle">(prototypes/early)</span>.</p>
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent">All projects <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>
      </section>

      {/* EVIDENCE / METRICS */}
      <section className="border-y border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:items-end">
              <div>
                <p className="eyebrow">Evidence, not decoration</p>
                <h2 className="section-title mt-4 text-balance">Measured from real repositories.</h2>
                <p className="mt-5 text-base leading-relaxed text-ink-muted">
                  These charts are generated from public GitHub repository metadata and local source inspection (file counts, language bytes, commit counts, collected tests). No engagement metrics, no invented performance numbers.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-canvas/60 p-5">
                <p className="mono-label mb-3">What is intentionally not shown</p>
                <ul className="grid gap-2 text-sm text-ink-muted sm:grid-cols-2">
                  {["No fake \"users served\"", "No fabricated accuracy/benchmarks", "No invented revenue/impact", "No private model weights or secrets"].map((x) => (
                    <li key={x} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-subtle" />{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow">Codebase size</p>
                    <p className="mt-1 text-sm text-ink-muted">Source files per showcased repository (tree count).</p>
                  </div>
                  <span className="mono-label">files</span>
                </div>
                <RepoMetricsChart repos={repoMetrics} metric="files" />
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow">Commit history</p>
                    <p className="mt-1 text-sm text-ink-muted">Public commits per showcased repository.</p>
                  </div>
                  <span className="mono-label">commits</span>
                </div>
                <RepoMetricsChart repos={repoMetrics} metric="commits" />
              </div>
            </Reveal>
            <Reveal>
              <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-2">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow">Language composition</p>
                    <p className="mt-1 text-sm text-ink-muted">GitHub linguist byte breakdown per repo (100% = that repo's tracked code bytes). Shows real polyglot range.</p>
                  </div>
                  <div className="flex flex-wrap gap-3 font-mono text-[10px] text-ink-subtle">
                    {[["Python","#7aa2f7"],["Kotlin","#b48ead"],["TS","#5eead4"],["HTML","#d08770"],["JS","#ebcb8b"]].map(([n,c]) => (
                      <span key={n} className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{backgroundColor:c}} />{n}</span>
                    ))}
                  </div>
                </div>
                <LanguageMixChart />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Capabilities</p>
            <h2 className="section-title mt-4 text-balance">Built across the stack, grounded in fundamentals.</h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              The through-line: take a messy real input (jobs, tasks, biosignals) and turn it into a reliable, inspectable system.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {capabilities.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.04}>
              <div className="h-full bg-canvas p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">{c.name}</h3>
                  <span className="font-mono text-xs text-ink-subtle">0{i + 1}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{c.detail}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.tools.map((t) => <span key={t} className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-subtle">{t}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT / CREDENTIALS */}
      <section className="border-t border-border bg-surface/20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.45fr_0.55fr]">
          <Reveal>
            <div>
              <p className="eyebrow">About</p>
              <h2 className="section-title mt-4 text-balance">Engineer first. Clear about what's real.</h2>
              <p className="mt-6 text-base leading-relaxed text-ink-muted">{profile.intro}</p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">The focus is practical engineering: deterministic systems where correctness matters, and ML components that are bounded, testable, and honest about their limits.</p>
              <div className="mt-8 flex items-center gap-2 text-sm text-ink-muted">
                <MapPin className="h-4 w-4 text-ink-subtle" /> {profile.location}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50">
                  Full about <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={profile.links.cv} download className="inline-flex items-center gap-2 rounded-full px-2 py-2.5 text-sm text-ink-muted transition hover:text-ink">
                  <Download className="h-4 w-4" /> CV
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="eyebrow">Education</p>
                <div className="mt-4 space-y-4">
                  {profile.education.map((e) => (
                    <div key={e.degree} className="border-b border-border pb-4 last:border-0 last:pb-0">
                      <p className="text-sm font-medium text-ink">{e.degree}</p>
                      {"institution" in e && e.institution && <p className="mt-1 text-sm text-ink-muted">{e.institution}</p>}
                      <p className="mt-1 text-xs text-ink-subtle">{e.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="eyebrow">Selected certifications</p>
                <ul className="mt-4 space-y-2">
                  {profile.certifications.slice(0, 4).map((c) => (
                    <li key={c.name} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span><span className="text-ink-muted">{c.name}</span> <span className="text-ink-subtle">· {c.issuer}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12">
              <div className="absolute right-[-80px] top-[-80px] h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="eyebrow">Contact</p>
                  <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">Let's build something that actually works.</h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
                    Open to AI/ML engineering, applied NLP, and backend roles. The fastest way to reach me is email.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={"mailto:" + profile.email} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas transition hover:bg-white">
                    <Mail className="h-4 w-4" /> Email me
                  </a>
                  <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-canvas px-6 py-3 text-sm font-medium text-ink transition hover:border-accent/50">
                    LinkedIn <ArrowUpRight className="h-4 w-4 text-ink-subtle" />
                  </a>
                </div>
              </div>
              <div className="relative mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 font-mono text-[11px] text-ink-subtle">
                <a className="hover:text-ink" href={"mailto:" + profile.email}>{profile.email}</a>
                <a className="hover:text-ink" href={profile.links.github} target="_blank" rel="noopener noreferrer">github.com/He-maxed</a>
                <span>{profile.location}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
