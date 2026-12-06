"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function BrandStatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const phrases = siteData.home.brandStatement.phrases;

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            phrases.length - 1,
            Math.floor(self.progress * phrases.length)
          );
          setActiveIdx(idx);
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-mm-sand text-mm-ink min-h-[185vh] overflow-hidden"
    >
      <div className="sticky top-0 min-h-[100svh] flex flex-col items-center justify-center px-[var(--gutter-x)] text-center overflow-hidden">
        <span className="mm-light-wash opacity-50" aria-hidden="true" />

        {/* Corner Botanical Flourishes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 text-[rgba(181,137,61,0.15)] md:h-56 md:w-56"
        >
          <path d="M20 20C60 10 110 40 140 100" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M40 14C66 36 78 66 76 104" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="140" cy="100" r="3" fill="currentColor" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rotate-180 text-[rgba(181,137,61,0.15)] md:h-56 md:w-56"
        >
          <path d="M20 20C60 10 110 40 140 100" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M40 14C66 36 78 66 76 104" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="140" cy="100" r="3" fill="currentColor" />
        </svg>

        <p className="relative text-[10.5px] md:text-[11px] font-medium uppercase tracking-[0.2em] text-mm-soft mb-6">
          {siteData.home.brandStatement.eyebrow}
        </p>

        {/* Unified Rotating Phrase Stack (Mobile & Desktop) */}
        <div className="grid place-items-center min-h-[108px] md:min-h-[120px] w-full max-w-4xl">
          {phrases.map((phrase, idx) => (
            <h2
              key={phrase}
              className={`col-start-1 row-start-1 font-display text-[clamp(30px,8vw,66px)] font-normal uppercase leading-[1.12] md:leading-[1.14] text-mm-ink transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                idx === activeIdx
                  ? "opacity-100 translate-y-0"
                  : idx < activeIdx
                  ? "opacity-0 -translate-y-6 pointer-events-none"
                  : "opacity-0 translate-y-6 pointer-events-none"
              }`}
            >
              {phrase}
            </h2>
          ))}
        </div>

        {/* Decorative Drifting Botanical / Spice Ornament */}
        <div className="relative mt-8 flex flex-col items-center gap-3">
          <div className="absolute top-[22px] left-1/2 flex w-[min(68vw,420px)] -translate-x-1/2 items-center justify-between" aria-hidden="true">
            <span className="h-px flex-1 bg-[rgba(93,122,82,0.25)]" />
            <span className="mx-4 h-1 w-1 rotate-45 bg-[rgba(93,122,82,0.4)]" />
            <span className="h-px flex-1 bg-[rgba(93,122,82,0.25)]" />
          </div>
          <svg
            width="44"
            height="44"
            viewBox="0 0 48 48"
            fill="none"
            className="text-mm-botanical mm-animate-float"
            aria-hidden="true"
          >
            <path
              d="M24 6C16 14 14 25 24 42C34 25 32 14 24 6Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path d="M24 10V38" stroke="currentColor" strokeWidth="1.2" />
            <path d="M24 20L18 16M24 26L30 22" stroke="currentColor" strokeWidth="1.1" />
          </svg>
          <span className="font-script text-3xl md:text-4xl text-mm-botanical">
            {siteData.home.brandStatement.footnote}
          </span>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center gap-2 mt-10" aria-hidden="true">
          {phrases.map((p, idx) => (
            <span
              key={p}
              className={`h-1 rounded-full transition-[width,background-color] duration-300 ${
                idx === activeIdx ? "w-8 bg-mm-accent" : "w-2 bg-mm-ink/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
