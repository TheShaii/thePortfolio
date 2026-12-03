"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { apps } from "../content";
import { useReducedMotion } from "../useReducedMotion";
import { jetbrainsMono } from "../fonts";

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

export default function PromptHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [typedState, setTyped] = useState(0);
  const [phaseState, setPhase] = useState<Phase>("typing");
  const [pausedState, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  const paused = pausedState || reduced;
  const phase: Phase = reduced ? "done" : phaseState;
  const typed = reduced ? Number.MAX_SAFE_INTEGER : typedState;

  const app = apps[index];
  const command = `build ${app.prompt}`;
  const name = useScramble(app.name, phase === "building");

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
        setIndex((i) => (i + 1) % apps.length);
        setTyped(0);
        setPhase("typing");
      }, HOLD_MS);
    }
    return () => clearTimeout(timer);
  }, [phase, typed, paused, visible, command.length]);

  const choose = (i: number) => {
    setIndex(i);
    setTyped(paused ? Number.MAX_SAFE_INTEGER : 0);
    setPhase(paused ? "done" : "typing");
  };

  return (
    <div ref={rootRef} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
      <div className={`${jetbrainsMono.className} flex items-center gap-3 border-b border-[var(--line)] px-5 py-4 text-sm`}>
        <span className="text-[var(--accent)]" aria-hidden>&gt;</span>
        <span className="min-w-0 flex-1 truncate" aria-live="off">
          {command.slice(0, typed)}
          {phase === "typing" && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[var(--accent)]" aria-hidden />}
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play the demo" : "Pause the demo"}
          className="p-press grid size-11 shrink-0 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--line)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        >
          {paused ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden><path d="M3 1.5v11l9-5.5z" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" /></svg>
          )}
        </button>
      </div>

      <div className="relative aspect-[16/10] bg-[var(--bg)]">
        {phase === "typing" ? (
          <div className="absolute inset-0 grid place-items-center" aria-hidden>
            <div className="grid w-1/2 gap-3 opacity-30">
              {[100, 72, 86, 54].map((w) => (
                <span key={w} className="h-2 rounded-full bg-[var(--line)]" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        ) : (
          <Image key={app.name} src={app.image} alt={`${app.name} screen`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="animate-[p-assemble_1.2s_var(--ease-out-expo)_both] object-cover object-top motion-reduce:animate-none" />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] px-5 py-4">
        <div>
          <p className={`${jetbrainsMono.className} text-2xl font-medium tracking-tight`}>{phase === "typing" ? " " : name}</p>
          <p className="text-sm text-[var(--muted)]">{phase === "typing" ? "Building…" : app.line}</p>
        </div>
        <div role="tablist" aria-label="Apps" className="flex gap-1">
          {apps.map((a, i) => (
            <button
              key={a.name}
              role="tab"
              aria-selected={i === index}
              aria-label={a.name}
              onClick={() => choose(i)}
              className="group grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-[var(--accent)]" : "w-1.5 bg-[var(--muted)] group-hover:bg-[var(--ink)]"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
