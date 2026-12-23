"use client";
import { useState } from "react";
import { useReducedMotion } from "motion/react";

const nodes = [
  { id:"profile", label:"Profile facts", x:40,y:120,w:140, d:"Only real profile facts (skills, roles, constraints). No invention." },
  { id:"sources", label:"7 source adapters", x:220,y:40,w:150, d:"Greenhouse, Lever, Ashby, Remotive, Jobicy, Adzuna, JobGPT behind one interface." },
  { id:"normalize", label:"Normalize + dedupe", x:220,y:200,w:160, d:"Stable source-namespaced IDs + canonical URL merge into SQLite memory." },
  { id:"gate", label:"Gate / classify", x:430,y:120,w:140, d:"Work mode + geography + relevance + hard blockers (deterministic)." },
  { id:"llm", label:"Optional local LLM", x:620,y:40,w:150, d:"Ollama structured extraction only. Bounded use, never overrides hard rules." },
  { id:"score", label:"Deterministic score", x:620,y:200,w:160, d:"0–100 weighted fit, A–D tiers. Explainable components." },
  { id:"packet", label:"Packet + review", x:830,y:120,w:150, d:"Provenance-validated resume/answers. Human-in-loop assist. No submit." },
];
const edges = [["profile","gate"],["sources","normalize"],["normalize","gate"],["gate","llm"],["gate","score"],["llm","score"],["score","packet"]];
const byId = Object.fromEntries(nodes.map(n=>[n.id,n]));

export function SystemBlueprint() {
  const [active, setActive] = useState("score");
  const reduce = useReducedMotion();
  const a = byId[active];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-[#0b0d12]">
      <div className="absolute inset-0 bg-grid bg-grid-mask opacity-60" aria-hidden="true" />
      <div className="relative p-5 sm:p-7">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="eyebrow">System blueprint / job-agent</span>
          <span className="mono-label">deterministic core + optional LLM</span>
        </div>
        <svg viewBox="0 0 1020 280" className="h-auto w-full" role="img" aria-label="Job agent system blueprint diagram">
          <defs>
            <marker id="bp-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#687182"/></marker>
          </defs>
          {edges.map(([s,t]) => {
            const S=byId[s], T=byId[t]; const x1=S.x+S.w, y1=S.y+26, x2=T.x, y2=T.y+26; const mx=(x1+x2)/2;
            const hot = active===s || active===t;
            return <path key={s+t} d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`} fill="none" stroke={hot?"#8aa4ff":"#3a4150"} strokeWidth={hot?1.8:1} markerEnd="url(#bp-arrow)" className={reduce?"":"flow-dash"} opacity={hot?1:0.65}/>;
          })}
          {nodes.map(n => {
            const hot = active===n.id;
            return (
              <g key={n.id} transform={`translate(${n.x},${n.y})`} onMouseEnter={()=>setActive(n.id)} onClick={()=>setActive(n.id)} style={{cursor:"pointer"}}>
                <rect width={n.w} height={52} rx="10" fill={hot?"#171c26":"#11151c"} stroke={hot?"#8aa4ff":"#2f3744"} strokeWidth={hot?1.5:1} />
                <text x="14" y="22" fill="#f5f7fb" fontSize="12.5" fontFamily="ui-sans-serif,system-ui" fontWeight="600">{n.label}</text>
                <text x="14" y="39" fill="#8992a1" fontSize="9.5" fontFamily="ui-monospace,monospace">{n.id === "llm" ? "bounded / optional" : n.id === "packet" ? "human approves" : "deterministic"}</text>
              </g>
            );
          })}
        </svg>
        <div className="mt-4 rounded-xl border border-border bg-surface/70 p-4">
          <p className="mono-label mb-1">Selected: {a.label}</p>
          <p className="text-sm leading-relaxed text-ink-muted">{a.d}</p>
        </div>
      </div>
    </div>
  );
}
