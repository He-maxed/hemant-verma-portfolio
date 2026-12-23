"use client";

import { useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";

function makeEcg(points: number, noise: number) {
  const out: string[] = [];
  for (let i = 0; i < points; i++) {
    const t = i % 90;
    let v = 0;
    if (t > 10 && t < 18) v = 0.12 * Math.sin(((t - 10) / 8) * Math.PI); // P
    if (t === 24) v = -0.08;
    if (t === 26) v = 1.0; // R
    if (t === 28) v = -0.22;
    if (t > 38 && t < 52) v = 0.22 * Math.sin(((t - 38) / 14) * Math.PI); // T
    const n = noise * (Math.sin(i * 0.9) * 0.03 + Math.sin(i * 0.17) * 0.02);
    const y = 60 - (v + n) * 42;
    const x = (i / (points - 1)) * 900;
    out.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return out.join(" ");
}

export function EcgLab() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<"raw"|"filtered"|"peaks">("filtered");
  const raw = useMemo(() => makeEcg(360, 1), []);
  const filtered = useMemo(() => makeEcg(360, 0.05), []);
  const peaks = useMemo(() => {
    const pts: {x:number;y:number}[] = [];
    for (let i = 0; i < 360; i++) { if (i % 90 === 26) pts.push({ x: (i/359)*900, y: 18 }); }
    return pts;
  }, []);

  const path = stage === "raw" ? raw : filtered;
  const color = stage === "raw" ? "#d08770" : "#7dd3c7";

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
        <div>
          <span className="eyebrow">Signal lab (schematic)</span>
          <p className="mt-1 text-xs text-ink-subtle">Illustrative ECG waveform showing the filter ? R-peak concept. Not recorded patient data.</p>
        </div>
        <div className="flex gap-2">
          {(["raw","filtered","peaks"] as const).map((s) => (
            <button key={s} type="button" onClick={() => setStage(s)}
              className={`rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors ${stage===s ? "border-accent/60 bg-accent/10 text-ink" : "border-border bg-canvas-soft text-ink-muted hover:text-ink"}`}>
              {s === "raw" ? "Raw" : s === "filtered" ? "Filtered" : "R-peaks"}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-[#090b10] p-4 sm:p-6">
        <svg viewBox="0 0 900 120" className="h-auto w-full" role="img" aria-label="Schematic ECG waveform with processing stages">
          <defs>
            <pattern id="ecggrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1b2230" strokeWidth="0.8"/>
            </pattern>
          </defs>
          <rect width="900" height="120" fill="url(#ecggrid)" rx="8" />
          <line x1="0" y1="60" x2="900" y2="60" stroke="#263042" />
          <path d={path} fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" className={reduce ? "" : "transition-all"} />
          {stage === "peaks" && peaks.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="4.5" fill="#f5f7fb" />
              <circle cx={p.x} cy={p.y} r="9" fill="none" stroke="#8aa4ff" strokeWidth="1" opacity="0.8" />
              <line x1={p.x} y1={p.y+6} x2={p.x} y2={110} stroke="#8aa4ff" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.6" />
              <text x={p.x + 5} y={112} fill="#8992a1" fontSize="9" fontFamily="ui-monospace, monospace">R</text>
            </g>
          ))}
          {stage === "raw" && <text x="12" y="16" fill="#d08770" fontSize="10" fontFamily="ui-monospace, monospace">baseline wander + noise (illustrative)</text>}
          {stage === "filtered" && <text x="12" y="16" fill="#7dd3c7" fontSize="10" fontFamily="ui-monospace, monospace">after Butterworth HP/LP + notch (concept)</text>}
          {stage === "peaks" && <text x="12" y="16" fill="#8aa4ff" fontSize="10" fontFamily="ui-monospace, monospace">adaptive R-peak candidates (concept)</text>}
        </svg>
      </div>
      <div className="grid gap-4 border-t border-border px-5 py-4 text-xs text-ink-muted sm:grid-cols-3">
        <div><span className="text-ink">1. Filter</span><p className="mt-1 text-ink-subtle">High-pass removes baseline wander; low-pass + notch suppress EMG/mains noise.</p></div>
        <div><span className="text-ink">2. Detect</span><p className="mt-1 text-ink-subtle">QRS energy integration + adaptive sliding threshold finds R-peaks.</p></div>
        <div><span className="text-ink">3. Compute</span><p className="mt-1 text-ink-subtle">RR intervals ? HRV metrics (SDNN/RMSSD/pNN50) and EDR.</p></div>
      </div>
    </div>
  );
}
