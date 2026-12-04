"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GridBackground from "@/components/GridBackground";
import { cvFile, heroActions, person } from "@/content/site";
import { prefersReducedMotion } from "@/hooks/useReducedMotion";
import PromptTerminal from "./PromptTerminal";

const ZOOM_SCREENS = 1.4;
const START_SCALE = 0.55;
const GAP_BELOW_BUTTONS = 24;

// The headline fills the screen; scrolling flies through it while the terminal rises and zooms to full size.
export default function ZoomHero() {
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
      // Pin under the sticky header from the very first scroll, so the hero never slides up first and then stops.
      const headerHeight = () => document.querySelector("header")?.offsetHeight ?? 0;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: () => `top ${headerHeight()}px`, end: () => `+=${window.innerHeight * ZOOM_SCREENS}`, pin: true, scrub: 0.7, invalidateOnRefresh: true },
      });
      tl.to("[data-zoom-title]", { scale: 3.2, opacity: 0, filter: "blur(14px)", ease: "power2.in" }, 0)
        .fromTo(meta, { y: 0, opacity: 1 }, { y: -60, opacity: 0, ease: "power1.in" }, 0)
        .fromTo(card, { y: startY, scale: START_SCALE, rotateX: 28, transformOrigin: "50% 0%" }, { y: 0, scale: 1, rotateX: 0, ease: "power2.out" }, 0.15);
    }, section);
    // Web fonts change the headline's height; re-measure the start position once they have loaded.
    // Pinning adds scroll space above every section, so a link like /#about that arrived before it needs re-applying.
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
      if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[calc(100svh-80px)] flex-col items-center justify-center overflow-hidden px-6 py-16 [perspective:1400px] max-md:block"
    >
      <GridBackground />
      <h1 data-zoom-title className="text-center font-display text-[clamp(3rem,10.5vw,10rem)] leading-[0.88] font-extrabold tracking-[-0.035em] will-change-transform max-md:text-left">
        {person.headline.map((line, i) => (
          <span key={line} className="rise-line" style={{ "--i": i } as CSSProperties}>
            <span className={i === 1 ? "text-accent" : undefined}>{line}</span>
          </span>
        ))}
      </h1>
      <div ref={metaRef} className="blur-in mt-10 flex flex-col items-center gap-8 text-center max-md:items-start max-md:text-left" style={{ "--i": 2 } as CSSProperties}>
        <p className="max-w-lg text-lg leading-relaxed text-muted">{person.tagline}</p>
        <div className="flex flex-wrap gap-3">
          <a href={heroActions.primary.href} className="press inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-on-accent hover:bg-foreground">
            {heroActions.primary.label}
          </a>
          <a href={cvFile.href} download={cvFile.downloadName} className="press inline-flex min-h-12 items-center rounded-full border border-line px-6 hover:border-foreground">
            {heroActions.secondary.label}
          </a>
        </div>
      </div>
      <div
        ref={cardRef}
        className="mt-14 w-full max-w-4xl md:absolute md:inset-x-6 md:inset-y-0 md:m-auto md:h-fit md:w-auto motion-reduce:md:static motion-reduce:md:mt-14 motion-reduce:md:w-full"
      >
        <PromptTerminal startShown />
      </div>
    </section>
  );
}
