import type { CSSProperties, ReactNode } from "react";
import { apps, navLinks, person } from "../content";
import Timeline from "./Timeline";
import StackMarquee from "./StackMarquee";

export type Theme = {
  tokens: CSSProperties;
  body: string;
  display: string;
  serif: boolean;
};

// One page combining the picked parts: #5 hero and timeline, #1 About line, #3 stack marquee.
export default function Combined({
  theme,
  lowerBackdrop,
  hero,
}: {
  theme: Theme;
  // Background for About through Live now (the footer stays plain).
  lowerBackdrop?: ReactNode;
  hero: ReactNode;
}) {
  const { tokens, body, display, serif } = theme;
  return (
    <div style={tokens} className={`${body} overflow-x-clip bg-[var(--bg)] text-[var(--ink)] selection:bg-[var(--accent)] selection:text-[var(--on-accent)]`}>
      <div className="relative isolate overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <span className={`${display} text-xl`}>{person.name}</span>
        <nav className="hidden gap-8 text-sm text-[var(--muted)] md:flex">
          {navLinks.map((l) => (
            <a key={l} href="#" className="transition-colors hover:text-[var(--ink)]">{l}</a>
          ))}
        </nav>
      </header>

      {hero}

      </div>

      <Timeline display={display} />

      <div className="relative isolate">
        {lowerBackdrop}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-32 lg:grid-cols-[1.1fr_1fr]">
        <h2 className={`${display} text-5xl leading-[1.02] sm:text-6xl`}>
          The day job keeps me <em className="text-[var(--accent)]">precise.</em> The side projects keep me curious.
        </h2>
        <div className="text-lg leading-relaxed text-[var(--muted)]">
          <p>{person.intro}</p>
          <p className="mt-6">{person.sideProjects}</p>
        </div>
      </section>

      <StackMarquee display={display} italicAccent={serif} />

      <section id="apps" className="mx-auto max-w-7xl px-6 py-28">
        <h2 className={`${display} text-5xl sm:text-6xl`}>Live now</h2>
        <ul className="mt-12 border-t border-[var(--line)]">
          {apps.map((app) => (
            <li key={app.name}>
              <a href={app.url} target="_blank" rel="noopener noreferrer" className="group grid gap-3 border-b border-[var(--line)] py-8 transition-colors hover:bg-[var(--panel)] sm:px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-baseline md:gap-8">
                <span className={`${display} text-4xl transition-colors group-hover:text-[var(--accent)] sm:text-5xl`}>{app.name}</span>
                <span className="leading-relaxed text-[var(--muted)]">{app.summary}</span>
                <svg aria-hidden width="18" height="18" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="hidden transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:block"><path d="M3 11 11 3M5 3h6v6" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </section>

      </div>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-20 sm:flex-row sm:items-center sm:justify-between">
          <a href="#" className={`${display} text-5xl transition-colors hover:text-[var(--accent)] sm:text-6xl`}>Let&apos;s build something</a>
          <span className="text-[var(--muted)]">{person.email}</span>
        </div>
      </footer>
    </div>
  );
}
