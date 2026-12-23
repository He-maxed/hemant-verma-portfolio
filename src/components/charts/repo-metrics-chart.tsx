"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { RepoMetric } from "@/data/metrics";

type Datum = { name: string; value: number; fill: string; note: string };

export function RepoMetricsChart({
  repos,
  metric,
}: {
  repos: RepoMetric[];
  metric: "files" | "commits" | "codeBytes";
}) {
  const data: Datum[] = repos.map((r) => ({
    name: r.slug === "job-agent" ? "Job Agent" : r.name.replace("-Open-Source-App", " OSS").replace("laughing-carnival", "l-carnival"),
    value: metric === "codeBytes" ? Math.round(r.codeBytes / 1024) : r[metric],
    fill: r.primaryLanguage === "Python" ? "#7aa2f7" : "#b48ead",
    note: r.name,
  }));

  const label = metric === "files" ? "Files" : metric === "commits" ? "Commits" : "Code (KB)";
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
          <CartesianGrid stroke="#20242d" strokeDasharray="3 4" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "#8992a1", fontSize: 11 }} axisLine={false} tickLine={false} interval={0} angle={-20} textAnchor="end" height={52} />
          <YAxis tick={{ fill: "#8992a1", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: "rgba(138,164,255,0.06)" }}
            contentStyle={{ background: "#101318", border: "1px solid #343b48", borderRadius: 8, color: "#f5f7fb", fontSize: 12 }}
            formatter={(value) => [`${Number(value ?? 0)} ${label.toLowerCase()}`, label]}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={42}>
            {data.map((d) => (
              <Cell key={d.name} fill={d.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
