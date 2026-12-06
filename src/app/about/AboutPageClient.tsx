"use client";

import { useState } from "react";
import Link from "next/link";
import { SubpageHero } from "@/components/layout/SubpageHero";
import { Button } from "@/components/ui/button";
import siteData from "@/data/site.json";

export function AboutPageClient() {
  const [gathered, setGathered] = useState(false);
  const [selectedCard, setSelectedCard] = useState(0);
  const cards = siteData.about.teamCards;

  return (
    <>
      <SubpageHero
        eyebrow={siteData.about.heroEyebrow}
        title={siteData.about.heroTitle}
        intro={siteData.about.heroIntro}
        imageSrc={siteData.images.aboutHero.src}
        imageAlt={siteData.images.aboutHero.alt}
      />

      {/* S2 Welcome Intro */}
      <section className="bg-mm-paper text-mm-ink py-[var(--section-py)]">
        <div className="mx-auto max-w-[1280px] px-[var(--gutter-x)] grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-mm-soft">
              {siteData.about.welcome.eyebrow}
            </p>
            <h2 className="font-display text-3xl md:text-5xl uppercase leading-[1.08]">
              {siteData.about.welcome.title}
            </h2>
            <p className="font-script text-3xl md:text-4xl text-mm-botanical">
              {siteData.about.welcome.script}
            </p>
            <p className="text-sm md:text-base leading-relaxed text-mm-soft max-w-lg pt-2">
              {siteData.about.welcome.copy}
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src={siteData.images.journeyCollage[3].src}
              alt={siteData.images.journeyCollage[3].alt}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-image object-cover mt-8"
            />
            <img
              src={siteData.images.journeyCollage[2].src}
              alt={siteData.images.journeyCollage[2].alt}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-image object-cover"
            />
          </div>
        </div>
      </section>

      {/* S3 Interactive Gatherable Story Canvas (Pier88 #p88TeamCanvas) */}
      <section className="bg-mm-sand text-mm-ink py-[var(--section-py)]">
        <div className="mx-auto max-w-[1280px] px-[var(--gutter-x)]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-mm-soft mb-2">
                The People & Craft
              </p>
              <h2 className="font-display text-3xl md:text-5xl uppercase">
                Stories Behind the Table
              </h2>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setGathered((g) => !g)}>
              {gathered ? "Spread Images" : "Gather Images"}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {cards.map((card, i) => (
              <button
                key={card.title}
                type="button"
                onClick={() => setSelectedCard(i)}
                className={`group text-left rounded-card border p-2.5 bg-white transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  selectedCard === i ? "border-mm-accent" : "border-mm-ink/[12%]"
                }`}
                style={{
                  transform: gathered
                    ? "translateY(0) rotate(0deg)"
                    : `translateY(${i % 2 === 0 ? "0px" : "18px"}) rotate(${(i - 2) * 1.5}deg)`,
                }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-image object-cover mb-2.5"
                />
                <p className="text-[10px] uppercase tracking-[0.14em] text-mm-accent">
                  {card.label}
                </p>
                <p className="font-display text-lg uppercase text-mm-ink">
                  {card.title}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-10 rounded-card border border-mm-ink/[12%] bg-white/80 p-6 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.16em] text-mm-accent mb-1">
              {cards[selectedCard].label} — {cards[selectedCard].title}
            </p>
            <p className="text-sm leading-relaxed text-mm-soft">
              {cards[selectedCard].copy}
            </p>
          </div>
        </div>
      </section>

      {/* S4 Direction Lines + S5 Chef Frame */}
      <section className="bg-mm-paper text-mm-ink py-[var(--section-py)]">
        <div className="mx-auto max-w-[1280px] px-[var(--gutter-x)] grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <img
              src={siteData.images.chefPortrait.src}
              alt={siteData.images.chefPortrait.alt}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-image object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-mm-soft">
              {siteData.about.chef.eyebrow}
            </p>
            <h2 className="font-display text-3xl md:text-5xl uppercase">
              {siteData.about.chef.title}
            </h2>
            <p className="font-script text-3xl text-mm-botanical">
              {siteData.about.chef.script}
            </p>
            <p className="text-sm md:text-base leading-relaxed text-mm-soft max-w-xl">
              {siteData.about.chef.copy}
            </p>
            <ul className="border-t border-mm-ink/[12%] pt-5 space-y-2 text-sm italic text-mm-ink/75">
              {siteData.about.directionLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4 pt-3">
              <Button asChild variant="default">
                <Link href="/reservations">Reserve a Table</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/contact">Make an Enquiry</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
