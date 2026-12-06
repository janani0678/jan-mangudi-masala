"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(titleRef.current, {
        opacity: 0,
        y: 26,
        duration: 1.05,
        ease: "power3.out",
      });

      gsap.to(bgRef.current, {
        yPercent: 12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-mm-dark text-white flex flex-col justify-between pt-28 md:pt-32"
    >
      {/* Ambient Background Layer (Video-ready poster + slow light wash) */}
      <div ref={bgRef} className="absolute inset-0 -z-0 will-change-transform">
        <img
          src={siteData.images.heroPoster.src}
          alt={siteData.images.heroPoster.alt}
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mm-dark/70 via-mm-dark/30 to-mm-dark/85" />
        <span className="mm-light-wash" aria-hidden="true" />
      </div>

      {/* Centered Editorial Headline */}
      <div
        ref={titleRef}
        className="relative z-10 mx-auto max-w-[1140px] px-[var(--gutter-x)] text-center my-auto pb-8"
      >
        <p className="text-[11px] md:text-xs font-medium uppercase tracking-[0.22em] text-mm-brass mb-5">
          {siteData.home.hero.eyebrow}
        </p>
        <h1 className="font-display text-[clamp(38px,6.4vw,92px)] font-normal uppercase leading-[0.94] tracking-[0.02em] text-white">
          {siteData.home.hero.headline}
        </h1>
      </div>
    </section>
  );
}
