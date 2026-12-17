"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function DayNightSplitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        setProgress(0.5);
        return;
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    },
    { scope: sectionRef }
  );

  const nightClip = `${((1 - progress) * 100).toFixed(2)}%`;

  return (
    <section
      ref={sectionRef}
      id="mmDayNightScroll"
      className="relative h-[200svh] bg-mm-dark text-white"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Day Layer */}
        <div className="absolute inset-0">
          <img
            src={siteData.images.splitDay.src}
            alt={siteData.images.splitDay.alt}
            loading="lazy"
            className="h-full w-full object-cover will-change-transform"
            style={{
              transform: `scale(${(1.06 - progress * 0.06).toFixed(3)})`,
            }}
          />
          <div className="absolute inset-0 bg-mm-dark/30" />
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter-x)] text-center transition-opacity duration-200"
            style={{ opacity: Math.max(0, 1 - progress * 1.8) }}
          >
            <h2 className="font-display text-[clamp(42px,6vw,84px)] uppercase leading-[0.94] text-white">
              {siteData.home.dayNightSplit.dayTitle}
            </h2>
            <p className="mt-2 font-script text-[clamp(32px,3.8vw,50px)] text-mm-sand">
              {siteData.home.dayNightSplit.daySub}
            </p>
          </div>
        </div>

        {/* Night Layer (Clip-Path Scrubbed Overlay) */}
        <div
          className="absolute inset-0 will-change-[clip-path]"
          style={{
            clipPath: `inset(0 0 0 ${nightClip})`,
          }}
        >
          <img
            src={siteData.images.splitNight.src}
            alt={siteData.images.splitNight.alt}
            loading="lazy"
            className="h-full w-full object-cover will-change-transform"
            style={{
              transform: `scale(${(1.1 - progress * 0.1).toFixed(3)})`,
            }}
          />
          <div className="absolute inset-0 bg-mm-dark/45" />
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter-x)] text-center transition-opacity duration-200"
            style={{ opacity: Math.min(1, Math.max(0, (progress - 0.35) * 1.9)) }}
          >
            <h2 className="font-display text-[clamp(42px,6vw,84px)] uppercase leading-[0.94] text-white">
              {siteData.home.dayNightSplit.nightTitle}
            </h2>
            <p className="mt-2 font-script text-[clamp(32px,3.8vw,50px)] text-mm-brass">
              {siteData.home.dayNightSplit.nightSub}
            </p>
          </div>
        </div>

        {/* Scrub Progress Indicator */}
        <div className="absolute bottom-8 inset-x-0 z-20 mx-auto flex max-w-md items-center gap-4 px-6">
          <span className="text-[10px] uppercase tracking-[0.18em] text-white/80">Day</span>
          <div className="h-[2px] flex-1 bg-white/25 overflow-hidden">
            <div
              className="h-full bg-mm-brass"
              style={{ width: `${(progress * 100).toFixed(1)}%` }}
            />
          </div>
          <span className="text-[10px] uppercase tracking-[0.18em] text-mm-brass">Night</span>
        </div>
      </div>
    </section>
  );
}
