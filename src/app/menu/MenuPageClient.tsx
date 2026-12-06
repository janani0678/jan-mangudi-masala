"use client";

import { useState } from "react";
import Link from "next/link";
import { SubpageHero } from "@/components/layout/SubpageHero";
import { Button } from "@/components/ui/button";
import siteData from "@/data/site.json";

export function MenuPageClient() {
  const categories = siteData.menu.categories;
  const [activeCat, setActiveCat] = useState(categories[0].id);
  const current = categories.find((c) => c.id === activeCat) || categories[0];

  return (
    <>
      <SubpageHero
        eyebrow={siteData.menu.heroEyebrow}
        title={siteData.menu.heroTitle}
        intro={siteData.menu.heroIntro}
        imageSrc={siteData.images.menuHero.src}
        imageAlt={siteData.images.menuHero.alt}
      />

      <section className="bg-mm-paper text-mm-ink py-[var(--section-py)]">
        <div className="mx-auto max-w-[1140px] px-[var(--gutter-x)]">
          {/* Sticky Category Navigation */}
          <div className="sticky top-[68px] z-30 -mx-[var(--gutter-x)] px-[var(--gutter-x)] py-4 bg-mm-paper/95 backdrop-blur-md border-b border-mm-ink/[12%] mb-12">
            <div className="flex flex-wrap gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={`min-h-[42px] px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] transition-colors duration-200 ${
                    cat.id === activeCat
                      ? "bg-mm-ink text-white"
                      : "border border-mm-ink/20 text-mm-ink/75 hover:border-mm-ink"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Category Section */}
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl md:text-5xl uppercase text-mm-ink">
              {current.name}
            </h2>
            <p className="text-xs uppercase tracking-[0.16em] text-mm-soft">
              {current.subtitle}
            </p>
          </div>

          {/* 2-Column Editorial Item Rows */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2 border-t border-mm-ink/[12%] pt-8">
            {current.items.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between border-b border-mm-ink/10 pb-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl uppercase text-mm-ink">
                    {item.name}
                  </h3>
                  <span className="text-sm font-medium tabular-nums text-mm-accent shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mm-soft">
                  {item.description}
                </p>
                <span className="mt-3 inline-block w-fit rounded-full border border-mm-ink/15 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-mm-botanical">
                  {item.tag}
                </span>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button asChild variant="wave-dark">
              <Link href="/reservations">Reserve Your Table</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
