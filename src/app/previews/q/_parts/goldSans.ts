import type { CSSProperties } from "react";
import { bricolage, inter } from "../fonts";
import type { Theme } from "./Combined";

// Option L: Option B's black and gold with Option A's bold sans.
export const goldSans: Theme = {
  tokens: {
    "--bg": "#0b0a08",
    "--panel": "#15130f",
    "--ink": "#f2ece0",
    "--muted": "#a29a8a",
    "--line": "#2e2920",
    "--accent": "#d4a93c",
    "--on-accent": "#0b0a08",
  } as CSSProperties,
  body: inter.className,
  display: `${bricolage.className} font-extrabold tracking-[-0.035em]`,
  serif: false,
};
