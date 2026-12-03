"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cvFile, resume } from "@/content/site";
import { prefersReducedMotion } from "@/hooks/useReducedMotion";

// "How I got here": the cards slide sideways as the page scrolls, with a gold bar filling in.
export default function Timeline() {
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

  const last = resume.timeline.length - 1;

  return (
    <section ref={sectionRef} id="resume" className="flex min-h-screen flex-col justify-center overflow-hidden py-24 motion-reduce:min-h-0">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-7xl">{resume.heading}</h2>
          <a
            href={cvFile.href}
            download={cvFile.downloadName}
            className="press inline-flex min-h-12 items-center rounded-full border border-line px-6 hover:border-foreground"
          >
            {resume.download}
          </a>
        </div>
        <span className="mt-8 block h-px w-full bg-line" aria-hidden>
          <span ref={barRef} className="block h-full origin-left bg-accent" />
        </span>
      </div>
      <ol
        ref={trackRef}
        className="mt-16 gap-6 px-6 motion-safe:flex motion-safe:w-max motion-safe:lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] motion-reduce:mx-auto motion-reduce:grid motion-reduce:max-w-7xl motion-reduce:sm:grid-cols-2 motion-reduce:lg:grid-cols-3"
      >
        {resume.timeline.map((t, i) => (
          <li
            key={t.year + t.title}
            className={`flex shrink-0 flex-col justify-between gap-6 rounded-2xl border p-8 motion-safe:min-h-72 motion-safe:w-[78vw] motion-safe:sm:w-[46vw] motion-safe:lg:w-[30vw] ${
              i === last ? "border-accent bg-accent text-on-accent" : "border-line bg-panel"
            }`}
          >
            <span className="font-display text-7xl font-extrabold tracking-[-0.035em] tabular-nums">{t.year}</span>
            <span>
              <span className="block text-xl font-semibold">{t.title}</span>
              <span className={`block ${i === last ? "opacity-75" : "text-muted"}`}>{t.place}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
