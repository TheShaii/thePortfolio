"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { apps } from "@/content/apps";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const TYPE_MS = 14;
const BUILD_MS = 600;
const HOLD_MS = 2200;
const SCRAMBLE_MS = 500;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>";

type Phase = "typing" | "building" | "done";

function useScramble(text: string, run: boolean): string {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / SCRAMBLE_MS);
      const settled = Math.floor(t * text.length);
      setOut(text.split("").map((c, i) => (i < settled ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, run]);
  return run ? out : text;
}

// A terminal that types "build <prompt>", then shows the app it built, cycling through the apps.
// startShown: open with the first app already built (no typing first), so the screenshot paints at once.
export default function PromptTerminal({ startShown = false }: { startShown?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [typedState, setTyped] = useState(startShown ? Number.MAX_SAFE_INTEGER : 0);
  const [phaseState, setPhase] = useState<Phase>(startShown ? "done" : "typing");
  // The opening screenshot skips the assemble animation and loads first; later ones animate as usual.
  const [opening, setOpening] = useState(startShown);
  const [pausedState, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  const paused = pausedState || reduced;
  const phase: Phase = reduced ? "done" : phaseState;
  const typed = reduced ? Number.MAX_SAFE_INTEGER : typedState;

  const app = apps[index];
  const command = `build ${app.prompt}`;
  const name = useScramble(app.name, phase === "building");

  // Stop when the terminal is off screen or the tab is hidden.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(root);
    const onVisibility = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    let timer: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      timer = typed < command.length ? setTimeout(() => setTyped((n) => n + 1), TYPE_MS) : setTimeout(() => setPhase("building"), 250);
    } else if (phase === "building") {
      timer = setTimeout(() => setPhase("done"), BUILD_MS);
    } else {
      timer = setTimeout(() => {
        setOpening(false);
        setIndex((i) => (i + 1) % apps.length);
        setTyped(0);
        setPhase("typing");
      }, HOLD_MS);
    }
    return () => clearTimeout(timer);
  }, [phase, typed, paused, visible, command.length]);

  const choose = (i: number) => {
    setOpening(false);
    setIndex(i);
    setTyped(paused ? Number.MAX_SAFE_INTEGER : 0);
    setPhase(paused ? "done" : "typing");
  };

  return (
    <div ref={rootRef} className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-3 border-b border-line px-5 py-4 font-mono text-sm">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span className="text-accent" aria-hidden>&gt;</span>
          {/* Wraps on narrow screens. Every prompt sits invisibly in the same cell, so the line is always as tall as the longest one and nothing below jumps while it types. */}
          <span className="grid min-w-0 flex-1 break-words" aria-live="off">
            {apps.map((a) => (
              <span key={a.name} className="invisible col-start-1 row-start-1">
                build {a.prompt}
                <span className="ml-0.5 inline-block w-2" />
              </span>
            ))}
            <span className="col-start-1 row-start-1">
              {command.slice(0, typed)}
              {phase === "typing" && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" aria-hidden />}
            </span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play the demo" : "Pause the demo"}
          className="press grid size-11 shrink-0 place-items-center rounded-full text-muted hover:bg-line hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
        >
          {paused ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden><path d="M3 1.5v11l9-5.5z" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" /></svg>
          )}
        </button>
      </div>

      <div className="relative aspect-[2/1] bg-background">
        {phase === "typing" ? (
          <div className="absolute inset-0 grid place-items-center" aria-hidden>
            <div className="grid w-1/2 gap-3 opacity-30">
              {[100, 72, 86, 54].map((w) => (
                <span key={w} className="h-2 rounded-full bg-line" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        ) : (
          <Image
            key={app.name}
            src={app.image}
            alt={`${app.name} screen`}
            fill
            sizes="(min-width: 944px) 896px, 100vw"
            quality={90}
            priority={opening}
            className={`object-cover object-top ${opening ? "" : "animate-[assemble_1.2s_var(--ease-out-expo)_both] motion-reduce:animate-none"}`}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-4">
        <div>
          <p className="font-mono text-2xl font-medium tracking-tight">{phase === "typing" ? " " : name}</p>
          <p className="text-sm text-muted">{phase === "typing" ? "Building…" : app.line}</p>
        </div>
        <div role="tablist" aria-label="Apps" className="flex gap-1">
          {apps.map((a, i) => (
            <button
              key={a.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={a.name}
              onClick={() => choose(i)}
              className="group grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-accent" : "w-1.5 bg-muted group-hover:bg-foreground"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
