"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function WaysToSpendDaySection() {
  const cards = siteData.home.waysToSpendDay.cards;
  const [activeIdx, setActiveIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIdxRef = useRef(0);
  const dragStartX = useRef<number | null>(null);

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

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      applyCoverflow(0);

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const virtualIdx = self.progress * (cards.length - 1);
          applyCoverflow(virtualIdx);

          const nearest = Math.round(virtualIdx);
          if (nearest !== activeIdxRef.current) {
            activeIdxRef.current = nearest;
            setActiveIdx(nearest);
          }
        },
      });

      const onResize = () => {
        ScrollTrigger.refresh();
        applyCoverflow(st.progress * (cards.length - 1));
      };
      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        st.kill();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion, cards.length, applyCoverflow] }
  );

  const scrollToCard = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(cards.length - 1, targetIdx));
      if (reducedMotion || !sectionRef.current) {
        setActiveIdx(clamped);
        return;
      }
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(
        1,
        sectionRef.current.offsetHeight - window.innerHeight
      );
      const targetProgress = clamped / Math.max(1, cards.length - 1);
      window.scrollTo({
        top: sectionTop + targetProgress * scrollable,
        behavior: "smooth",
      });
    },
    [cards.length, reducedMotion]
  );

  const prevCard = () => scrollToCard(activeIdx - 1);
  const nextCard = () => scrollToCard(activeIdx + 1);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = dragStartX.current - e.clientX;
    dragStartX.current = null;
    if (Math.abs(delta) > 36) {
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
      className={`relative bg-mm-paper text-mm-ink focus-visible:outline-none ${
        reducedMotion ? "py-[var(--section-py)]" : "h-[300vh]"
      }`}
    >
      <div
        className={`${
          reducedMotion
            ? "relative"
            : "sticky top-0 flex h-auto flex-col justify-start overflow-hidden pt-[calc(var(--header-h)+2px)] pb-0 md:h-screen md:justify-center md:pt-[calc(var(--header-h)+24px)] md:pb-12"
        }`}
      >

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col px-[var(--gutter-x)] md:block md:h-auto">
          {/* Header Row */}
          <div className="mb-1 grid grid-cols-1 gap-1 md:mb-3 md:grid-cols-12 md:items-end">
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
              <p className="mt-1.5 text-xs leading-relaxed text-mm-soft md:text-sm">
                Six courtyard rituals from dawn kaapi to twilight lamps.
              </p>
            </div>


          </div>

          {/* 3D Coverflow Stage (Design-System Tokens Only) */}
          {reducedMotion ? (
            <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
              {cards.map((card, idx) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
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
                disabled={activeIdx === 0}
                aria-label="Previous experience"
                className="absolute left-0 top-1/2 z-[60] -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full border border-mm-ink/15 bg-mm-paper/90 text-mm-ink backdrop-blur-sm transition-colors hover:border-mm-accent hover:text-mm-accent disabled:pointer-events-none disabled:opacity-25 md:left-2 md:size-11"
              >
                <ChevronLeft className="size-5 md:size-6" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={nextCard}
                disabled={activeIdx === cards.length - 1}
                aria-label="Next experience"
                className="absolute right-0 top-1/2 z-[60] -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full border border-mm-ink/15 bg-mm-paper/90 text-mm-ink backdrop-blur-sm transition-colors hover:border-mm-accent hover:text-mm-accent disabled:pointer-events-none disabled:opacity-25 md:right-2 md:size-11"
              >
                <ChevronRight className="size-5 md:size-6" strokeWidth={1.5} />
              </button>

              <div
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                className="relative mx-auto flex h-[330px] sm:h-[340px] md:h-[320px] lg:h-[360px] w-full cursor-grab items-center justify-center overflow-hidden active:cursor-grabbing touch-pan-y [perspective:1100px]"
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
                        onClick={() => scrollToCard(idx)}
                        aria-label={`View ${card.title}`}
                        aria-pressed={isActive}
                        className={`absolute w-[62vw] max-w-[250px] sm:w-[300px] md:max-w-none md:w-[500px] lg:w-[600px] overflow-hidden rounded-card border bg-mm-surface will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-accent ${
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
            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-mm-soft md:mt-1.5 md:line-clamp-1 md:text-[15px]">
              {activeCard.blurb}
            </p>
          </div>
        </div>

        <div className="relative z-[5] mt-0 flex w-full shrink-0 items-end justify-between md:absolute md:inset-x-0 md:bottom-0 md:block">
          <img
            src="/images/kuthuvilaku.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-[20vw] max-w-[96px] select-none object-contain object-bottom opacity-95 md:absolute md:bottom-0 md:left-0 md:w-[14vw] md:max-w-[260px]"
          />
          <img
            src="/images/kuthuvilaku.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-[20vw] max-w-[96px] -scale-x-100 select-none object-contain object-bottom opacity-95 md:absolute md:bottom-0 md:right-0 md:w-[14vw] md:max-w-[260px]"
          />
        </div>
      </div>
    </section>
  );
}
