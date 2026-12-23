"use client";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { scoreWeights } from "@/data/metrics";

export function ScoreWeightsChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={scoreWeights} layout="vertical" margin={{ top: 8, right: 16, left: 10, bottom: 0 }}>
          <CartesianGrid stroke="#20242d" strokeDasharray="3 4" horizontal={false} />
          <XAxis type="number" domain={[0, 35]} tick={{ fill: "#8992a1", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={110} tick={{ fill: "#a7afbc", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "rgba(138,164,255,0.06)" }} contentStyle={{ background: "#101318", border: "1px solid #343b48", borderRadius: 8, color: "#f5f7fb", fontSize: 12 }}
            formatter={(value, _n, item: any) => [`${Number(value ?? 0)} / 100`, (item && item.payload && item.payload.note) || "Weight"]} />
          <Bar dataKey="weight" radius={[0, 4, 4, 0]} maxBarSize={28}>
            {scoreWeights.map((s) => <Cell key={s.name} fill={s.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
