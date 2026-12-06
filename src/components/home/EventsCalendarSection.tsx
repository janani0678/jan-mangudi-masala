"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import siteData from "@/data/site.json";

export function EventsCalendarSection() {
  const events = siteData.home.eventsCalendar.items;
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % events.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, events.length]);

  const current = events[activeIdx];

  return (
    <section
      id="mmEventsCalendar"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-mm-dark text-mm-paper py-[var(--section-py)]"
    >
      <div className="mx-auto max-w-[1360px] px-[var(--gutter-x)]">
        {/* Top Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end mb-8 md:mb-12">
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
          <p className="lg:col-span-5 text-sm leading-relaxed text-white/70">
            {siteData.home.eventsCalendar.intro}
          </p>
        </div>

        {/* Unified 7-Event Tabs + Stacked Visual & Detail Panel (Mobile & Desktop) */}
        <div className="no-scrollbar flex flex-nowrap lg:flex-wrap gap-2.5 overflow-x-auto border-y border-white/15 py-4 md:py-5 mb-8 md:mb-12 -mx-5 px-5 lg:mx-0 lg:px-0">
          {events.map((ev, idx) => (
            <button
              key={ev.number}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => {
                setActiveIdx(idx);
                setPaused(true);
              }}
              className={`shrink-0 px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] transition-colors duration-200 ${
                idx === activeIdx
                  ? "bg-mm-accent text-white"
                  : "border border-white/20 text-white/70 hover:border-white/60 hover:text-white"
              }`}
            >
              <span className="mr-2 opacity-70 tabular-nums">{ev.number}</span>
              {ev.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Stacked Visuals */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden rounded-image border border-white/15">
              {events.map((ev, idx) => (
                <img
                  key={ev.number}
                  src={ev.image}
                  alt={ev.title}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx === activeIdx
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                />
              ))}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-mm-dark/90 via-mm-dark/40 to-transparent p-4 md:p-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-mm-brass tabular-nums">
                  {current.number} / {current.date} / {current.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Active Detail Panel */}
          <div className="lg:col-span-7 space-y-4 md:space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-mm-brass">
              {current.date}
            </p>
            <h3 className="font-display text-3xl sm:text-4xl xl:text-5xl uppercase leading-[1.06] text-white">
              {current.title}
            </h3>
            <p className="font-script text-2xl md:text-3xl text-mm-brass">
              {current.tagline}
            </p>
            <p className="text-sm md:text-base leading-relaxed text-white/75 max-w-xl">
              {current.copy}
            </p>
            <div className="flex flex-wrap gap-2">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-mm-brass hover:text-white transition-colors"
              >
                View Full Calendar <ArrowRight className="size-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
