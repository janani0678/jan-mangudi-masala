"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EventsScrollSection, type EventItem } from "./EventsScrollSection";

gsap.registerPlugin(ScrollTrigger);

interface EventsCurtainPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  events: EventItem[];
}

export function EventsCurtainPage({
  eyebrow,
  title,
  intro,
  imageSrc,
  imageAlt,
  events,
}: EventsCurtainPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroDarkOverlayRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Top hero and calendar section sit in clean normal document flow;
      // all quote/pillar/card animations inside EventsScrollSection remain unchanged.
      return undefined;
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative bg-mm-dark">
      {/* Fixed/Sticky Temple Pillars framing the entire Events page */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-start justify-between">
        <div className="sticky top-0 h-[100svh] w-[96px] shrink-0 overflow-hidden select-none sm:w-[116px] md:w-[clamp(140px,14vw,216px)]">
          <img
            src="/images/pillar-mobile-left-hd.png?v=3"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="relative h-full w-full -translate-x-[12%] object-fill drop-shadow-[0_0_18px_rgba(181,137,61,0.22)] md:hidden"
          />
          <img
            src="/images/pillar-dark-left-hd.png"
            alt=""
            aria-hidden="true"
            width={606}
            height={1980}
            decoding="async"
            className="relative hidden h-full w-full -translate-x-[10%] object-fill brightness-[0.9] contrast-[1.08] sepia-[0.36] saturate-[1.18] drop-shadow-[0_0_24px_rgba(181,137,61,0.24)] md:block"
          />
        </div>

        <div className="sticky top-0 h-[100svh] w-[96px] shrink-0 overflow-hidden select-none sm:w-[116px] md:w-[clamp(140px,14vw,216px)]">
          <img
            src="/images/pillar-mobile-right-hd.png?v=2"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="relative h-full w-full translate-x-[12%] object-fill drop-shadow-[0_0_18px_rgba(181,137,61,0.22)] md:hidden"
          />
          <img
            src="/images/pillar-dark-right-hd.png"
            alt=""
            aria-hidden="true"
            width={602}
            height={1980}
            decoding="async"
            className="relative hidden h-full w-full translate-x-[10%] object-fill brightness-[0.9] contrast-[1.08] sepia-[0.36] saturate-[1.18] drop-shadow-[0_0_24px_rgba(181,137,61,0.24)] md:block"
          />
        </div>
      </div>

      {/* Section 1: Normal-flow full-viewport hero */}
      <section className="relative z-0 flex h-[100svh] w-full items-end overflow-hidden bg-mm-dark pb-20 pt-28 text-white md:pt-32">
        <img
          ref={heroBgRef}
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-75 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mm-dark via-mm-dark/45 to-mm-dark/60" />
        <span className="mm-light-wash" aria-hidden="true" />

        {/* Scroll-driven black dimming layer */}
        <div
          ref={heroDarkOverlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-black opacity-0 will-change-[opacity]"
        />

        <div
          ref={heroContentRef}
          className="relative z-10 mx-auto w-full max-w-[1280px] px-[98px] will-change-[transform,opacity] sm:px-[120px] md:px-[var(--gutter-x)]"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-mm-brass">
            {eyebrow}
          </p>
          <h1 className="font-display text-[clamp(38px,5.2vw,72px)] font-normal uppercase leading-[0.96] text-white">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
            {intro}
          </p>
        </div>
      </section>

      {/* Section 2: Calendar Stack placed cleanly below the hero */}
      <div
        ref={curtainRef}
        className="relative z-[1] bg-mm-dark border-t border-mm-brass/25 overflow-x-clip"
      >
        <EventsScrollSection events={events} />
      </div>
    </div>
  );
}
