"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function AtmosphereBandSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(titleRef.current, {
        opacity: 0,
        y: 28,
        duration: 1.05,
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
      className="relative z-10 min-h-[75svh] md:min-h-[88svh] w-full overflow-hidden bg-mm-dark text-white flex items-center justify-center -mt-[50svh] lg:-mt-[54svh]"
    >
      {/* Sweeping Organic Top Wave Transition (Matches Pier88 00:19-00:23 plate exit wave) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 z-20 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block h-[42px] md:h-[76px] w-full fill-white"
        >
          <path d="M0,0 L1440,0 L1440,36 C1180,96 860,12 520,56 C280,86 110,64 0,32 Z" />
        </svg>
      </div>

      <img
        src={siteData.images.atmosphereVideo.src}
        alt={siteData.images.atmosphereVideo.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-mm-dark/45" />
      <span className="mm-light-wash" aria-hidden="true" />

      <div
        ref={titleRef}
        className="relative z-10 mx-auto max-w-4xl px-[var(--gutter-x)] pt-12 text-center"
      >
        <h2 className="font-display text-[clamp(36px,4.2vw,58px)] font-normal uppercase leading-[0.94] text-white">
          {siteData.home.atmosphereBand.lineOne}
        </h2>
        <p className="mt-3 font-script text-[clamp(36px,4.5vw,60px)] leading-[0.75] text-mm-brass">
          {siteData.home.atmosphereBand.lineTwo}
        </p>
      </div>
    </section>
  );
}
