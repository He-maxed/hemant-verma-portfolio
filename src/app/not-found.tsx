import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-5 py-28 sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-ink">
        Page not found
      </h1>
      <p className="mt-4 text-base text-ink-muted">
        The page you requested does not exist. You can return home or browse the projects.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-canvas"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Home
        </Link>
        <Link
          href="/projects"
          className="rounded-md border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink"
        >
          Projects
        </Link>
      </div>
    </div>
  );
}
