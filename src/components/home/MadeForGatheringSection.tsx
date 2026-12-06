"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function MadeForGatheringSection() {
  const dishes = siteData.home.madeForGathering.dishes;
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const visualRef = useRef<HTMLDivElement>(null);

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

      const rows = rowRefs.current.filter(Boolean);
      gsap.from(rows, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(visualRef.current, {
        opacity: 0,
        y: 28,
        scale: 0.96,
        duration: 1.05,
        delay: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // Pin the section while scrolling steps through each dish one at a time,
      // then release into normal scroll once the last dish has been shown.
      const n = dishes.length;
      if (n > 1) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + window.innerHeight * 0.85 * (n - 1),
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          snap: {
            snapTo: 1 / (n - 1),
            duration: 0.35,
            ease: "power1.inOut",
          },
          onUpdate: (self) => {
            setActiveIdx(Math.round(self.progress * (n - 1)));
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-mm-paper text-mm-ink py-[var(--section-py)]">
      <div className="mx-auto max-w-[1360px] px-[var(--gutter-x)]">
        {/* Heading */}
        <div ref={headerRef} className="mb-8 md:mb-12 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mm-soft mb-3">
              {siteData.home.madeForGathering.eyebrow}
            </p>
            <div className="flex flex-wrap items-baseline gap-x-4">
              <h2 className="font-display text-[clamp(30px,3.4vw,48px)] font-normal uppercase leading-[1.08] text-mm-ink">
                {siteData.home.madeForGathering.title}
              </h2>
              <span className="font-script text-[clamp(30px,3vw,42px)] leading-[0.6] text-mm-botanical">
                {siteData.home.madeForGathering.script}
              </span>
            </div>
          </div>
          <span className="text-xs font-medium tracking-[0.14em] tabular-nums text-mm-soft shrink-0">
            {String(activeIdx + 1).padStart(2, "0")} / {String(dishes.length).padStart(2, "0")}
          </span>
        </div>

        {/* Unified Interactive Numbered List + Large Swapping Dish Showcase (Mobile & Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1 md:col-span-7 divide-y divide-mm-ink/[12%] border-y border-mm-ink/[12%]">
            {dishes.map((dish, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={dish.number}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="group w-full py-4 md:py-6 text-left focus-visible:outline-none"
                >
                  <div
                    className={`transition-[filter,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:!blur-none motion-reduce:!opacity-100 ${
                      isActive ? "opacity-100 blur-none" : "opacity-45 blur-[3px]"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4 md:gap-5">
                        <span
                          className={`text-xs font-medium tracking-[0.16em] tabular-nums transition-colors ${
                            isActive ? "text-mm-accent" : "text-mm-soft"
                          }`}
                        >
                          {dish.number}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl lg:text-3xl uppercase text-mm-ink">
                          {dish.name}
                        </h3>
                      </div>
                      <span className="text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-mm-soft hidden sm:inline shrink-0">
                        {dish.tags.join(" / ")}
                      </span>
                    </div>
                    <div
                      className={`overflow-hidden transition-[max-height,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:!max-h-none motion-reduce:!opacity-100 ${
                        isActive ? "max-h-20 opacity-100 mt-1.5 md:mt-2" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="pl-8 md:pl-10 text-xs md:text-sm leading-relaxed text-mm-soft max-w-lg">
                        {dish.blurb}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Swapping Dish Visual */}
          <div className="order-1 md:order-2 md:col-span-5">
            <div
              ref={visualRef}
              className="relative aspect-[4/3] md:aspect-[4/5] w-full overflow-hidden rounded-image border border-mm-ink/10 bg-mm-sand"
            >
              {dishes.map((dish, idx) => (
                <img
                  key={dish.number}
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx === activeIdx
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
