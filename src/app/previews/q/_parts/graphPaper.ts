import type { GridPattern } from "./GridBackground";

// Graph paper: fine 16px lines with a stronger line every 64px.
export const graphPaper: GridPattern = {
  mask: [
    "linear-gradient(black 1px, transparent 1px)",
    "linear-gradient(90deg, black 1px, transparent 1px)",
    "linear-gradient(rgba(0,0,0,0.35) 1px, transparent 1px)",
    "linear-gradient(90deg, rgba(0,0,0,0.35) 1px, transparent 1px)",
  ].join(", "),
  size: "64px 64px, 64px 64px, 16px 16px, 16px 16px",
  strength: 9,
};
