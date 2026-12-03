"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, timeline } from "../content";
import { bricolage } from "../fonts";

const DEFAULT_DISPLAY = `${bricolage.className} font-extrabold tracking-tight`;

export default function Timeline({ display = DEFAULT_DISPLAY }: { display?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const distance = () => track.scrollWidth - document.documentElement.clientWidth;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      tl.to(track, { x: () => -distance(), ease: "none" }, 0);
      tl.fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="flex min-h-screen flex-col justify-center overflow-hidden py-24 motion-reduce:min-h-0">
      <div className="mx-auto w-full max-w-7xl px-6">
        <h2 className={`${display} text-5xl sm:text-7xl`}>How I got here</h2>
        <span className="mt-8 block h-px w-full bg-[var(--line)]">
          <span ref={barRef} className="block h-full origin-left bg-[var(--accent)]" />
        </span>
      </div>
      <ol ref={trackRef} className="mt-16 flex w-max gap-6 px-6 motion-reduce:w-auto motion-reduce:flex-col lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
        {timeline.map((t, i) => (
          <li key={t.year + t.title} className={`flex w-[78vw] shrink-0 flex-col justify-between rounded-2xl border p-8 sm:w-[46vw] lg:w-[30vw] ${i === timeline.length - 1 ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent,var(--bg))]" : "border-[var(--line)] bg-[var(--panel)]"}`} style={{ minHeight: "18rem" }}>
            <span className={`${display} text-7xl tabular-nums`}>{t.year}</span>
            <span>
              <span className="block text-xl font-semibold">{t.title}</span>
              <span className={`block ${i === timeline.length - 1 ? "opacity-75" : "text-[var(--muted)]"}`}>{t.place}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
