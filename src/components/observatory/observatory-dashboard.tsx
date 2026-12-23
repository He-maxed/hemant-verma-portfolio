"use client";

import { useEffect, useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, Cpu, Gauge, HardDrive, Shield, Thermometer, Zap } from "lucide-react";

type Telemetry = {
  status: "ok" | "not_configured" | "error";
  timestamp?: string;
  gpu?: { name: string; utilization: number; vramUsed: number; vramTotal: number; temperature: number; power: number; powerLimit?: number };
  cpu?: { utilization: number; name?: string };
  memory?: { used: number; total: number };
  note?: string;
};

type Point = { t: string; gpu: number; vram: number; temp: number; power: number; cpu: number; ram: number };

const sample: Point[] = Array.from({ length: 24 }).map((_, i) => ({
  t: `${i}`,
  gpu: 18 + Math.round(22 * Math.sin(i / 3) + (i > 14 ? 28 : 0)),
  vram: 3.2 + (i > 14 ? 2.8 : i * 0.05),
  temp: 44 + Math.round(10 * Math.sin(i / 4) + (i > 14 ? 9 : 0)),
  power: 45 + Math.round(35 * Math.sin(i / 3.5) + (i > 14 ? 55 : 0)),
  cpu: 12 + Math.round(18 * Math.sin(i / 2.5 + 1)),
  ram: 9.5 + i * 0.08,
}));

function Stat({ label, value, sub, icon: Icon }: { label: string; value: string; sub: string; icon: any }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="mono-label">{label}</p>
        <Icon className="h-4 w-4 text-ink-subtle" />
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-xs leading-relaxed text-ink-subtle">{sub}</p>
    </div>
  );
}

export function ObservatoryDashboard() {
  const [data, setData] = useState<Telemetry | null>(null);
  const [history, setHistory] = useState<Point[]>([]);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/telemetry", { cache: "no-store" });
        const json = (await res.json()) as Telemetry;
        if (!alive) return;
        setData(json);
        if (json.status === "ok" && json.gpu && json.cpu && json.memory) {
          const p: Point = {
            t: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
            gpu: json.gpu.utilization,
            vram: json.gpu.vramUsed,
            temp: json.gpu.temperature,
            power: json.gpu.power,
            cpu: json.cpu.utilization,
            ram: json.memory.used,
          };
          setHistory((h) => [...h.slice(-59), p]);
        }
      } catch {
        if (alive) setData({ status: "error", note: "Could not reach telemetry endpoint." });
      }
    };
    load();
    const id = setInterval(load, 5000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  const live = data?.status === "ok";
  const chart = history.length > 1 ? history : sample;
  const gpu = data?.gpu;
  const cpu = data?.cpu;
  const mem = data?.memory;

  const stats = useMemo(() => ([
    { label: "GPU utilization", value: live && gpu ? `${gpu.utilization}%` : "—", sub: live && gpu ? gpu.name : "RTX 3070 Ti (configured target)", icon: Gauge },
    { label: "VRAM", value: live && gpu ? `${gpu.vramUsed.toFixed(1)} / ${gpu.vramTotal} GB` : "— / 8 GB", sub: "Dedicated GPU memory", icon: HardDrive },
    { label: "Temperature", value: live && gpu ? `${gpu.temperature}°C` : "— °C", sub: "Core thermal reading", icon: Thermometer },
    { label: "Power draw", value: live && gpu ? `${gpu.power} W` : "— W", sub: live && gpu?.powerLimit ? `Limit ${gpu.powerLimit} W` : "Board power", icon: Zap },
    { label: "CPU utilization", value: live && cpu ? `${cpu.utilization}%` : "— %", sub: cpu?.name || "Workstation CPU", icon: Cpu },
    { label: "System RAM", value: live && mem ? `${mem.used.toFixed(1)} / ${mem.total} GB` : "— / — GB", sub: "Host memory", icon: Activity },
  ]), [live, gpu, cpu, mem]);

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-4 ${live ? "border-emerald-500/30 bg-emerald-500/5" : "border-border bg-surface/60"}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${live ? "bg-emerald-400 animate-pulse" : "bg-ink-subtle"}`} />
            <p className="text-sm text-ink">
              {live ? "Live telemetry connected" : data?.status === "error" ? "Telemetry source error" : "Telemetry not configured (secure architecture ready)"}
            </p>
          </div>
          <p className="font-mono text-[11px] text-ink-subtle">{data?.note || (live ? "Polling every 5s via server proxy" : "No secrets in browser. Server env: TELEMETRY_SOURCE_URL + TELEMETRY_SOURCE_TOKEN.")}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((s) => <Stat key={s.label} {...s} />)}
      </div>

      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{live && history.length > 1 ? "Live history (this session)" : "Dashboard schema preview (illustrative)"}</p>
            <p className="mt-1 text-sm text-ink-muted">{live && history.length > 1 ? "Real samples collected from your workstation agent." : "Example shape of the real charts. Values shown here are labeled sample data until TELEMETRY_SOURCE_URL is connected."}</p>
          </div>
          <span className="mono-label">{live ? "real" : "sample"}</span>
        </div>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chart} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="gGpu" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#8aa4ff" stopOpacity={0.35}/><stop offset="95%" stopColor="#8aa4ff" stopOpacity={0}/></linearGradient>
                <linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#d08770" stopOpacity={0.25}/><stop offset="95%" stopColor="#d08770" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid stroke="#20242d" strokeDasharray="3 4" vertical={false} />
              <XAxis dataKey="t" tick={{ fill: "#8992a1", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#8992a1", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#101318", border: "1px solid #343b48", borderRadius: 8, color: "#f5f7fb", fontSize: 12 }} />
              <Area type="monotone" dataKey="gpu" name="GPU %" stroke="#8aa4ff" fill="url(#gGpu)" strokeWidth={2} />
              <Area type="monotone" dataKey="cpu" name="CPU %" stroke="#7dd3c7" fill="transparent" strokeWidth={1.5} />
              <Area type="monotone" dataKey="temp" name="Temp °C" stroke="#d08770" fill="url(#gTemp)" strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <p className="eyebrow">Secure architecture</p>
          <h3 className="mt-3 text-lg font-semibold text-ink">How real telemetry flows</h3>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
            {[
              "A small agent runs on your RTX 3070 Ti workstation (reads nvidia-smi / WMI / psutil) and exposes JSON locally or pushes to a private endpoint.",
              "Vercel server route (/api/telemetry) reads TELEMETRY_SOURCE_URL + TELEMETRY_SOURCE_TOKEN from server env (never NEXT_PUBLIC).",
              "The browser polls /api/telemetry; the token never leaves the server. No workstation credentials are embedded in client code.",
              "Optional: protect /observatory with Vercel Protection / password or a simple shared access token check in middleware (server-side).",
            ].map((t, i) => (
              <li key={i} className="flex gap-3"><span className="mt-0.5 font-mono text-[11px] text-accent">0{i+1}</span><span>{t}</span></li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-accent" /><p className="eyebrow">Expected payload (JSON)</p></div>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-canvas p-4 font-mono text-[11px] leading-relaxed text-ink-muted">{`{
  "timestamp": "2026-...",
  "gpu": { "name": "RTX 3070 Ti", "utilization": 42,
           "vramUsed": 3.1, "vramTotal": 8,
           "temperature": 61, "power": 145, "powerLimit": 290 },
  "cpu": { "name": "…", "utilization": 23 },
  "memory": { "used": 12.4, "total": 32 }
}`}</pre>
          <p className="mt-3 text-[11px] text-ink-subtle">This is the contract the server route expects. Sample charts above are labeled as preview until real data is connected.</p>
        </div>
      </div>
    </div>
  );
}
