import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type HFModel = { id: string; pipeline_tag?: string; likes?: number; downloads?: number; private?: boolean };

export async function GET() {
  const username = process.env.HF_USERNAME || process.env.NEXT_PUBLIC_HF_USERNAME;
  const token = process.env.HF_TOKEN; // server-only, never exposed
  const space = process.env.HF_DEMO_SPACE; // e.g. hemaxed/demo
  if (!username && !space) {
    return NextResponse.json({
      status: "not_configured",
      note: "Set HF_USERNAME (and optionally HF_TOKEN, HF_DEMO_SPACE) as server env vars to list public models/demos. Tokens stay server-side.",
    }, { headers: { "Cache-Control": "no-store" } });
  }
  try {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;
    const models: HFModel[] = username
      ? await (await fetch(`https://huggingface.co/api/models?author=${encodeURIComponent(username)}&limit=20&full=false`, { headers, cache: "no-store" })).json()
      : [];
    // Only expose safe public fields
    const safe = (Array.isArray(models) ? models : []).map((m) => ({
      id: m.id, task: m.pipeline_tag || "model", likes: m.likes ?? 0, downloads: m.downloads ?? 0, private: !!m.private,
    })).filter((m) => !m.private);
    return NextResponse.json({ status: "ok", username, space: space || null, models: safe }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ status: "error", note: "Could not reach Hugging Face API." }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
