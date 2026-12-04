"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/content/site";

// Phones only: a burger button that drops the nav down under the sticky header.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const bar = "absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-foreground transition-[transform,opacity] duration-300";

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="press relative size-12 rounded-full border border-line"
      >
        <span className={`${bar} top-[17px] ${open ? "translate-y-[6px] rotate-45" : ""}`} />
        <span className={`${bar} top-[23px] ${open ? "opacity-0" : ""}`} />
        <span className={`${bar} top-[29px] ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-line bg-background"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-6 py-4">
          {navLinks.map((l) => (
            <li key={l.href} className="border-b border-line last:border-0">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-16 items-center font-display text-3xl font-extrabold tracking-[-0.035em] transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
