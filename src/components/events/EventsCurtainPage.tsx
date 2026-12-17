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

      mm.add(
        {
          isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const isDesktop = context.conditions?.isDesktop;
          const insetPx = isDesktop ? 24 : 12;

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
            marginLeft: insetPx,
            marginRight: insetPx,
            borderTopLeftRadius: isDesktop ? 24 : 16,
            borderTopRightRadius: isDesktop ? 24 : 16,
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
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative">
      {/* Section 1: Fixed Full-Viewport Hero (completely stationary at top: 0) */}
      <section className="fixed inset-x-0 top-0 z-0 flex h-screen w-full items-end overflow-hidden bg-mm-dark pb-16 pt-32 text-white md:pb-20">
        <img
          ref={heroBgRef}
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-75 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mm-dark/90 via-mm-dark/40 to-mm-dark/60" />
        <span className="mm-light-wash" aria-hidden="true" />

        {/* Scroll-driven black dimming layer (opacity 0 -> 0.6) */}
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

      {/* Normal-flow 100vh spacer so Section 1 is seen first before Section 2 rises */}
      <div aria-hidden="true" className="pointer-events-none h-screen" />

      {/* Section 2: Rising Solid Curtain (inset -> full width, covers Section 1) */}
      <div
        ref={curtainRef}
        className="relative z-[1] bg-mm-dark border-t border-mm-brass/25 overflow-x-clip shadow-[0_-24px_60px_rgba(0,0,0,0.55)] will-change-[margin,border-radius]"
      >
        <EventsScrollSection events={events} />
      </div>
    </div>
  );
}
