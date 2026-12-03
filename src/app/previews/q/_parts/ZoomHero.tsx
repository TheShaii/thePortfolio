"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { person, prefersReducedMotion } from "../content";
import PromptHero from "./PromptHero";

const ZOOM_SCREENS = 1.4;
const START_SCALE = 0.55;
const GAP_BELOW_BUTTONS = 24;

// The headline fills the screen; scrolling flies through it while the terminal rises and zooms to full size.
export default function ZoomHero({ display, backdrop }: { display: string; backdrop?: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const meta = metaRef.current;
    const card = cardRef.current;
    if (!section || !meta || !card || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      // Start the shrunken card just under the buttons. It scales and tilts from its top edge, so its top stays put.
      const startY = () => meta.offsetTop + meta.offsetHeight + GAP_BELOW_BUTTONS - card.offsetTop;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top top", end: () => `+=${window.innerHeight * ZOOM_SCREENS}`, pin: true, scrub: 0.7, invalidateOnRefresh: true },
      });
      tl.to("[data-zoom-title]", { scale: 3.2, opacity: 0, filter: "blur(14px)", ease: "power2.in" }, 0)
        .to(meta, { y: -60, opacity: 0, ease: "power1.in" }, 0)
        .fromTo(card, { y: startY, scale: START_SCALE, rotateX: 28, transformOrigin: "50% 0%" }, { y: 0, scale: 1, rotateX: 0, ease: "power2.out" }, 0.15);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate flex min-h-[calc(100svh-80px)] flex-col items-center justify-center overflow-hidden px-6 py-16 [perspective:1400px] max-md:block">
      {backdrop}
      <h1 data-zoom-title className={`${display} text-center max-md:text-left text-[clamp(3rem,10.5vw,10rem)] leading-[0.88] will-change-transform`}>
        <span className="p-line" style={{ "--i": 0 } as CSSProperties}><span>Engineer by profession.</span></span>
        <span className="p-line" style={{ "--i": 1 } as CSSProperties}><span className="text-[var(--accent)]">Builder by passion.</span></span>
      </h1>
      <div ref={metaRef} className="p-blur-in mt-10 flex flex-col items-center gap-8 text-center max-md:items-start max-md:text-left" style={{ "--i": 2 } as CSSProperties}>
        <p className="max-w-lg text-lg leading-relaxed text-[var(--muted)]">{person.tagline}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#apps" className="p-press inline-flex min-h-12 items-center rounded-full bg-[var(--accent)] px-6 font-semibold text-[var(--on-accent)] hover:bg-[var(--ink)]">See all four apps</a>
          <a href="#" className="p-press inline-flex min-h-12 items-center rounded-full border border-[var(--line)] px-6 hover:border-[var(--ink)]">Download CV</a>
        </div>
      </div>
      <div ref={cardRef} className="mt-14 w-full max-w-4xl will-change-transform md:absolute md:inset-x-6 md:inset-y-0 md:m-auto md:h-fit md:w-auto motion-reduce:md:static motion-reduce:md:mt-14">
        <PromptHero />
      </div>
    </section>
  );
}
