"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SubpageHero } from "@/components/layout/SubpageHero";
import siteData from "@/data/site.json";

export function GalleryPageClient() {
  const [filter, setFilter] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? siteData.gallery.items
      : siteData.gallery.items.filter((item) => item.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === "ArrowLeft") setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, filtered.length]);

  return (
    <>
      <SubpageHero
        eyebrow={siteData.gallery.heroEyebrow}
        title={siteData.gallery.heroTitle}
        intro={siteData.gallery.heroIntro}
        imageSrc={siteData.images.splitDay.src}
        imageAlt={siteData.images.splitDay.alt}
      />

      <section className="bg-mm-paper text-mm-ink py-[var(--section-py)]">
        <div className="mx-auto max-w-[1360px] px-[var(--gutter-x)]">
          {/* 4 Filter Tabs (All / Cuisine / Atmosphere / Ritual) */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            {siteData.gallery.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`min-h-[42px] px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] transition-colors ${
                  filter === cat
                    ? "bg-mm-ink text-white"
                    : "border border-mm-ink/20 text-mm-ink/75 hover:border-mm-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Editorial Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative overflow-hidden rounded-image border border-mm-ink/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-accent"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-mm-dark/80 via-mm-dark/25 to-transparent p-4 text-white">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-mm-brass">
                    {item.category}
                  </p>
                  <p className="font-display text-xl uppercase">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Keyboard-Accessible Lightbox */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIdx].title}
          className="fixed inset-0 z-[120] bg-mm-dark/95 text-white flex items-center justify-center p-4 md:p-10"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 inline-flex size-11 items-center justify-center rounded-full border border-white/25 hover:border-white"
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)}
            aria-label="Previous image"
            className="absolute left-4 md:left-8 inline-flex size-11 items-center justify-center rounded-full border border-white/25 hover:border-white"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="max-w-xl w-full text-center">
            <img
              src={filtered[lightboxIdx].image}
              alt={filtered[lightboxIdx].title}
              className="max-h-[75vh] w-full object-contain rounded-image mx-auto"
            />
            <p className="mt-4 font-display text-2xl uppercase">
              {filtered[lightboxIdx].title}
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-mm-brass">
              {filtered[lightboxIdx].category}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
            aria-label="Next image"
            className="absolute right-4 md:right-8 inline-flex size-11 items-center justify-center rounded-full border border-white/25 hover:border-white"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </>
  );
}
