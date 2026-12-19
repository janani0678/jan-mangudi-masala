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
      const mm = gsap.matchMedia();

      // Rising curtain choreography only on tablet/desktop viewports;
      // mobile uses clean normal document flow to prevent touch-scroll stalls or jumps.
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (
          !curtainRef.current ||
          !heroBgRef.current ||
          !heroDarkOverlayRef.current ||
          !heroContentRef.current
        ) {
          return;
        }

        gsap.set(heroDarkOverlayRef.current, { opacity: 0 });
        gsap.set(heroContentRef.current, { opacity: 1, y: 0 });
        gsap.set(heroBgRef.current, { scale: 1 });
        gsap.set(curtainRef.current, {
          marginLeft: 24,
          marginRight: 24,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: curtainRef.current,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          heroDarkOverlayRef.current,
          {
            opacity: 0.6,
            ease: "none",
          },
          0
        )
          .to(
            heroContentRef.current,
            {
              opacity: 0.15,
              y: -30,
              ease: "none",
            },
            0
          )
          .to(
            heroBgRef.current,
            {
              scale: 1.08,
              ease: "none",
            },
            0
          )
          .to(
            curtainRef.current,
            {
              marginLeft: 0,
              marginRight: 0,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              ease: "none",
            },
            0
          );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative bg-mm-dark">
      {/* Section 1: Mobile normal-flow hero; Desktop fixed full-viewport hero */}
      <section className="relative z-0 flex min-h-[76svh] w-full items-end overflow-hidden bg-mm-dark pb-14 pt-28 text-white md:fixed md:inset-x-0 md:top-0 md:h-screen md:min-h-0 md:pb-20 md:pt-32">
        <img
          ref={heroBgRef}
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-75 md:will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mm-dark via-mm-dark/45 to-mm-dark/60" />
        <span className="mm-light-wash" aria-hidden="true" />

        {/* Desktop scroll-driven black dimming layer */}
        <div
          ref={heroDarkOverlayRef}
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0 z-[2] bg-black opacity-0 will-change-[opacity]"
        />

        <div
          ref={heroContentRef}
          className="relative z-10 mx-auto w-full max-w-[1280px] px-[var(--gutter-x)] md:will-change-[transform,opacity]"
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

      {/* Desktop spacer matching fixed hero height */}
      <div aria-hidden="true" className="pointer-events-none hidden md:block h-screen" />

      {/* Section 2: Calendar Stack */}
      <div
        ref={curtainRef}
        className="relative z-[1] bg-mm-dark border-t border-mm-brass/25 overflow-x-clip md:shadow-[0_-24px_60px_rgba(0,0,0,0.55)]"
      >
        <EventsScrollSection events={events} />
      </div>
    </div>
  );
}
