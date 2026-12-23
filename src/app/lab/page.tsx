import type { Metadata } from "next";
import { ModelLab } from "@/components/lab/model-lab";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Model Lab",
  description: "Secure Hugging Face integration surface for selected public demos and model metadata. No credentials or weights exposed.",
};

export default function LabPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <p className="eyebrow">Model laboratory</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl">
          Demos, <span className="text-ink-muted">with the keys kept offstage.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-muted">
          A secure surface for selected Hugging Face demos and public model metadata. Tokens, private models, weights, and
          datasets remain server-side or private — the UI only shows what is safe to expose.
        </p>
      </Reveal>
      <div className="mt-10">
        <ModelLab />
      </div>
    </div>
  );
}
