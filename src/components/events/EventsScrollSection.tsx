"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export interface EventItem {
  number: string;
  date: string;
  title: string;
  tagline: string;
  tags: string[];
  copy: string;
  image: string;
}

interface EventsScrollSectionProps {
  events: EventItem[];
}

export function EventsScrollSection({ events }: EventsScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteInnerRef = useRef<HTMLDivElement>(null);
  const frostRef = useRef<HTMLDivElement>(null);
  const eventsListRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const quoteLines = gsap.utils.toArray<HTMLElement>(".mm-quote-line");
        const quoteDivider = sectionRef.current?.querySelector<HTMLElement>(".mm-quote-divider");

        if (sectionRef.current && quoteLines.length > 0) {
          gsap.set(quoteLines, {
            opacity: 0,
            yPercent: 115,
            rotate: 1.5,
          });
          if (quoteDivider) gsap.set(quoteDivider, { opacity: 0, scaleX: 0 });

          // Smooth masked line-by-line reveal when scrolling into the quote stage (reversible)
          const revealTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 55%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          });

          revealTl.to(
            quoteLines,
            {
              opacity: 1,
              yPercent: 0,
              rotate: 0,
              duration: 0.95,
              stagger: 0.16,
              ease: "power4.out",
            },
            0
          );

          if (quoteDivider) {
            revealTl.to(
              quoteDivider,
              {
                opacity: 1,
                scaleX: 1,
                duration: 0.75,
                ease: "power3.out",
              },
              0.42
            );
          }
        }

        if (eventsListRef.current && quoteInnerRef.current && frostRef.current) {
          gsap.set(frostRef.current, { opacity: 0 });
          gsap.set(quoteInnerRef.current, {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
          });

          // Full-screen glassmorphism + water droplets + fog blur on quote when events appear
          gsap
            .timeline({
              scrollTrigger: {
                trigger: eventsListRef.current,
                start: "top 90%",
                end: "top 35%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .to(
              quoteInnerRef.current,
              {
                opacity: 0.16,
                scale: 0.96,
                filter: "blur(12px)",
                ease: "none",
              },
              0
            )
            .to(
              frostRef.current,
              {
                opacity: 1,
                ease: "none",
              },
              0
            );
        }

        // Scroll-stack compression as each subsequent event card stacks on top
        const cards = gsap.utils.toArray<HTMLElement>(".mm-stack-card");
        cards.forEach((card, idx) => {
          const nextCard = cards[idx + 1];
          if (!nextCard) return;

          gsap.to(card, {
            scale: 0.94,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 82%",
              end: "top 24%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Evenings at Mangudi Calendar"
      className="relative bg-[radial-gradient(ellipse_at_center,#2A1810_0%,#140B08_80%)] text-mm-paper"
    >
      {/* FULL-SCREEN Sticky Quote + Frosted Glass Overlay (z-[5], behind pillars z-20 & events z-10) */}
      <div className="pointer-events-none absolute inset-0 z-[5]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-4 text-center">
          <div
            ref={quoteInnerRef}
            className="relative z-0 px-[78px] sm:px-[110px] md:px-[clamp(140px,14vw,220px)] will-change-[transform,opacity,filter]"
          >
            <div className="overflow-hidden">
              <p className="mm-quote-line mb-3 text-[10px] font-medium uppercase tracking-[0.28em] text-mm-brass/90 sm:text-[11px] will-change-[transform,opacity]">
                Heritage &amp; Hearth
              </p>
            </div>
            <blockquote className="mx-auto max-w-3xl font-display text-[clamp(26px,4.2vw,58px)] font-normal leading-[1.15] tracking-[-0.01em] text-mm-paper">
              <span className="block overflow-hidden">
                <span className="mm-quote-line block will-change-[transform,opacity]">
                  The old{" "}
                  <em className="italic font-medium text-mm-brass drop-shadow-[0_0_24px_rgba(181,137,61,0.38)]">
                    hearth
                  </em>{" "}
                  never went cold.
                </span>
              </span>
              <span className="mt-1 block overflow-hidden">
                <span className="mm-quote-line block text-[clamp(21px,3vw,42px)] italic text-mm-paper/85 will-change-[transform,opacity]">
                  It simply learned to
                </span>
              </span>
              <span className="mt-1 block overflow-hidden pb-2">
                <span className="mm-quote-line block font-script text-[clamp(38px,5.8vw,82px)] leading-[1.04] text-mm-brass drop-shadow-[0_4px_26px_rgba(181,137,61,0.42)] will-change-[transform,opacity]">
                  glow on your table.
                </span>
              </span>
            </blockquote>

            <div
              className="mm-quote-divider mx-auto mt-5 flex w-[min(50vw,280px)] items-center justify-center gap-4 md:mt-7 will-change-[transform,opacity]"
              aria-hidden="true"
            >
              <span className="h-px flex-1 bg-mm-brass/40" />
              <span className="size-1.5 rotate-45 bg-mm-brass/90" />
              <span className="h-px flex-1 bg-mm-brass/40" />
            </div>
          </div>

          {/* Full-Screen Frosted Glass Overlay */}
          <div
            ref={frostRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden opacity-0 backdrop-blur-[22px] backdrop-saturate-[160%] bg-[radial-gradient(ellipse_at_center,rgba(250,246,240,0.08)_0%,rgba(42,24,16,0.52)_58%,rgba(20,11,8,0.78)_100%)] shadow-[inset_0_0_120px_rgba(181,137,61,0.08)] will-change-[opacity]"
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,transparent_45%,rgba(181,137,61,0.06)_100%)]" />
          </div>
        </div>
      </div>

      <div className="relative flex w-full items-start justify-between">
        {/* Left Highlighted Temple Pillar — warm sandstone-brass tone blended into #2A1810 */}
        <div className="pointer-events-none sticky top-0 z-20 h-screen w-[74px] shrink-0 select-none sm:w-[96px] md:w-[clamp(136px,13.5vw,216px)]">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-[135%] bg-gradient-to-r from-[#2A1810]/70 via-[#2A1810]/30 to-transparent"
          />
          <img
            src="/images/pillar-mobile-left.png"
            alt=""
            aria-hidden="true"
            width={124}
            height={1015}
            decoding="async"
            className="relative h-full w-full object-fill brightness-[0.84] contrast-[1.06] sepia-[0.38] saturate-[1.15] drop-shadow-[0_0_24px_rgba(181,137,61,0.28)] md:hidden"
          />
          <img
            src="/images/pillar-dark-left.png"
            alt=""
            aria-hidden="true"
            width={303}
            height={990}
            decoding="async"
            className="relative hidden h-full w-full object-fill brightness-[0.80] contrast-[1.08] sepia-[0.42] saturate-[1.2] drop-shadow-[0_0_28px_rgba(181,137,61,0.28)] md:block"
          />
        </div>

        {/* Center Editorial Scroll-Stack of 7 Events (z-10, above full-screen frosted glass z-[5]) */}
        <div className="relative z-10 mx-auto w-full max-w-[1040px] flex-1 px-2 pb-16 sm:px-5 md:px-8 md:pb-24">
          {/* Initial viewport spacer so user sees the full quote reveal before events scroll in */}
          <div aria-hidden="true" className="h-[105vh]" />

          <div
            ref={eventsListRef}
            className="space-y-16 sm:space-y-24 md:space-y-28"
          >
            {events.map((ev, index) => {
              const isReversed = index % 2 === 1;
              return (
                <div
                  key={ev.number}
                  style={{
                    top: `calc(var(--header-h) + ${12 + index * 8}px)`,
                    zIndex: 10 + index,
                  }}
                  className="sticky motion-reduce:static"
                >
                  <article className="mm-stack-card grid grid-cols-1 items-center gap-4 rounded-card border border-mm-brass/35 bg-[#FAF6F0] p-3.5 text-mm-ink shadow-[0_26px_60px_-18px_rgba(0,0,0,0.85)] will-change-[transform,opacity] sm:p-6 md:grid-cols-12 md:gap-10 md:p-9">
                    {/* Image Box */}
                    <div
                      className={`relative overflow-hidden rounded-image border border-mm-ink/10 md:col-span-5 ${
                        isReversed ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      <img
                        src={ev.image}
                        alt={ev.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105 md:aspect-[4/4.6]"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full border border-mm-brass/35 bg-mm-dark/85 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-mm-brass md:top-3 md:left-3 md:px-3 md:py-1 md:text-[10px] md:tracking-[0.16em]">
                        {ev.number} • {ev.date}
                      </span>
                    </div>

                    {/* Description Box */}
                    <div
                      className={`flex flex-col justify-center md:col-span-7 ${
                        isReversed ? "md:order-1" : "md:order-2"
                      }`}
                    >
                      <div className="mb-2 hidden flex-wrap items-center gap-2 sm:flex md:mb-4">
                        {ev.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-mm-ink/15 px-3 py-0.5 text-[10px] uppercase tracking-[0.14em] text-mm-soft"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h2 className="font-display text-lg uppercase leading-tight tracking-[0.01em] text-mm-ink sm:text-2xl lg:text-4xl">
                        {ev.title}
                      </h2>

                      <p className="mt-1 font-script text-xl text-mm-botanical sm:text-2xl md:mt-1.5 md:text-3xl">
                        {ev.tagline}
                      </p>

                      <div
                        className="my-2.5 h-px w-12 bg-mm-brass/50 md:my-5 md:w-16"
                        aria-hidden="true"
                      />

                      <p className="line-clamp-2 text-xs leading-relaxed text-mm-soft sm:text-sm md:line-clamp-none md:text-base">
                        {ev.copy}
                      </p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Highlighted Temple Pillar — warm sandstone-brass tone blended into #2A1810 */}
        <div className="pointer-events-none sticky top-0 z-20 h-screen w-[74px] shrink-0 select-none sm:w-[96px] md:w-[clamp(136px,13.5vw,216px)]">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-[135%] bg-gradient-to-l from-[#2A1810]/70 via-[#2A1810]/30 to-transparent"
          />
          <img
            src="/images/pillar-mobile-right.png"
            alt=""
            aria-hidden="true"
            width={123}
            height={1015}
            decoding="async"
            className="relative h-full w-full object-fill brightness-[0.84] contrast-[1.06] sepia-[0.38] saturate-[1.15] drop-shadow-[0_0_24px_rgba(181,137,61,0.28)] md:hidden"
          />
          <img
            src="/images/pillar-dark-right.png"
            alt=""
            aria-hidden="true"
            width={303}
            height={990}
            decoding="async"
            className="relative hidden h-full w-full object-fill brightness-[0.80] contrast-[1.08] sepia-[0.42] saturate-[1.2] drop-shadow-[0_0_28px_rgba(181,137,61,0.28)] md:block"
          />
        </div>
      </div>
    </section>
  );
}
