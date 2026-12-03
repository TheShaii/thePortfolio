"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion, stack } from "../content";

const PX_PER_SECOND = 90;

// Two rows of the tech stack drifting on their own in opposite directions.
export default function StackMarquee({ display, italicAccent }: { display: string; italicAccent: boolean }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    // The rows drift on their own, in opposite directions, and loop seamlessly over the doubled list.
    // Widths are measured once the web font has loaded, so the speed is right.
    const ctx = gsap.context(() => {}, root);
    let active = true;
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

  const items = [...stack, ...stack];

  return (
    <section ref={rootRef} className="relative overflow-hidden border-y bg-[var(--bg)] border-[var(--line)] py-12" aria-label="Tech stack">
      {(["forward", "back"] as const).map((dir) => (
        <div
          key={dir}
          data-row={dir}
          className={`${display} flex w-max py-2 text-[clamp(2.5rem,6vw,5rem)] leading-none whitespace-nowrap ${dir === "back" ? `text-[var(--accent)] ${italicAccent ? "italic" : ""}` : ""}`}
        >
          {items.map((s, i) => (
            <span key={i} className="pr-12" aria-hidden={dir === "back" || i >= stack.length}>{s}</span>
          ))}
        </div>
      ))}
    </section>
  );
}
