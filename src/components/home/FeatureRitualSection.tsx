"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function FeatureRitualSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(leftRef.current, {
        x: -36,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(rightRef.current, {
        x: 36,
        opacity: 0,
        duration: 1,
        delay: 0.12,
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
      <div className="relative z-10 mx-auto max-w-[1360px] px-[var(--gutter-x)] text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mm-soft mb-4">
          {siteData.home.featureRitual.eyebrow}
        </p>
        <h2 className="font-display text-[clamp(52px,8vw,112px)] font-normal uppercase leading-[0.82] text-mm-ink">
          {siteData.home.featureRitual.title}
        </h2>

        {/* 3-Image Flanking Composition */}
        <div className="mt-10 md:mt-14 grid grid-cols-12 items-center gap-4 md:gap-8">
          <div ref={leftRef} className="col-span-4 md:col-span-3">
            <img
              src={siteData.images.ritualLeft.src}
              alt={siteData.images.ritualLeft.alt}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-image object-cover shadow-md mm-animate-float"
            />
          </div>

          <div className="col-span-4 md:col-span-6 flex justify-center">
            <img
              src={siteData.images.ritualCenter.src}
              alt={siteData.images.ritualCenter.alt}
              loading="lazy"
              className="aspect-[3/4] w-full max-w-[360px] rounded-image object-cover mm-animate-breathe"
            />
          </div>

          <div ref={rightRef} className="col-span-4 md:col-span-3">
            <img
              src={siteData.images.ritualRight.src}
              alt={siteData.images.ritualRight.alt}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-image object-cover shadow-md mm-animate-float-reverse"
            />
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-xl text-sm md:text-[15px] leading-relaxed text-mm-soft">
          {siteData.home.featureRitual.copy}
        </p>
      </div>
    </section>
  );
}
