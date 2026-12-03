"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

export type GridPattern = {
  mask: string;
  size: string;
  // How strong the resting pattern is, as a % of the ink colour.
  strength: number;
};

const FADES = {
  down: "linear-gradient(to bottom, black 55%, transparent)",
  in: "linear-gradient(to bottom, transparent, black 240px)",
} as const;
const LIGHT = "radial-gradient(260px circle at var(--mx) var(--my), black, transparent)";

// A repeating grid pattern, drawn as a mask; a gold light follows the cursor.
// fade: "down" fades out towards the bottom (hero), "in" fades in from the top edge, "none" covers evenly.
export default function GridBackground({ pattern, fade = "down" }: { pattern: GridPattern; fade?: keyof typeof FADES | "none" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.parentElement;
    if (!el || !hero) return;
    const last = { x: -9999, y: -9999 };
    const place = () => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${last.x - box.left}px`);
      el.style.setProperty("--my", `${last.y - box.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      last.x = e.clientX;
      last.y = e.clientY;
      place();
    };
    // Keep the light under the cursor while the page scrolls beneath it.
    hero.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      hero.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", place);
    };
  }, []);

  const layer = (colour: string): CSSProperties => ({
    backgroundColor: colour,
    maskImage: pattern.mask,
    maskSize: pattern.size,
    WebkitMaskImage: pattern.mask,
    WebkitMaskSize: pattern.size,
  });

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10" style={{ "--mx": "70%", "--my": "40%" } as CSSProperties}>
      <div className="absolute inset-0" style={fade === "none" ? undefined : { maskImage: FADES[fade], WebkitMaskImage: FADES[fade] }}>
        <div className="absolute inset-0" style={layer(`color-mix(in srgb, var(--ink) ${pattern.strength}%, transparent)`)} />
      </div>
      <div className="absolute inset-0 max-md:hidden" style={{ maskImage: LIGHT, WebkitMaskImage: LIGHT }}>
        <div className="absolute inset-0" style={layer("color-mix(in srgb, var(--accent) 60%, transparent)")} />
      </div>
    </div>
  );
}
