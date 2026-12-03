import type { ReactNode } from "react";
import { cv } from "./data";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4">
      <h2 className="border-b border-[var(--cv-line)] pb-1 text-[8.5pt] font-bold tracking-[0.04em] text-[var(--cv-accent)] uppercase">{title}</h2>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-[var(--cv-muted)]">
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

// A: Classic. One column, plain type, the safest for applicant-tracking systems.
export default function CvClassic() {
  return (
    <div className="cv font-sans">
      <header className="border-b-2 border-[var(--cv-ink)] pb-3">
        <h1 className="text-[24pt] leading-none font-bold tracking-tight uppercase">{cv.name}</h1>
        <p className="mt-2 text-[11pt] font-semibold">{cv.role}</p>
        <p className="mt-1 text-[var(--cv-muted)]">
          {cv.location}
          {cv.contacts.map((c) => (
            <span key={c.href}>
              <span className="px-2">|</span>
              <a href={c.href}>{c.label}</a>
            </span>
          ))}
        </p>
      </header>

      <Section title="Summary">
        <p>{cv.summary}</p>
      </Section>

      <Section title="Work experience">
        <div className="space-y-2.5">
          {cv.experience.map((e) => (
            <div key={e.title + e.dates} className="cv-keep">
              <div className="flex items-baseline justify-between gap-4">
                <p>
                  <strong>{e.title}</strong> | {e.org}
                </p>
                <p className="shrink-0 text-[var(--cv-muted)]">{e.dates}</p>
              </div>
              <Bullets items={e.bullets} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Personal projects">
        <p>{cv.projectsIntro}</p>
        <div className="mt-3 space-y-2.5">
          {cv.projects.map((p) => (
            <div key={p.name} className="cv-keep">
              <div className="flex items-baseline justify-between gap-4">
                <p>
                  <strong>{p.name}</strong> | <em className="text-[var(--cv-muted)]">{p.tagline}</em>
                </p>
                <a href={`https://${p.url}`} className="shrink-0 text-[var(--cv-accent)]">{p.url}</a>
              </div>
              <Bullets items={p.bullets} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <dl className="cv-keep grid grid-cols-[46mm_1fr] gap-x-4 gap-y-1">
          {cv.skills.map((s) => (
            <div key={s.group} className="contents">
              <dt className="font-semibold">{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Courses and certifications">
        <div className="cv-keep">
          <Bullets items={cv.certifications} />
        </div>
      </Section>

      <Section title="Education">
        <div className="cv-keep space-y-1.5">
          {cv.education.map((e) => (
            <div key={e.title} className="flex items-baseline justify-between gap-4">
              <p>
                <strong>{e.title}</strong> | {e.org}
              </p>
              <p className="shrink-0 text-[var(--cv-muted)]">{e.dates}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
