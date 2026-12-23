"use client";

import { useEffect, useState } from "react";
import { ExternalLink, FlaskConical, Lock, ShieldCheck } from "lucide-react";

type Model = { id: string; task: string; likes: number; downloads: number; private: boolean };
type HFState = { status: "ok" | "not_configured" | "error"; username?: string; space?: string | null; models?: Model[]; note?: string };

export function ModelLab() {
  const [data, setData] = useState<HFState | null>(null);
  useEffect(() => {
    fetch("/api/hf", { cache: "no-store" }).then((r) => r.json()).then(setData).catch(() => setData({ status: "error", note: "Could not reach API." }));
  }, []);

  const space = data?.space || process.env.NEXT_PUBLIC_HF_DEMO_SPACE;
  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-4 ${data?.status === "ok" ? "border-emerald-500/30 bg-emerald-500/5" : "border-border bg-surface/60"}`}>
        <div className="flex flex-wrap items-center gap-3">
          <span className={`h-2.5 w-2.5 rounded-full ${data?.status === "ok" ? "bg-emerald-400 animate-pulse" : "bg-ink-subtle"}`} />
          <p className="text-sm text-ink">
            {data?.status === "ok" ? `Connected to Hugging Face (${data.username || "configured"})` : "Hugging Face integration ready (server-configured)"}
          </p>
          <span className="font-mono text-[11px] text-ink-subtle">{data?.note || "Tokens/weights stay server-side. Only public model metadata is listed."}</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2"><FlaskConical className="h-4 w-4 text-accent" /><p className="eyebrow">Public demo slot</p></div>
          <h3 className="mt-3 text-lg font-semibold text-ink">Selected model demo (safe embed)</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            When a public Space is configured (<code className="font-mono text-[11px] text-ink-subtle">HF_DEMO_SPACE</code>), it embeds here. Private models/datasets/weights are never exposed.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-border bg-canvas">
            {space ? (
              <iframe src={`https://huggingface.co/spaces/${space}?embed=1`} title="Hugging Face demo" className="h-[420px] w-full" loading="lazy" />
            ) : (
              <div className="flex h-[320px] flex-col items-center justify-center gap-3 p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface"><FlaskConical className="h-5 w-5 text-ink-muted" /></div>
                <p className="text-sm font-medium text-ink">No public demo configured yet</p>
                <p className="max-w-md text-xs leading-relaxed text-ink-subtle">Set <span className="font-mono">HF_DEMO_SPACE</span> (e.g. <span className="font-mono">username/space-name</span>) as a server/public env to embed a selected public demo. Private spaces require HF auth and are not embedded client-side.</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="eyebrow">Models (public metadata)</p>
            <div className="mt-4 space-y-3">
              {(data?.models && data.models.length > 0) ? data.models.map((m) => (
                <a key={m.id} href={`https://huggingface.co/${m.id}`} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 rounded-xl border border-border bg-canvas px-4 py-3 hover:border-border-strong">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{m.id}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">{m.task} · ↓ {m.downloads} · ♥ {m.likes}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-ink-subtle" />
                </a>
              )) : (
                <div className="rounded-xl border border-dashed border-border bg-canvas px-4 py-6 text-sm text-ink-muted">
                  No public models loaded. Configure <span className="font-mono text-[11px]">HF_USERNAME</span> on the server to list public model metadata.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /><p className="eyebrow">Security boundary</p></div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
              {["HF_TOKEN is server-only (never NEXT_PUBLIC) and never sent to the browser.", "Only public model metadata is exposed; private models are filtered out.", "No model weights, datasets, or secrets are stored in this repo.", "Private inference can be proxied via a server route with auth + rate limits (not enabled by default)."].map((t) => (
                <li key={t} className="flex gap-3"><Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-subtle" /><span>{t}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
