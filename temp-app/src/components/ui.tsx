import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile, type Status } from "@/content/site";

const nav = [
  { href: "/#products", label: "Products" },
  { href: "/#clients", label: "Client work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-medium tracking-tight">
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-full bg-ink font-serif text-lg italic text-bg"
          >
            f
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sm:hidden">{profile.shortName}</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-ink-2 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="link-underline hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={profile.cv} className="btn hidden h-9 px-3.5 text-[0.82rem] sm:inline-flex" download>
            <Download className="size-3.5" aria-hidden /> CV
          </a>
          <Link href="/#contact" className="btn btn-primary h-9 px-3.5 text-[0.82rem]">
            Hire me
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SectionHead({
  id,
  index,
  eyebrow,
  title,
  lead,
}: {
  id?: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <div id={id} className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[10rem_1fr] md:gap-8">
      <p className="eyebrow pt-2">
        <span className="text-accent">{index}</span> / {eyebrow}
      </p>
      <div className="max-w-3xl">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {lead && <p className="mt-4 text-lg leading-relaxed text-ink-2 text-pretty">{lead}</p>}
      </div>
    </div>
  );
}

const statusTone: Record<Status, string> = {
  Live: "text-ok",
  "Paid SaaS": "text-ok",
  "Pre-launch": "text-accent",
  "In development": "text-muted",
  Delivered: "text-ink-2",
  "In maintenance": "text-ink-2",
};

export function StatusBadge({ status }: { status: Status }) {
  const live = status === "Live" || status === "Paid SaaS";
  return (
    <span className={`chip ${statusTone[status]}`}>
      {live ? <span className="dot-live" aria-hidden /> : <span aria-hidden>●</span>}
      {status}
    </span>
  );
}

/** A compact "how it works" diagram: steps joined by arrows, wraps on small screens. */
export function Pipeline({ steps, compact = false }: { steps: string[]; compact?: boolean }) {
  return (
    <ol
      aria-label="How it works"
      className={`flex flex-wrap items-center gap-y-2 font-mono ${compact ? "text-[0.7rem]" : "text-[0.78rem]"}`}
    >
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <span
            className={`rounded-md border px-2 py-1 ${
              i === 0 || i === steps.length - 1
                ? "border-ink bg-ink text-bg"
                : "border-line-strong bg-bg text-ink-2"
            }`}
          >
            {s}
          </span>
          {i < steps.length - 1 && (
            <ArrowRight className="mx-1 size-3 shrink-0 text-muted" aria-hidden />
          )}
        </li>
      ))}
    </ol>
  );
}

export function ContactBlock() {
  return (
    <section id="contact" className="wrap py-20 sm:py-28">
      <div className="card relative overflow-hidden p-8 sm:p-14">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div className="relative max-w-3xl">
          <p className="eyebrow mb-5 flex items-center gap-2">
            <span className="dot-live" aria-hidden /> Available now
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Need an AI engineer for the next{" "}
            <span className="font-serif font-normal italic text-accent">3 to 24 months?</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
            I take full-remote contract or fixed-term (PKWT) roles with teams in Indonesia and abroad. I work
            async in Indonesian or English, overlap comfortably with WIB, and can start quickly.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <Mail className="size-4" aria-hidden /> {profile.email}
            </a>
            <a href={profile.cv} className="btn" download>
              <Download className="size-4" aria-hidden /> Download CV
            </a>
            <a href={profile.linkedin} className="btn" target="_blank" rel="noopener noreferrer">
              <Linkedin className="size-4" aria-hidden /> LinkedIn
            </a>
            <a href={profile.github} className="btn" target="_blank" rel="noopener noreferrer">
              <Github className="size-4" aria-hidden /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.location}.
        </p>
        <div className="flex gap-5">
          <a href={profile.github} className="link-underline hover:text-ink" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} className="link-underline hover:text-ink" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="link-underline hover:text-ink">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent"
    >
      {children}
      <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  );
}
