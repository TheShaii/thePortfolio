"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

export type GridPattern = {
  // Line layers, written in black; each layer is painted in the grid colour (see layer below).
  lines: string;
  size: string;
  // How strong the resting pattern is, as a % of the ink colour.
  strength: number;
};

// Graph paper: fine 16px lines with a stronger line every 64px.
export const graphPaper: GridPattern = {
  lines: [
    "linear-gradient(black 1px, transparent 1px)",
    "linear-gradient(90deg, black 1px, transparent 1px)",
    "linear-gradient(rgba(0,0,0,0.35) 1px, transparent 1px)",
    "linear-gradient(90deg, rgba(0,0,0,0.35) 1px, transparent 1px)",
  ].join(", "),
  size: "64px 64px, 64px 64px, 16px 16px, 16px 16px",
  strength: 9,
};

const FADES = {
  down: "linear-gradient(to bottom, black 55%, transparent)",
  in: "linear-gradient(to bottom, transparent, black 240px)",
} as const;
const LIGHT = "radial-gradient(260px circle at var(--mx) var(--my), black, transparent)";

// A repeating grid behind its parent section; a gold light follows the cursor.
// fade: "down" fades out towards the bottom (hero), "in" fades in from the top edge.
export default function GridBackground({ pattern = graphPaper, fade = "down" }: { pattern?: GridPattern; fade?: keyof typeof FADES }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.parentElement;
    if (!el || !section) return;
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
    section.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", place);
    };
  }, []);

  // The lines are painted as background images rather than a solid colour cut out by a mask:
  // it looks the same, and accessibility checkers (which ignore masks) don't mistake it for a solid panel behind the text.
  const layer = (colour: string): CSSProperties => ({
    backgroundImage: pattern.lines
      .replaceAll("rgba(0,0,0,0.35)", `color-mix(in srgb, ${colour} 35%, transparent)`)
      .replaceAll("black", colour),
    backgroundSize: pattern.size,
  });

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10" style={{ "--mx": "70%", "--my": "40%" } as CSSProperties}>
      <div className="absolute inset-0" style={{ maskImage: FADES[fade], WebkitMaskImage: FADES[fade] }}>
        <div className="absolute inset-0" style={layer(`color-mix(in srgb, var(--ink) ${pattern.strength}%, transparent)`)} />
      </div>
      <div className="absolute inset-0 max-md:hidden" style={{ maskImage: LIGHT, WebkitMaskImage: LIGHT }}>
        <div className="absolute inset-0" style={layer("color-mix(in srgb, var(--accent) 60%, transparent)")} />
      </div>
    </div>
  );
}
