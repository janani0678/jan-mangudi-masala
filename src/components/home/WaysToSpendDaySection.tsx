"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import siteData from "@/data/site.json";

export function WaysToSpendDaySection() {
  const cards = siteData.home.waysToSpendDay.cards;
  const [activeIdx, setActiveIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const applyCoverflow = useCallback((virtualIdx: number) => {
    const vw = window.innerWidth;
    const isMobile = vw < 768;
    const isLarge = vw >= 1024;
    const sideAngle = isMobile ? 32 : 55;
    const neighborGap = isMobile ? 118 : isLarge ? 230 : 190;
    const stackStep = isMobile ? 44 : isLarge ? 60 : 50;
    const maxVisible = isMobile ? 1.55 : 2.8;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = idx - virtualIdx;
      const absDist = Math.abs(dist);
      const sign = dist === 0 ? 0 : dist > 0 ? 1 : -1;

      const sideFactor = Math.min(1, absDist);
      const rotateY = -sign * sideAngle * sideFactor;
      const extraSteps = Math.max(0, absDist - 1);
      const translateX =
        dist === 0 ? 0 : sign * (neighborGap * sideFactor + extraSteps * stackStep);
      const translateZ = -150 * sideFactor - extraSteps * 24;
      const scale = Math.max(0.6, 1 - 0.22 * sideFactor - extraSteps * 0.05);
      const opacity =
        absDist > maxVisible ? 0 : Math.max(0.32, 1 - absDist * 0.22);

      el.style.transform = `translate3d(${translateX.toFixed(1)}px, 0, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(50 - absDist * 10));
      el.style.pointerEvents = absDist <= maxVisible ? "auto" : "none";
    });
  }, []);

  useEffect(() => {
    applyCoverflow(activeIdx);
  }, [activeIdx, applyCoverflow]);

  useEffect(() => {
    const onResize = () => applyCoverflow(activeIdx);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIdx, applyCoverflow]);

  const goToCard = useCallback(
    (targetIdx: number) => {
      const len = cards.length;
      if (len === 0) return;
      setActiveIdx(((targetIdx % len) + len) % len);
    },
    [cards.length]
  );

  const prevCard = () => goToCard(activeIdx - 1);
  const nextCard = () => goToCard(activeIdx + 1);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    didSwipe.current = false;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = dragStartX.current - e.clientX;
    dragStartX.current = null;
    if (Math.abs(delta) > 36) {
      didSwipe.current = true;
      if (delta > 0) nextCard();
      else prevCard();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextCard();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevCard();
    }
  };

  const activeCard = cards[activeIdx] ?? cards[0];

  return (
    <section
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label={siteData.home.waysToSpendDay.title}
      className="relative bg-mm-paper pt-[var(--section-py)] pb-0 text-mm-ink focus-visible:outline-none"
    >
      <div className="relative">

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col px-[var(--gutter-x)] pb-[100px] md:block md:h-auto md:pb-[180px]">
          {/* Header Row */}
          <div className="-translate-x-4 -translate-y-3 mb-1 grid grid-cols-1 gap-1 md:-translate-x-8 md:-translate-y-6 md:mb-3 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-mm-soft">
                {siteData.home.waysToSpendDay.eyebrow}
              </p>
              <div className="flex flex-wrap items-baseline gap-x-4">
                <h2 className="font-display text-[clamp(28px,3.2vw,44px)] font-normal uppercase leading-[1.08] text-mm-ink">
                  {siteData.home.waysToSpendDay.title}
                </h2>
                <span className="font-script text-[clamp(28px,3vw,40px)] leading-[0.6] text-mm-botanical">
                  {siteData.home.waysToSpendDay.script}
                </span>
              </div>

            </div>


          </div>

          {/* 3D Coverflow Stage (Design-System Tokens Only) */}
          {reducedMotion ? (
            <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
              {cards.map((card, idx) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => goToCard(idx === activeIdx ? activeIdx + 1 : idx)}
                  className={`w-[72vw] sm:w-[300px] shrink-0 snap-center overflow-hidden rounded-card border transition-opacity ${
                    idx === activeIdx
                      ? "border-mm-accent/40 shadow-[0_14px_34px_rgba(42,24,16,0.12)]"
                      : "border-mm-ink/[12%] opacity-75"
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="relative mt-1 flex-none md:mt-0 md:block">
              <button
                type="button"
                onClick={prevCard}
                aria-label="Previous experience"
                className="absolute -left-[var(--gutter-x)] top-1/2 z-[60] -translate-y-1/2 inline-flex size-14 items-center justify-start pl-1 text-[var(--footer-brown,#3B2314)] transition-opacity hover:opacity-70 md:left-2 md:size-16 md:justify-center md:pl-0"
              >
                <ChevronLeft className="size-10 md:size-12" strokeWidth={2.25} />
              </button>

              <button
                type="button"
                onClick={nextCard}
                aria-label="Next experience"
                className="absolute -right-[var(--gutter-x)] top-1/2 z-[60] -translate-y-1/2 inline-flex size-14 items-center justify-end pr-1 text-[var(--footer-brown,#3B2314)] transition-opacity hover:opacity-70 md:right-2 md:size-16 md:justify-center md:pr-0"
              >
                <ChevronRight className="size-10 md:size-12" strokeWidth={2.25} />
              </button>

              <div
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => {
                  dragStartX.current = null;
                }}
                onPointerLeave={() => {
                  dragStartX.current = null;
                }}
                className="relative mx-auto flex h-[330px] sm:h-[340px] md:h-[320px] lg:h-[360px] w-full touch-pan-y select-none cursor-grab items-center justify-center overflow-hidden active:cursor-grabbing [perspective:1100px]"
              >
                <div className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]">
                  {cards.map((card, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={card.title}
                        ref={(el) => {
                          cardRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => {
                          if (didSwipe.current) {
                            didSwipe.current = false;
                            return;
                          }
                          goToCard(isActive ? activeIdx + 1 : idx);
                        }}
                        aria-label={isActive ? `Next experience after ${card.title}` : `View ${card.title}`}
                        aria-pressed={isActive}
                        className={`absolute w-[62vw] max-w-[250px] sm:w-[300px] md:max-w-none md:w-[500px] lg:w-[600px] overflow-hidden rounded-card border bg-mm-surface transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-accent ${
                          isActive
                            ? "border-mm-accent/40 shadow-[0_20px_44px_rgba(42,24,16,0.16)]"
                            : "border-mm-ink/[12%] shadow-[0_12px_28px_rgba(42,24,16,0.10)]"
                        }`}
                      >
                        <img
                          src={card.image}
                          alt={card.title}
                          loading="lazy"
                          draggable={false}
                          className="aspect-[4/5] w-full object-cover md:aspect-[16/10]"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Soft design-system shadow beneath the row */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-1/2 h-5 w-[min(74vw,480px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(42,24,16,0.14)_0%,transparent_72%)] blur-sm"
                />
              </div>
            </div>
          )}

          {/* Title & Single-Line Description Below the 3D Coverflow */}
          <div
            key={activeCard.title}
            className="mx-auto mt-1 max-w-2xl pb-0 text-center transition-opacity duration-300 md:mt-5"
          >
            <h3 className="font-display text-xl uppercase text-mm-ink md:text-3xl">
              {activeCard.title}
            </h3>
            <p className="mt-0.5 line-clamp-2 text-base leading-relaxed text-mm-soft md:mt-1.5 md:line-clamp-2 md:text-lg">
              {activeCard.blurb}
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex w-full items-end justify-between">
          <img
            src="/images/kuthuvilaku.png"
            alt=""
            aria-hidden="true"
            className="h-auto w-[20vw] max-w-[96px] select-none object-contain object-bottom opacity-95 md:w-[14vw] md:max-w-[260px]"
          />
          <img
            src="/images/kuthuvilaku.png"
            alt=""
            aria-hidden="true"
            className="h-auto w-[20vw] max-w-[96px] -scale-x-100 select-none object-contain object-bottom opacity-95 md:w-[14vw] md:max-w-[260px]"
          />
        </div>
      </div>
    </section>
  );
}
