import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type Telemetry = {
  status: "ok" | "not_configured" | "error";
  source?: string;
  timestamp?: string;
  gpu?: { name: string; utilization: number; vramUsed: number; vramTotal: number; temperature: number; power: number; powerLimit?: number };
  cpu?: { utilization: number; name?: string };
  memory?: { used: number; total: number };
  note?: string;
};

export async function GET() {
  const source = process.env.TELEMETRY_SOURCE_URL;
  const token = process.env.TELEMETRY_SOURCE_TOKEN;
  if (!source) {
    const payload: Telemetry = {
      status: "not_configured",
      note: "Set TELEMETRY_SOURCE_URL (and TELEMETRY_SOURCE_TOKEN if needed) on the server to connect your workstation agent. No credentials are exposed to the browser.",
    };
    return NextResponse.json(payload, { headers: { "Cache-Control": "no-store" } });
  }
  try {
    const res = await fetch(source, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      cache: "no-store",
    });
    if (!res.ok) {
      return NextResponse.json({ status: "error", note: `Telemetry source responded ${res.status}.` } satisfies Telemetry, { status: 502, headers: { "Cache-Control": "no-store" } });
    }
    const data = (await res.json()) as Record<string, unknown>;
    return NextResponse.json({ status: "ok", source: "workstation-agent", ...data } satisfies Telemetry, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ status: "error", note: "Could not reach telemetry source." } satisfies Telemetry, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
