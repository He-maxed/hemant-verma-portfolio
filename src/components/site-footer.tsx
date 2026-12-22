import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-sm">
            <p className="text-sm font-medium text-ink">{profile.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {profile.positioning}
            </p>
            <p className="mt-4 text-xs text-ink-subtle">
              Built with Next.js, TypeScript &amp; Tailwind CSS.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div>
              <p className="eyebrow">Site</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li><Link href="/" className="hover:text-ink">Home</Link></li>
                <li><Link href="/projects" className="hover:text-ink">Projects</Link></li>
                <li><Link href="/about" className="hover:text-ink">About</Link></li>
                <li><Link href="/contact" className="hover:text-ink">Contact</Link></li>
                <li><Link href="/cv" className="hover:text-ink">CV / Résumé</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ink"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ink"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`} className="hover:text-ink">
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Engineering work described accurately from public repositories.</p>
        </div>
      </div>
    </footer>
  );
}
