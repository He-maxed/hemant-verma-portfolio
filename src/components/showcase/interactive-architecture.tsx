"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";

type Node = { id: string; title: string; detail: string; x: number; y: number; w?: number };
type Edge = [string, string];

function layout(project: Project): { nodes: Node[]; edges: Edge[]; note: string } {
  const kind = project.diagram;
  if (kind === "agent-pipeline") {
    return {
      note: "Deterministic core. LLM is optional and never overrides hard blockers/rules.",
      nodes: [
        { id:"sources", title:"Job sources", detail:"7 adapters (Greenhouse/Lever/Ashby/Remotive/Jobicy/Adzuna/JobGPT) behind JobSource interface.", x:40,y:70,w:150 },
        { id:"discover", title:"Discovery", detail:"Company-name -> verified ATS board candidates; cached catalog; rate-limited probing.", x:230,y:40,w:140 },
        { id:"normalize", title:"Normalize/Dedupe", detail:"Source-namespaced stable IDs; merge only identical IDs/canonical URLs; SQLite memory.", x:230,y:140,w:170 },
        { id:"gate", title:"Gate & classify", detail:"Work mode, geography, relevance, hard blockers (clearance/citizenship etc.).", x:450,y:90,w:160 },
        { id:"llm", title:"Optional LLM", detail:"Local Ollama structured extraction only. Failure never aborts pipeline.", x:650,y:40,w:150 },
        { id:"score", title:"Deterministic score", detail:"0–100 weighted fit (role/skill/domain/req/location) + A–D tiers. Explainable.", x:650,y:150,w:170 },
        { id:"human", title:"Human review", detail:"Tailor packet + browser assist fills provenance-backed fields only. NO submit action.", x:860,y:90,w:170 },
      ],
      edges: [["sources","discover"],["sources","normalize"],["discover","normalize"],["normalize","gate"],["gate","llm"],["gate","score"],["llm","score"],["score","human"]],
    };
  }
  if (kind === "taskflow") {
    return {
      note: "Web app and ML service are independent. ML timeout/failure falls back to manual priority (non-blocking).",
      nodes: [
        { id:"ui", title:"Browser UI", detail:"Bootstrap templates + Kanban drag/drop + analytics dashboard.", x:40,y:90,w:140 },
        { id:"django", title:"Django + DRF", detail:"Auth, per-user isolation, CRUD/search/filter, Kanban PATCH, analytics, audit log.", x:230,y:90,w:160 },
        { id:"db", title:"PostgreSQL", detail:"Users, Categories, Tasks, PriorityPredictionLog (SQLite used in sandbox tests).", x:430,y:40,w:150 },
        { id:"client", title:"ml_client.py", detail:"HTTP call with 3s timeout, payload validation, safe fallback (available=False).", x:430,y:150,w:160 },
        { id:"flask", title:"Flask ML API", detail:"/predict-priority, /health, /model-info. Independent microservice.", x:640,y:150,w:150 },
        { id:"model", title:"FastAI model", detail:"Compact AWD_LSTM text classifier (LOW/MEDIUM/HIGH). Synthetic-demo training data.", x:830,y:150,w:160 },
      ],
      edges: [["ui","django"],["django","db"],["django","client"],["client","flask"],["flask","model"]],
    };
  }
  if (kind === "polar-ble") {
    return {
      note: "On-device signal processing. Schematic visualization; not a certified medical device.",
      nodes: [
        { id:"sensor", title:"Polar H10", detail:"BLE GATT stream: raw ECG @130Hz + RR/HR.", x:40,y:95,w:130 },
        { id:"ble", title:"BLE layer", detail:"PolarBleSdkWrapper / BleManager / BleService expose streams via Kotlin Flows.", x:210,y:95,w:160 },
        { id:"dsp", title:"DSP filters", detail:"Butterworth HP (0.5Hz) + LP (40Hz) + 50/60Hz notch; QRS energy integration.", x:420,y:45,w:170 },
        { id:"rpeak", title:"R-peak detect", detail:"Adaptive 8s sliding-block threshold, 0.26s refractory, local amplitude refinement.", x:420,y:155,w:170 },
        { id:"hrv", title:"HRV + EDR", detail:"RR artifact filter (300-2000ms), SDNN/RMSSD/pNN50/lnRMSSD, ECG-derived respiration.", x:640,y:95,w:170 },
        { id:"ui", title:"Compose UI", detail:"Realtime ECG canvas, HR trend, HRV/activity/wave views, Room saved sessions.", x:850,y:95,w:160 },
      ],
      edges: [["sensor","ble"],["ble","dsp"],["dsp","rpeak"],["rpeak","hrv"],["hrv","ui"],["ble","ui"]],
    };
  }
  if (kind === "holter") {
    return {
      note: "Same pipeline runs on real BLE hardware or simulated P-QRS-T source (hardware-independent).",
      nodes: [
        { id:"src", title:"Device source", detail:"PolarDeviceSource: real H10 BLE (130Hz ECG, RR, HR) OR SimulatedPolarDeviceSource.", x:40,y:95,w:160 },
        { id:"svc", title:"Foreground service", detail:"PolarRecordingService keeps recording alive with screen off (persistent notification).", x:250,y:95,w:170 },
        { id:"analysis", title:"EcgAnalysisEngine", detail:"Filter + R-peaks + RR filtering + SDNN/RMSSD/pNN50/pNN200/lnRMSSD + beat labels (N/PVC/PAC).", x:470,y:95,w:190 },
        { id:"store", title:"Room + raw files", detail:"Session metrics + EventEntity flags; PolarRecorder-compatible raw .txt export.", x:700,y:45,w:160 },
        { id:"ui", title:"4 inspection screens", detail:"Results, HRV/respiration, activity/heart zones, QRS waveform inspector (custom Canvas).", x:700,y:155,w:180 },
        { id:"pdf", title:"PDF report", detail:"Native android.graphics.pdf.PdfDocument multi-page Holter report export.", x:920,y:100,w:120 },
      ],
      edges: [["src","svc"],["svc","analysis"],["analysis","store"],["analysis","ui"],["store","pdf"],["ui","pdf"]],
    };
  }
  if (kind === "ecg-logger") {
    return {
      note: "Early compact implementation focused on reliable capture + printable ECG/HR report.",
      nodes: [
        { id:"ble", title:"Polar BLE", detail:"Polar BLE SDK 5.7.0 scan/connect; ECG/HR callbacks -> Kotlin Flows.", x:40,y:95,w:140 },
        { id:"svc", title:"Foreground svc", detail:"Keeps BLE alive while recording (screen-off safe).", x:220,y:95,w:140 },
        { id:"vm", title:"EcgViewModel", detail:"Ring buffer drives live 8-second window @130Hz + 1s BPM overlay.", x:400,y:95,w:150 },
        { id:"room", title:"Room DB", detail:"Sessions/samples persisted locally.", x:590,y:45,w:130 },
        { id:"ui", title:"Monitor UI", detail:"Scan, live chart (MPAndroidChart), session history.", x:590,y:155,w:150 },
        { id:"pdf", title:"iText PDF", detail:"A4 landscape: 4 strips x 8s/page, dual axes (mV + 0-200 bpm), mm:ss.SSS.", x:780,y:95,w:170 },
      ],
      edges: [["ble","svc"],["svc","vm"],["vm","room"],["vm","ui"],["room","pdf"]],
    };
  }
  return {
    note: "Exploratory/early project; architecture shown at a high level.",
    nodes: [
      { id:"a", title:"Input", detail: project.architecture.stages[0]?.detail || "", x:80,y:100,w:150 },
      { id:"b", title:"Core logic", detail: project.architecture.stages[1]?.detail || "", x:300,y:100,w:160 },
      { id:"c", title:"State", detail: project.architecture.stages[2]?.detail || "", x:520,y:100,w:150 },
      { id:"d", title:"Output", detail: project.architecture.stages[3]?.detail || project.architecture.stages[2]?.detail || "", x:730,y:100,w:150 },
    ],
    edges: [["a","b"],["b","c"],["c","d"]],
  };
}

export function InteractiveArchitecture({ project, accent = "#8aa4ff" }: { project: Project; accent?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { nodes, edges, note } = layout(project);
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const activeNode = active ? byId[active] : null;
  const W = 1060;
  const H = 240;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="eyebrow">Interactive system architecture</span>
        <span className="mono-label">{reduce ? "static" : "hover / click nodes"}</span>
      </div>
      <div className="bg-canvas-soft/60 p-4 sm:p-6">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Architecture diagram for ${project.name}`}>
          <defs>
            <marker id={`arrow-${project.slug}`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#5a6272" />
            </marker>
            <filter id={`glow-${project.slug}`}>
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          {edges.map(([a,b], i) => {
            const A = byId[a]; const B = byId[b];
            if (!A || !B) return null;
            const ax = A.x + (A.w||150); const ay = A.y + 28;
            const bx = B.x; const by = B.y + 28;
            const mx = (ax + bx) / 2;
            const d = `M ${ax} ${ay} C ${mx} ${ay}, ${mx} ${by}, ${bx} ${by}`;
            const hot = active === a || active === b;
            return (
              <g key={`${a}-${b}`}>
                <path d={d} fill="none" stroke={hot ? accent : "#3a4150"} strokeWidth={hot ? 1.8 : 1}
                  markerEnd={`url(#arrow-${project.slug})`} className={reduce ? "" : "flow-dash"} opacity={hot ? 1 : 0.65} />
                {!reduce && (
                  <circle r={hot ? 2.8 : 2} fill={hot ? accent : "#8aa4ff"} opacity={hot ? 0.95 : 0.45}>
                    <animateMotion dur={`${2.4 + (i % 3) * 0.5}s`} repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}
          {nodes.map((n) => {
            const hot = active === n.id;
            return (
              <g key={n.id} transform={`translate(${n.x},${n.y})`}
                onMouseEnter={() => setActive(n.id)} onMouseLeave={() => setActive(null)}
                onClick={() => setActive((v) => v === n.id ? null : n.id)}
                tabIndex={0} role="button" aria-pressed={hot}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive((v)=>v===n.id?null:n.id); } }}
                style={{ cursor: "pointer" }}>
                <rect width={n.w || 150} height={56} rx="10"
                  fill={hot ? "#181d27" : "#12161d"} stroke={hot ? accent : "#2e3440"} strokeWidth={hot ? 1.5 : 1}
                  filter={hot ? `url(#glow-${project.slug})` : undefined} />
                <circle cx="16" cy="18" r="4" fill={hot ? accent : "#5a6272"} />
                <text x="28" y="22" fill="#f5f7fb" fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="600">{n.title}</text>
                <text x="16" y="42" fill="#8992a1" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">
                  {(n.detail.length > 28 ? n.detail.slice(0, 28) + "?" : n.detail)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="grid gap-0 border-t border-border md:grid-cols-[1fr_auto]">
        <div className="p-5">
          <p className="mono-label mb-2">{activeNode ? "Selected component" : "How to read this"}</p>
          {activeNode ? (
            <motion.div key={activeNode.id} initial={reduce?false:{opacity:0,y:4}} animate={{opacity:1,y:0}}>
              <p className="text-sm font-medium text-ink">{activeNode.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{activeNode.detail}</p>
            </motion.div>
          ) : (
            <p className="text-sm leading-relaxed text-ink-muted">Hover or click a component to inspect its role. Arrows show primary data/control flow. {note}</p>
          )}
        </div>
        <div className="border-t border-border p-5 md:border-l md:border-t-0">
          <p className="mono-label mb-2">Components</p>
          <div className="flex flex-wrap gap-2 md:max-w-[260px]">
            {nodes.map((n) => (
              <button key={n.id} type="button" onClick={() => setActive((v)=>v===n.id?null:n.id)}
                className={`rounded-md border px-2.5 py-1.5 text-[11px] transition-colors ${active===n.id ? "border-accent/60 bg-accent/10 text-ink" : "border-border bg-canvas-soft text-ink-muted hover:text-ink"}`}>
                {n.title}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="border-t border-border px-5 py-3 text-[11px] leading-relaxed text-ink-subtle">{note}</p>
    </div>
  );
}
