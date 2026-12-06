"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

const AUTO_ADVANCE_MS = 2000;

export function MasterpiecesCarouselSection() {
  const dishes = siteData.home.masterpieces.dishes;
  const n = dishes.length;
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const canHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const pauseTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = () => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    pauseTimer();
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % n);
    }, AUTO_ADVANCE_MS);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || !headerRef.current) return;

      gsap.from(headerRef.current, {
        opacity: 0,
        y: 26,
        duration: 1.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const goTo = (i: number) => {
    setActive(((i % n) + n) % n);
    startTimer();
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    pauseTimer();
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      startTimer();
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      goTo(delta > 0 ? active + 1 : active - 1);
    } else {
      // Plain tap, not a swipe: goTo() wasn't called, so resume autoplay here.
      startTimer();
    }
  };

  const current = dishes[active];

  return (
    <section
      ref={sectionRef}
      id="mmMasterpieces"
      className="relative overflow-hidden bg-mm-dark text-mm-paper py-[var(--section-py)]"
    >
      {/* Warm Brass & Ember Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(181,137,61,0.15),rgba(164,59,46,0.06)_42%,transparent_72%)]"
      />
      <span className="mm-light-wash opacity-75" aria-hidden="true" />

      {/* Section Header */}
      <div
        ref={headerRef}
        className="relative z-10 mx-auto max-w-[1360px] px-[var(--gutter-x)] text-center mb-12 md:mb-16"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mm-brass mb-4">
          — {siteData.home.masterpieces.eyebrow} —
        </p>
        <h2 className="font-display text-[clamp(30px,4vw,54px)] font-normal uppercase leading-[1.04] text-white max-w-3xl mx-auto">
          {siteData.home.masterpieces.title}{" "}
          <span className="font-script text-[clamp(34px,4.2vw,56px)] leading-[0.6] text-mm-brass normal-case inline-block">
            {siteData.home.masterpieces.script}
          </span>
        </h2>
      </div>

      {/* Fanned Circular Masterpieces Stage */}
      <div
        className="relative z-10 h-[290px] sm:h-[430px] md:h-[580px] flex items-center justify-center touch-pan-y"
        onMouseEnter={() => canHover() && pauseTimer()}
        onMouseLeave={() => canHover() && startTimer()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {dishes.map((dish, i) => {
          let diff = (((i - active) % n) + n) % n;
          if (diff > n / 2) diff -= n;
          const abs = Math.abs(diff);
          const visible = abs <= 1;
          const translate = diff * 114;
          const scale = diff === 0 ? 1 : 0.86;
          const rotate = diff * 8;
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.55 : 0;

          return (
            <button
              key={dish.number}
              type="button"
              aria-label={`Show ${dish.name}`}
              onClick={() => diff !== 0 && goTo(i)}
              className="mm-masterpiece-plate absolute w-[clamp(240px,64vw,560px)] aspect-square rounded-full overflow-hidden transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: `translate3d(${translate}%, 0, 0) scale(${scale}) rotate(${rotate}deg)`,
                opacity,
                zIndex: 10 - abs,
                pointerEvents: visible && diff !== 0 ? "auto" : "none",
                cursor: diff !== 0 && visible ? "pointer" : "default",
                boxShadow:
                  diff === 0
                    ? "0 30px 60px -20px rgba(0,0,0,0.65), 0 0 0 2px rgba(181,137,61,0.65)"
                    : "0 16px 32px -14px rgba(0,0,0,0.5), 0 0 0 1px rgba(250,246,240,0.14)",
              }}
            >
              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          );
        })}
      </div>

      {/* Active Plate Caption & Dot Indicators */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-[var(--gutter-x)] text-center mt-8 md:mt-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] tabular-nums text-mm-brass mb-2">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
        <h3 className="font-display text-2xl md:text-3xl uppercase tracking-[0.02em] text-mm-paper mb-2 transition-opacity duration-500">
          {current.name}
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-white/70 max-w-md mx-auto mb-6">
          {current.line}
        </p>

        <div className="flex items-center justify-center gap-2">
          {dishes.map((dish, i) => (
            <button
              key={dish.number}
              type="button"
              aria-label={`Go to ${dish.name}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === active ? "w-6 bg-mm-brass" : "w-1.5 bg-white/25 hover:bg-white/55"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
