"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function EventsCalendarSection() {
  const events = siteData.home.eventsCalendar.items;
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ticketRefs = useRef<(HTMLElement | null)[]>([]);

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

      const tickets = ticketRefs.current.filter(Boolean);
      gsap.from(tickets, {
        opacity: 0,
        y: 28,
        duration: 0.85,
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

  const scrollByCard = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: dir * trackRef.current.clientWidth * 0.82,
      behavior: "smooth",
    });
  };

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const updateEdges = () => {
      setAtStart(track.scrollLeft <= 4);
      setAtEnd(track.scrollLeft >= track.scrollWidth - track.clientWidth - 4);
    };
    updateEdges();
    track.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      track.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mmEventsCalendar"
      className="relative overflow-hidden bg-mm-dark text-mm-paper py-[var(--section-py)]"
    >
      <div className="mx-auto max-w-[1360px] px-[var(--gutter-x)]">
        {/* Header */}
        <div
          ref={headerRef}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end mb-8 md:mb-12"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mm-brass mb-3">
              {siteData.home.eventsCalendar.eyebrow}
            </p>
            <div className="flex flex-wrap items-baseline gap-x-4">
              <h2 className="font-display text-[clamp(32px,3.6vw,52px)] font-normal uppercase leading-[1.06] text-white">
                {siteData.home.eventsCalendar.title}
              </h2>
              <span className="font-script text-[clamp(30px,3vw,42px)] leading-[0.6] text-mm-brass">
                {siteData.home.eventsCalendar.script}
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              {siteData.home.eventsCalendar.intro}
            </p>
          </div>
        </div>

        {/* Ticket-stub strip: each evening rendered as a tear-off invitation */}
        <div className="relative">
          {!atStart && (
            <button
              type="button"
              aria-label="Scroll to previous evening"
              onClick={() => scrollByCard(-1)}
              className="group absolute left-0 top-1/2 -translate-x-[130%] -translate-y-1/2 z-10 hidden md:inline-flex size-11 items-center justify-center text-white motion-reduce:transition-none"
            >
              <ChevronLeft
                className="size-9 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-x-1 group-active:scale-90"
                strokeWidth={1.5}
              />
            </button>
          )}
          {!atEnd && (
            <button
              type="button"
              aria-label="Scroll to next evening"
              onClick={() => scrollByCard(1)}
              className="group absolute right-0 top-1/2 translate-x-[130%] -translate-y-1/2 z-10 hidden md:inline-flex size-11 items-center justify-center text-white motion-reduce:transition-none"
            >
              <ChevronRight
                className="size-9 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1 group-active:scale-90"
                strokeWidth={1.5}
              />
            </button>
          )}
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-5 md:gap-7 overflow-x-auto snap-x snap-mandatory scroll-px-5 lg:scroll-px-0 pb-3 -mx-5 px-5 lg:mx-0 lg:px-0"
          >
          {events.map((ev, idx) => (
            <article
              key={ev.number}
              ref={(el) => {
                ticketRefs.current[idx] = el;
              }}
              className="group relative shrink-0 snap-start w-[260px] sm:w-[300px] md:w-[340px]"
            >
              <div className="flex overflow-hidden rounded-card border border-white/15 bg-white/[0.03] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:border-white/35 group-hover:-translate-y-1.5">
                {/* Main stub: photo + details */}
                <div className="relative w-[76%] aspect-[3/4]">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mm-dark from-10% to-transparent to-80%" />
                  <span className="absolute top-3 left-3 text-xs font-medium tabular-nums tracking-[0.1em] text-white/60">
                    {ev.number}
                  </span>
                  <div className="absolute bottom-0 inset-x-0 p-4 space-y-1">
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-mm-brass">
                      {ev.date}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl uppercase leading-[1.1] text-white">
                      {ev.title}
                    </h3>
                    <p className="font-script text-base text-mm-brass">{ev.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {ev.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/25 px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Perforated tear line + stub label */}
                <div className="relative w-[24%] flex items-center justify-center border-l border-dashed border-white/25 bg-mm-accent">
                  <span className="rotate-180 [writing-mode:vertical-rl] text-[11px] font-medium uppercase tracking-[0.22em] text-white whitespace-nowrap">
                    Evening {ev.number}
                  </span>
                </div>
              </div>

              {/* Punched-out notches at the perforation */}
              <span
                aria-hidden="true"
                className="absolute left-[76%] top-0 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mm-dark"
              />
              <span
                aria-hidden="true"
                className="absolute left-[76%] bottom-0 h-[18px] w-[18px] -translate-x-1/2 translate-y-1/2 rounded-full bg-mm-dark"
              />
            </article>
          ))}
          </div>
        </div>

        <div className="mt-8 md:mt-10 flex justify-center lg:justify-start">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-mm-brass hover:text-white transition-colors"
          >
            View Full Calendar <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
