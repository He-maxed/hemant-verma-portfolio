"use client";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { repoMetrics } from "@/data/metrics";

const rows = repoMetrics.map((r) => {
  const total = r.languages.reduce((a, l) => a + l.bytes, 0) || 1;
  const row: Record<string, string | number> = { name: r.slug === "job-agent" ? "Job Agent" : r.name.replace("-Open-Source-App", " OSS").replace("laughing-carnival", "l-carnival") };
  for (const l of r.languages) row[l.name] = Math.round((l.bytes / total) * 1000) / 10;
  return row;
});
const keys = ["Python","Kotlin","TypeScript","JavaScript","HTML","Dockerfile","CSS"];
const colors: Record<string,string> = { Python:"#7aa2f7", Kotlin:"#b48ead", TypeScript:"#5eead4", JavaScript:"#ebcb8b", HTML:"#d08770", Dockerfile:"#88c0d0", CSS:"#a3be8c" };

export function LanguageMixChart() {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ top: 8, right: 10, left: 10, bottom: 0 }} stackOffset="expand">
          <XAxis type="number" hide domain={[0,1]} />
          <YAxis type="category" dataKey="name" width={100} tick={{ fill: "#a7afbc", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: "#101318", border: "1px solid #343b48", borderRadius: 8, color: "#f5f7fb", fontSize: 12 }}
            formatter={(value, name) => [`${Number(value ?? 0)}%`, String(name ?? "")]} />
          {keys.map((k) => <Bar key={k} dataKey={k} stackId="a" fill={colors[k]} radius={0} />)}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
