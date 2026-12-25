"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function EventsCalendarSection() {
  const events = siteData.home.eventsCalendar.items;
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".mm-events-copy", {
        opacity: 0,
        y: 26,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".mm-events-pillar", {
        opacity: 0,
        scale: 0.96,
        transformOrigin: "center center",
        duration: 1.2,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".mm-event-frame", {
        opacity: 0,
        y: 34,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: galleryRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="mmEventsCalendar"
      className="relative overflow-hidden bg-mm-paper text-mm-ink"
    >
      <span className="mm-light-wash opacity-60" aria-hidden="true" />

      <div className="relative flex w-full items-center justify-between">
        <div className="pointer-events-none hidden w-[clamp(150px,14vw,230px)] shrink-0 select-none xl:block">
          <img
            src="/images/event-pillar-left.png"
            alt=""
            aria-hidden="true"
            width={220}
            height={547}
            loading="lazy"
            decoding="async"
            className="mm-events-pillar block w-full object-contain opacity-95 drop-shadow-[0_18px_30px_rgba(42,24,16,0.10)]"
          />
        </div>

        <div className="mx-auto w-full max-w-[1320px] flex-1 px-[var(--gutter-x)] py-[var(--section-py)]">
          <h2 className="sr-only">{siteData.home.eventsCalendar.title}</h2>
          <div className="mm-events-copy text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mm-soft">
              {siteData.home.eventsCalendar.eyebrow}
            </p>

            <blockquote className="mx-auto mt-6 max-w-4xl font-display text-[clamp(30px,4.4vw,58px)] font-normal leading-[1.14] tracking-[-0.01em] text-mm-ink">
              A recipe is the only{" "}
              <em className="not-italic text-mm-brass">treasure</em>
              <br className="hidden md:block" /> that grows richer the more it is{" "}
              <em className="not-italic text-mm-brass">shared</em>.
            </blockquote>

            <p className="mt-5 font-script text-[clamp(24px,2.6vw,38px)] leading-[0.9] text-mm-botanical">
              {siteData.home.eventsCalendar.script}
            </p>

            <div
              className="mx-auto mt-7 flex w-[min(64vw,360px)] items-center justify-center gap-4"
              aria-hidden="true"
            >
              <span className="h-px flex-1 bg-mm-ink/15" />
              <span className="size-1.5 rotate-45 bg-mm-brass/60" />
              <span className="h-px flex-1 bg-mm-ink/15" />
            </div>
          </div>

          <div
            ref={galleryRef}
            className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0 lg:grid lg:grid-cols-7 lg:gap-3 lg:overflow-visible lg:pb-5"
          >
            {events.map((ev, idx) => (
              <article
                key={ev.number}
                className={`mm-event-frame w-[44%] shrink-0 snap-start sm:w-[30%] md:w-[23%] lg:w-auto ${
                  idx % 2 === 1 ? "translate-y-4 lg:translate-y-5" : ""
                }`}
              >
                <Link
                  href="/events"
                  className="group block rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-brass/60 focus-visible:ring-offset-4 focus-visible:ring-offset-mm-paper"
                  aria-label={ev.title}
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] border border-mm-ink/10 bg-mm-sand shadow-[0_16px_34px_-26px_rgba(42,24,16,0.55)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:-translate-y-1.5 group-hover:border-mm-brass/40 group-hover:shadow-[0_22px_40px_-24px_rgba(42,24,16,0.5)]">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-mm-dark/80 from-8% via-mm-dark/10 to-transparent to-62%" />
                    <span className="absolute left-2.5 top-2.5 font-display text-[11px] tracking-[0.14em] text-white/75">
                      {ev.number}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-2.5 md:p-3">
                      <p className="text-[8.5px] font-medium uppercase tracking-[0.16em] text-mm-brass">
                        {ev.date}
                      </p>
                      <h3 className="mt-0.5 font-display text-[12px] uppercase leading-[1.14] text-white md:text-[13px]">
                        {ev.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center md:mt-12">
            <Link
              href="/events"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-mm-brass transition-colors hover:text-mm-ink"
            >
              View Full Calendar
              <ArrowRight
                className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>

        <div className="pointer-events-none hidden w-[clamp(150px,14vw,230px)] shrink-0 select-none xl:block">
          <img
            src="/images/event-pillar-right.png"
            alt=""
            aria-hidden="true"
            width={220}
            height={552}
            loading="lazy"
            decoding="async"
            className="mm-events-pillar block w-full object-contain opacity-95 drop-shadow-[0_18px_30px_rgba(42,24,16,0.10)]"
          />
        </div>
      </div>
    </section>
  );
}
