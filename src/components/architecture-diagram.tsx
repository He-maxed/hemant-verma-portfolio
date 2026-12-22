import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { EcgWaveform } from "@/components/ecg-waveform";

export function ArchitectureDiagram({
  project,
}: {
  project: Pick<Project, "architecture" | "diagram">;
}) {
  const { stages, caption } = project.architecture;
  const showWaveform =
    project.diagram === "polar-ble" ||
    project.diagram === "holter" ||
    project.diagram === "ecg-logger";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="eyebrow">Architecture &amp; workflow</span>
        <span className="font-mono text-[11px] text-ink-subtle">
          {stages.length} stages
        </span>
      </div>

      {showWaveform && (
        <div className="border-b border-border bg-canvas/50 px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
              ECG signal path · 130 Hz
            </span>
            <span className="font-mono text-[10px] text-ink-subtle">
              P · QRS · T
            </span>
          </div>
          <EcgWaveform />
        </div>
      )}

      <div className="p-5 sm:p-6">
        <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage, index) => (
            <li key={stage.title} className="relative">
              <div className="h-full rounded-lg border border-border bg-canvas/60 p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-border-strong bg-surface-raised font-mono text-[10px] text-accent-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium text-ink">{stage.title}</span>
                </div>
                <p className="mt-2 pl-7 text-xs leading-relaxed text-ink-muted">
                  {stage.detail}
                </p>
              </div>
              {index < stages.length - 1 && (
                <ArrowRight
                  className="absolute -right-2.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-ink-subtle lg:block"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>
        <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-ink-subtle">
          {caption}
        </p>
      </div>
    </div>
  );
}
