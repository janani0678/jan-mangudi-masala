"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import siteData from "@/data/site.json";

export function DayNightSwitcherSection() {
  const items = siteData.home.eventsCalendar.items.slice(0, 4);
  const [idx, setIdx] = useState(0);

  const nextIdx = (idx + 1) % items.length;
  const current = items[idx];
  const next = items[nextIdx];

  return (
    <section className="bg-mm-sand text-mm-ink py-[var(--section-py)]">
      <div className="mx-auto max-w-[1360px] px-[var(--gutter-x)]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Primary Large Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-image border border-mm-ink/[12%]">
              <img
                key={current.image}
                src={current.image}
                alt={current.title}
                loading="lazy"
                className="h-full w-full object-cover transition-opacity duration-500"
              />
              <div className="absolute bottom-4 left-4 rounded-full bg-mm-dark/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                {current.date} / {current.tags.join(" / ")}
              </div>
            </div>
          </div>

          {/* Right Editorial Detail + Preview Next Control */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mm-soft mb-3">
                {siteData.home.eventsCalendar.eyebrow}
              </p>
              <h2 className="font-display text-[clamp(32px,3.4vw,50px)] font-normal uppercase leading-[1.08] text-mm-ink">
                {current.title}
              </h2>
              <p className="mt-2 font-script text-3xl md:text-4xl text-mm-botanical">
                {current.tagline}
              </p>
              <p className="mt-5 text-sm md:text-base leading-relaxed text-mm-soft max-w-md">
                {current.copy}
              </p>
            </div>

            {/* Interactive Next / Night Preview Card */}
            <button
              type="button"
              onClick={() => setIdx(nextIdx)}
              className="group flex items-center gap-5 rounded-card border border-mm-ink/15 bg-white/75 p-4 text-left transition-[border-color,transform] duration-300 hover:border-mm-accent active:scale-[0.99] max-w-md"
            >
              <img
                src={next.image}
                alt={next.title}
                loading="lazy"
                className="size-20 shrink-0 rounded-image object-cover"
              />
              <div className="flex-1 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-mm-accent">
                  Next / Night
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
                <p className="mt-1 font-display text-xl uppercase text-mm-ink truncate">
                  {next.title}
                </p>
                <p className="text-xs text-mm-soft">{next.date}</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
