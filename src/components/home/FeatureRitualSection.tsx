"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function FeatureRitualSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  const ritual = siteData.home.featureRitual;
  const steps = ritual.steps;

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(headerRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(leftRef.current, {
        x: -36,
        y: 16,
        opacity: 0,
        duration: 1,
        delay: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(centerRef.current, {
        y: 28,
        scale: 0.96,
        opacity: 0,
        duration: 1,
        delay: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(rightRef.current, {
        x: 36,
        y: 16,
        opacity: 0,
        duration: 1,
        delay: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-mm-sand text-mm-ink py-[var(--section-py)]"
    >
      <span className="mm-light-wash opacity-60" aria-hidden="true" />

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

      <div className="relative z-10 mx-auto max-w-[1360px] px-[var(--gutter-x)] text-center">
        <div ref={headerRef}>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mm-soft mb-4">
            {ritual.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(52px,8vw,112px)] font-normal uppercase leading-[0.82] text-mm-ink">
            {ritual.title}
          </h2>
          <p className="font-script text-[clamp(22px,2.6vw,34px)] leading-[0.7] text-mm-botanical mt-2">
            {ritual.script}
          </p>

          {/* Flanking Ornamental Rule */}
          <div className="mt-6 md:mt-8 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px w-[min(18vw,120px)] bg-[rgba(93,122,82,0.3)]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[rgba(93,122,82,0.45)]" />
            <span className="h-px w-[min(18vw,120px)] bg-[rgba(93,122,82,0.3)]" />
          </div>
        </div>

        {/* 3-Image Ritual-Step Composition */}
        <div className="mt-10 md:mt-14 grid grid-cols-12 items-end gap-4 md:gap-8">
          <div ref={leftRef} className="col-span-4 md:col-span-3 flex flex-col items-center">
            <div className="w-full rounded-image border border-[rgba(181,137,61,0.25)] bg-white p-1.5 shadow-md mm-animate-float">
              <img
                src={siteData.images.ritualLeft.src}
                alt={siteData.images.ritualLeft.alt}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-[6px] object-cover"
              />
            </div>
            <p className="mt-4 text-xs font-medium tabular-nums tracking-[0.14em] text-mm-accent">
              {steps[0].number}
            </p>
            <h3 className="mt-1 font-display text-sm md:text-base uppercase tracking-[0.04em] text-mm-ink">
              {steps[0].label}
            </h3>
            <p className="mt-1 text-[11px] md:text-xs leading-relaxed text-mm-soft">
              {steps[0].caption}
            </p>
          </div>

          <div ref={centerRef} className="col-span-4 md:col-span-6 flex flex-col items-center -translate-y-2 md:-translate-y-5">
            <div className="w-full max-w-[360px] rounded-image border border-[rgba(181,137,61,0.3)] bg-white p-2 shadow-[0_18px_40px_rgba(42,24,16,0.14)] mm-animate-breathe">
              <img
                src={siteData.images.ritualCenter.src}
                alt={siteData.images.ritualCenter.alt}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-[6px] object-cover"
              />
            </div>
            <p className="mt-4 text-xs font-medium tabular-nums tracking-[0.14em] text-mm-accent">
              {steps[1].number}
            </p>
            <h3 className="mt-1 font-display text-base md:text-lg uppercase tracking-[0.04em] text-mm-ink">
              {steps[1].label}
            </h3>
            <p className="mt-1 text-[11px] md:text-xs leading-relaxed text-mm-soft max-w-[220px]">
              {steps[1].caption}
            </p>
          </div>

          <div ref={rightRef} className="col-span-4 md:col-span-3 flex flex-col items-center">
            <div className="w-full rounded-image border border-[rgba(181,137,61,0.25)] bg-white p-1.5 shadow-md mm-animate-float-reverse">
              <img
                src={siteData.images.ritualRight.src}
                alt={siteData.images.ritualRight.alt}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-[6px] object-cover"
              />
            </div>
            <p className="mt-4 text-xs font-medium tabular-nums tracking-[0.14em] text-mm-accent">
              {steps[2].number}
            </p>
            <h3 className="mt-1 font-display text-sm md:text-base uppercase tracking-[0.04em] text-mm-ink">
              {steps[2].label}
            </h3>
            <p className="mt-1 text-[11px] md:text-xs leading-relaxed text-mm-soft">
              {steps[2].caption}
            </p>
          </div>
        </div>

        <p className="mx-auto mt-12 md:mt-16 max-w-xl text-sm md:text-[15px] leading-relaxed text-mm-soft">
          {ritual.copy}
        </p>
      </div>
    </section>
  );
}
