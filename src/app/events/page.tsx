import type { Metadata } from "next";
import Link from "next/link";
import { SubpageHero } from "@/components/layout/SubpageHero";
import { Button } from "@/components/ui/button";
import siteData from "@/data/site.json";

export const metadata: Metadata = {
  title: "Events",
  description: siteData.home.eventsCalendar.intro,
};

export default function EventsPage() {
  const events = siteData.home.eventsCalendar.items;

  return (
    <>
      <SubpageHero
        eyebrow={siteData.home.eventsCalendar.eyebrow}
        title={siteData.home.eventsCalendar.title}
        intro={siteData.home.eventsCalendar.intro}
        imageSrc={siteData.images.splitNight.src}
        imageAlt={siteData.images.splitNight.alt}
      />

      <section className="bg-mm-paper text-mm-ink py-[var(--section-py)]">
        <div className="mx-auto max-w-[1280px] px-[var(--gutter-x)] space-y-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((ev) => (
              <article
                key={ev.number}
                className="flex flex-col overflow-hidden rounded-card border border-mm-ink/[12%] bg-white"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-mm-dark/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-mm-brass">
                    {ev.number} • {ev.date}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {ev.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-mm-ink/15 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-mm-soft"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="font-display text-2xl uppercase text-mm-ink">
                      {ev.title}
                    </h2>
                    <p className="font-script text-2xl text-mm-botanical mt-1">
                      {ev.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-mm-soft">
                      {ev.copy}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-mm-ink/10">
                    <Button asChild variant="secondary" size="sm" className="w-full">
                      <Link href="/reservations">Reserve for This Evening</Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
