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
          className="relative z-10 mx-auto w-full max-w-[1280px] px-[var(--gutter-x)] will-change-[transform,opacity]"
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
