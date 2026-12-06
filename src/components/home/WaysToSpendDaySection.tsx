"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function WaysToSpendDaySection() {
  const cards = siteData.home.waysToSpendDay.cards;
  const [activeIdx, setActiveIdx] = useState(0);
  const [offsetPx, setOffsetPx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(headerRef.current, {
        opacity: 0,
        y: 24,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const cardEls = trackRef.current ? Array.from(trackRef.current.children) : [];
      gsap.from(cardEls, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const nextCard = () => setActiveIdx((prev) => (prev + 1) % cards.length);
  const prevCard = () => setActiveIdx((prev) => (prev - 1 + cards.length) % cards.length);

  useEffect(() => {
    const updateOffset = () => {
      const track = trackRef.current;
      const target = track?.children[activeIdx] as HTMLElement | undefined;
      if (target) {
        setOffsetPx(target.offsetLeft);
      }
    };

    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, [activeIdx]);

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) nextCard();
      else prevCard();
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-mm-paper text-mm-ink py-[var(--section-py)] overflow-hidden"
    >
      {/* Soft Terracotta Corner Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(181,137,61,0.12),transparent_70%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -right-6 top-10 h-24 w-24 text-[rgba(93,122,82,0.15)] hidden md:block"
      >
        <path
          d="M60 10C38 28 28 50 60 110C92 50 82 28 60 10Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d="M60 22V98" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M60 46L44 36M60 62L76 52M60 78L44 68" fill="none" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-[var(--gutter-x)]">
        {/* Header Row */}
        <div ref={headerRef} className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end mb-10 md:mb-12">
          <div className="md:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mm-soft mb-3">
              {siteData.home.waysToSpendDay.eyebrow}
            </p>
            <div className="flex flex-wrap items-baseline gap-x-4">
              <h2 className="font-display text-[clamp(30px,3.2vw,44px)] font-normal uppercase leading-[1.1] text-mm-ink">
                {siteData.home.waysToSpendDay.title}
              </h2>
              <span className="font-script text-[clamp(30px,3vw,42px)] leading-[0.6] text-mm-botanical">
                {siteData.home.waysToSpendDay.script}
              </span>
            </div>
            <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-mm-soft max-w-xl">
              {siteData.home.waysToSpendDay.intro}
            </p>
          </div>

          {/* Counter */}
          <div className="flex md:col-span-5 items-center justify-end">
            <span className="text-xs font-medium tracking-[0.14em] tabular-nums">
              {String(activeIdx + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Unified Sliding Rail with Peeking Next Card (Mobile & Desktop) */}
        <div
          className="overflow-hidden touch-pan-y"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            ref={trackRef}
            className="flex gap-4 md:gap-5 transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              transform: `translate3d(-${offsetPx}px, 0, 0)`,
            }}
          >
            {cards.map((card, idx) => (
              <article
                key={card.title}
                onClick={() => setActiveIdx(idx)}
                className="w-[78vw] sm:w-[54%] md:w-[34%] shrink-0 cursor-pointer"
              >
                <div
                  className={`rounded-card border border-mm-ink/12 bg-white/70 p-3.5 md:p-4 transition-[opacity,transform,border-color] duration-500 ${
                    idx === activeIdx
                      ? "opacity-100 border-mm-accent/40 shadow-[0_14px_34px_rgba(42,24,16,0.08)]"
                      : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="relative overflow-hidden rounded-image mb-3.5 md:mb-4">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    {idx === activeIdx && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          nextCard();
                        }}
                        aria-label="Next experience"
                        className="absolute bottom-3 right-3 inline-flex size-11 md:size-12 items-center justify-center rounded-full border border-[rgba(181,137,61,0.55)] bg-[rgba(42,24,16,0.85)] text-mm-brass backdrop-blur-sm transition-[background-color,border-color,transform] duration-200 hover:bg-mm-ink hover:border-mm-brass active:scale-95"
                      >
                        <ArrowRight className="size-4" strokeWidth={1.5} />
                      </button>
                    )}
                    {idx === activeIdx + 2 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          prevCard();
                        }}
                        aria-label="Previous experience"
                        className="absolute bottom-3 left-3 inline-flex size-11 md:size-12 items-center justify-center rounded-full border border-[rgba(181,137,61,0.55)] bg-[rgba(42,24,16,0.85)] text-mm-brass backdrop-blur-sm transition-[background-color,border-color,transform] duration-200 hover:bg-mm-ink hover:border-mm-brass active:scale-95"
                      >
                        <ArrowLeft className="size-4" strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 md:gap-2 mb-2 md:mb-2.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] md:text-[10.5px] uppercase tracking-[0.12em] md:tracking-[0.14em] text-mm-soft border border-mm-ink/15 px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-2xl uppercase text-mm-ink">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs md:text-[13px] leading-relaxed text-mm-soft">
                    {card.blurb}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Unified Progress Bar */}
          <div className="mt-6 md:mt-8 h-[2px] w-full bg-mm-ink/10 overflow-hidden">
            <div
              className="h-full bg-mm-accent transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${((activeIdx + 1) / cards.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
