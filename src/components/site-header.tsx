"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/observatory", label: "Observatory" },
  { href: "/lab", label: "Lab" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-sm"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-surface-raised font-mono text-xs font-semibold tracking-tight text-ink transition-colors group-hover:border-accent/60">
            {profile.initials}
          </span>
          <span className="text-sm font-medium tracking-tight text-ink">
            {profile.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3.5 py-2 text-sm transition-colors ${
                  active
                    ? "bg-surface-raised text-ink"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={profile.links.cv}
            download
            className="rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink"
          >
            CV
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-raised px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent/60"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-ink md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border bg-canvas px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-2.5 text-sm ${
                    active
                      ? "bg-surface-raised text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex gap-2 border-t border-border pt-3">
              <a
                href={profile.links.cv}
                download
                className="flex-1 rounded-md border border-border bg-surface px-3 py-2.5 text-center text-sm text-ink-muted"
              >
                Download CV
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-md border border-border-strong bg-surface-raised px-3 py-2.5 text-center text-sm text-ink"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
