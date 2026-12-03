"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { skills } from "@/content/site";
import { prefersReducedMotion } from "@/hooks/useReducedMotion";

const PX_PER_SECOND = 90;

// Two rows of skills drifting on their own in opposite directions, looping over a doubled list.
export default function SkillsBand() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {}, root);
    let active = true;
    // Widths are measured once the web font has loaded, so the speed is right.
    document.fonts.ready.then(() => {
      if (!active) return;
      ctx.add(() => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
          const forward = row.dataset.row === "forward";
          const duration = row.scrollWidth / 2 / PX_PER_SECOND;
          gsap.fromTo(row, { xPercent: forward ? -50 : 0 }, { xPercent: forward ? 0 : -50, duration, ease: "none", repeat: -1 });
        });
      });
    });
    return () => {
      active = false;
      ctx.revert();
    };
  }, []);

  const doubled = [...skills.items, ...skills.items];

  return (
    <section ref={rootRef} aria-labelledby="skills-heading" className="relative overflow-hidden border-y border-line bg-background py-12">
      <h2 id="skills-heading" className="sr-only">{skills.label}</h2>
      {/* Screen readers get the plain list; the moving rows are decoration. */}
      <ul className="sr-only">
        {skills.items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {(["forward", "back"] as const).map((dir) => (
        <div
          key={dir}
          data-row={dir}
          aria-hidden
          className={`flex w-max py-2 font-display text-[clamp(2.5rem,6vw,5rem)] leading-none font-extrabold tracking-[-0.035em] whitespace-nowrap ${dir === "back" ? "text-accent" : ""}`}
        >
          {doubled.map((s, i) => (
            <span key={i} className="pr-12">
              {s}
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}
