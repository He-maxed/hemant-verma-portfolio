import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/site";
import { ContactEmail } from "@/components/contact-panel";
import { Reveal } from "@/components/reveal";

export const metadata = pageMetadata(
  "Contact",
  "Contact Hemant Verma for AI / ML, NLP, Python, and software engineering opportunities.",
  "/contact"
);

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/He-maxed",
    href: profile.links.github,
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/hemaxed",
    href: profile.links.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "CV / Résumé",
    value: "Download PDF",
    href: profile.links.cv,
    icon: Download,
    external: false,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">
          Open to conversations about building real AI systems.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted">
          I&apos;m interested in AI / ML, NLP, Python, applied AI, and backend
          engineering roles. The fastest way to reach me is email; my code and
          release artifacts are public on GitHub.
        </p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-12 rounded-2xl border border-border bg-surface p-7 sm:p-10">
          <p className="eyebrow">Direct email</p>
          <div className="mt-4">
            <ContactEmail email={profile.email} />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">
            Please include the role or project context so I can respond with
            relevant work.
          </p>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {channels.map(({ label, value, href, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            download={label === "CV / Résumé" ? true : undefined}
            className="card group flex items-center justify-between gap-4 rounded-xl p-5"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-canvas/60 text-accent-soft">
                <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">{label}</p>
                <p className="mt-1 font-mono text-sm text-ink">{value}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
