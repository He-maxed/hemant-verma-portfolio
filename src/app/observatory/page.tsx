import type { Metadata } from "next";
import { ObservatoryDashboard } from "@/components/observatory/observatory-dashboard";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Compute Observatory",
  description: "Secure, server-proxied workstation telemetry architecture for real GPU/CPU/RAM metrics. No credentials exposed to the browser.",
};

export default function ObservatoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <p className="eyebrow">Compute observatory</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl">
          Real workstation telemetry.
          <span className="text-ink-muted"> Secure by design.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-muted">
          A separate, authenticated telemetry channel for my RTX 3070 Ti workstation. The browser never sees credentials:
          a server-side proxy reads private env vars, fetches the workstation agent, and returns safe metrics. When not
          connected, the dashboard shows the real contract and a clearly labeled preview — never fake live numbers.
        </p>
      </Reveal>
      <div className="mt-10">
        <ObservatoryDashboard />
      </div>
    </div>
  );
}
