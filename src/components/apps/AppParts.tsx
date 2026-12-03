import Link from "next/link";
import type { App } from "@/content/apps";

export function appHref(app: App) {
  return `/apps/${app.slug}`;
}

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M3 11 11 3M5 3h6v6" />
    </svg>
  );
}

export function TechList({ tech }: { tech: string[] }) {
  return (
    <ul aria-label="Built with" className="flex flex-wrap gap-2 font-mono text-xs text-muted">
      {tech.map((t) => (
        <li key={t} className="rounded-full border border-line px-3 py-1">
          {t}
        </li>
      ))}
    </ul>
  );
}

// "Open <app>" to the live site, plus "How it works" to the detail page unless we're already on it.
export function AppLinks({ app, showDetails = true }: { app: App; showDetails?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        className="press group inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent hover:bg-foreground"
      >
        Open {app.name}
        <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      {showDetails && (
        <Link href={appHref(app)} className="press inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm hover:border-foreground">
          How it works
        </Link>
      )}
    </div>
  );
}
