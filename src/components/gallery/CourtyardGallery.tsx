"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

export type GalleryCategory = "ALL" | "CUISINE" | "ATMOSPHERE" | "RITUAL";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "ALL">;
  num?: string;
  image: string;
  note?: string;
}

interface CourtyardGalleryProps {
  heroEyebrow?: string;
  heroTitle?: string;
  heroIntro?: string;
  heroImage: string;
  kolamBgImage?: string;
  categories?: GalleryCategory[];
  items: GalleryItem[];
}

const DEFAULT_CATEGORIES: GalleryCategory[] = ["ALL", "CUISINE", "ATMOSPHERE", "RITUAL"];

export function CourtyardGallery({
  heroEyebrow = "GALLERY",
  heroTitle = "COURTYARD MOMENTS",
  heroIntro = "A visual journal of the plates, spice mortars, brass vessels, and sunlit afternoons that shape life at Mangudi Masala.",
  heroImage,
  kolamBgImage = "/images/gallery/kambi-kolam.png",
  categories = DEFAULT_CATEGORIES,
  items,
}: CourtyardGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const readoutTriggersRef = useRef<ScrollTrigger[]>([]);

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("ALL");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [liveReadout, setLiveReadout] = useState({
    category: items[0]?.category ?? "CUISINE",
    count: `01 / ${String(items.length).padStart(2, "0")}`,
    title: items[0]?.title ?? "",
  });

  // Scroll-driven entrance, arch trace, parallax & progress bar
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (progressRef.current) {
          gsap.to(progressRef.current, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#galleryArchive",
              start: "top 65%",
              end: "bottom 85%",
              scrub: true,
            },
          });
        }

        const cards = gsap.utils.toArray<HTMLElement>(".mm-gallery-card", gridRef.current);

        cards.forEach((card, i) => {
          const isRight = i % 2 === 1;
          const img = card.querySelector<HTMLElement>(".mm-gallery-img");
          const outerPath = card.querySelector<SVGPathElement>(".mm-arch-draw-outer");

          // 1. Fluent jump-in entrance (never fights inner image parallax)
          gsap.fromTo(
            card,
            {
              x: isRight ? 56 : -56,
              y: 44,
              rotation: isRight ? 4 : -4,
              scale: 0.92,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 0.65,
              ease: "back.out(1.25)",
              clearProps: "transform",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                once: true,
                fastScrollEnd: true,
              },
            }
          );

          // 2. Smooth Taj Mahal outer border trace on scroll
          if (outerPath?.getTotalLength) {
            const len = outerPath.getTotalLength();
            gsap.set(outerPath, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(outerPath, {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 52%",
                scrub: 0.5,
              },
            });
          }

          // 3. Smooth inner image parallax (compositor-only)
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".mm-gallery-card", { opacity: 1, clearProps: "transform" });
      });
    },
    { scope: rootRef }
  );

  // Sync Flip transition & visible-card ScrollTrigger readout on category changes
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    readoutTriggersRef.current.forEach((st) => st.kill());
    readoutTriggersRef.current = [];

    const visibleCards = Array.from(grid.querySelectorAll<HTMLElement>(".mm-gallery-card")).filter(
      (card) => card.style.display !== "none"
    );

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pendingFlip = flipStateRef.current;
    flipStateRef.current = null;

    if (pendingFlip && !prefersReduced) {
      visibleCards.forEach((card) => {
        gsap.killTweensOf(card);
        gsap.set(card, { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1 });
        const outerPath = card.querySelector<SVGPathElement>(".mm-arch-draw-outer");
        if (outerPath) {
          gsap.killTweensOf(outerPath);
          gsap.set(outerPath, { strokeDashoffset: 0 });
        }
      });

      Flip.from(pendingFlip, {
        targets: ".mm-gallery-card, .mm-filter-pill-bg",
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.03,
        absolute: true,
        prune: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    } else if (pendingFlip) {
      ScrollTrigger.refresh();
    }

    const total = visibleCards.length;
    if (total > 0) {
      const firstIdx = Number(visibleCards[0].dataset.idx);
      const firstItem = items[firstIdx];
      if (firstItem) {
        setLiveReadout({
          category: firstItem.category,
          count: `01 / ${String(total).padStart(2, "0")}`,
          title: firstItem.title,
        });
      }
    }

    visibleCards.forEach((card, posIdx) => {
      const idx = Number(card.dataset.idx);
      const item = items[idx];
      if (!item) return;

      const update = () =>
        setLiveReadout({
          category: item.category,
          count: `${String(posIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
          title: item.title,
        });

      const st = ScrollTrigger.create({
        trigger: card,
        start: "top 58%",
        end: "bottom 42%",
        onEnter: update,
        onEnterBack: update,
      });

      readoutTriggersRef.current.push(st);
    });

    return () => {
      readoutTriggersRef.current.forEach((st) => st.kill());
      readoutTriggersRef.current = [];
    };
  }, [activeCategory, items]);

  // Modal keyboard, focus, and body-scroll management
  useEffect(() => {
    if (!selectedItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [selectedItem]);

  const handleFilterClick = (nextCat: GalleryCategory) => {
    if (nextCat === activeCategory) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      flipStateRef.current = Flip.getState(".mm-gallery-card, .mm-filter-pill-bg");
    }
    setActiveCategory(nextCat);
  };

  const openModal = (item: GalleryItem, triggerEl?: HTMLElement | null) => {
    lastFocusedRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setSelectedItem(item);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    requestAnimationFrame(() => {
      if (modalCardRef.current) {
        gsap.fromTo(
          modalCardRef.current,
          { opacity: 0, scale: 0.92, y: 22 },
          { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: "back.out(1.2)" }
        );
      }
    });
  };

  let visiblePos = -1;

  return (
    <div ref={rootRef} className="min-h-screen bg-mm-paper text-mm-ink">
      {/* Shared Taj Mahal Ogee Arch ClipPath */}
      <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
        <defs>
          <clipPath id="tajArchClip" clipPathUnits="objectBoundingBox">
            <path d="M 0.05 0.96 L 0.05 0.456 C 0.05 0.296, 0.20 0.208, 0.35 0.16 C 0.435 0.132, 0.48 0.108, 0.50 0.088 C 0.52 0.108, 0.565 0.132, 0.65 0.16 C 0.80 0.208, 0.95 0.296, 0.95 0.456 L 0.95 0.96 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Stable Sticky Hero (Gallery rises up over it) */}
      <section
        id="heroSection"
        className="sticky top-0 z-10 flex min-h-[64svh] items-end overflow-hidden bg-mm-dark pb-14 pt-28 text-white sm:min-h-[70svh] sm:pb-16"
      >
        <img
          src={heroImage}
          alt="Mangudi Masala sunlit Chettinad courtyard"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mm-dark/90 via-mm-dark/45 to-mm-dark/60" />
        <span className="mm-light-wash" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-[var(--container-max)] px-[var(--gutter-x)]">
          <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-mm-brass">
            {heroEyebrow}
          </span>
          <h1 className="font-display mt-3 text-[clamp(38px,5.2vw,72px)] font-normal uppercase leading-[0.96] text-white">
            {heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
            {heroIntro}
          </p>
        </div>
      </section>

      {/* Editorial Archive Gallery (overflow-x: clip preserves position: sticky) */}
      <section
        id="galleryArchive"
        className="relative z-20 bg-mm-paper py-16 shadow-[0_-24px_60px_-20px_rgba(20,11,8,0.45)] sm:py-24"
        style={{ overflowX: "clip" }}
      >
        <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-[var(--gutter-x)]">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
            {/* Left Sticky Editorial Index & Category Rail */}
            <aside className="md:col-span-4">
              <div className="md:sticky md:top-[calc(var(--header-h)+1.5rem)]">
                <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-mm-brass">
                  THE COURTYARD ARCHIVE
                </span>
                <h2 className="font-display mt-2 text-3xl uppercase leading-tight text-mm-ink sm:text-4xl">
                  PLATES, PILLARS &amp; RITUALS
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-mm-ink/75 sm:text-sm">
                  Scroll to trace each Taj-arched frame into view, or select any plate to inspect it on a carved teak board.
                </p>

                <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleFilterClick(cat)}
                        className={`relative min-h-[38px] rounded-button border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-accent ${
                          isActive
                            ? "border-mm-dark text-mm-paper"
                            : "border-[var(--mm-line)] text-mm-ink/75 hover:border-mm-ink/40"
                        }`}
                      >
                        {isActive && (
                          <span
                            className="mm-filter-pill-bg absolute inset-0 z-0 rounded-button bg-mm-dark"
                            data-flip-id="active-pill"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Scroll-Synced Active Plate Readout */}
                <div className="mt-10 border-t border-[var(--mm-line)] pt-6">
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.2em] text-mm-ink/60">
                    <span>{liveReadout.category}</span>
                    <span className="tabular-nums text-mm-brass">{liveReadout.count}</span>
                  </div>
                  <p className="font-display mt-2 text-2xl uppercase leading-snug text-mm-ink">
                    {liveReadout.title}
                  </p>
                  <div className="mt-4 h-[2px] w-full overflow-hidden bg-[var(--mm-line)]">
                    <div
                      ref={progressRef}
                      className="h-full w-full origin-left scale-x-0 bg-mm-brass"
                    />
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Staggered Showcase + Stable Sticky Kolam Backdrop */}
            <div className="mm-perspective-wrap relative md:col-span-8">
              <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                <div className="sticky top-24 flex justify-end overflow-hidden">
                  <img
                    src={kolamBgImage}
                    alt=""
                    className="w-[340px] translate-x-8 select-none opacity-[0.16] sm:w-[480px] lg:w-[540px]"
                  />
                </div>
              </div>

              <div
                ref={gridRef}
                className="relative z-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2"
              >
                {items.map((item, idx) => {
                  const show = activeCategory === "ALL" || item.category === activeCategory;
                  if (show) visiblePos += 1;
                  const isRightCol = show ? visiblePos % 2 === 1 : idx % 2 === 1;
                  const displayNum = item.num ?? String(idx + 1).padStart(2, "0");

                  return (
                    <article
                      key={item.id}
                      role="button"
                      tabIndex={show ? 0 : -1}
                      data-flip-id={item.id}
                      data-cat={item.category}
                      data-idx={idx}
                      style={{ display: show ? undefined : "none" }}
                      onClick={(e) => openModal(item, e.currentTarget)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openModal(item, e.currentTarget);
                        }
                      }}
                      className={`mm-gallery-card group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-accent focus-visible:ring-offset-4 focus-visible:ring-offset-mm-paper ${
                        isRightCol ? "sm:mt-16" : ""
                      }`}
                    >
                      <div className="mm-taj-arch-wrap">
                        <div className="mm-gallery-media">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="mm-gallery-img"
                            loading="lazy"
                          />
                          <div className="mm-card-sheen" aria-hidden="true" />
                        </div>
                        <svg
                          className="mm-taj-border-svg"
                          viewBox="0 0 100 125"
                          fill="none"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <path
                            className="mm-arch-draw-outer"
                            d="M 2 123 L 2 56 C 2 34, 17 22, 34 15.5 C 43 12, 48 9, 50 6.5 C 52 9, 57 12, 66 15.5 C 83 22, 98 34, 98 56 L 98 123 Z"
                            stroke="#2A1810"
                            strokeOpacity="0.92"
                            strokeWidth="4"
                            strokeLinejoin="round"
                            vectorEffect="non-scaling-stroke"
                          />
                          <path
                            d="M 5 120 L 5 57 C 5 37, 20 26, 35 20 C 43.5 16.5, 48 13.5, 50 11 C 52 13.5, 56.5 16.5, 65 20 C 80 26, 95 37, 95 57 L 95 120 Z"
                            stroke="#2A1810"
                            strokeWidth="1.8"
                            strokeLinejoin="round"
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>
                      </div>

                      <div className="pt-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-mm-ink/60">
                            {item.category}
                          </span>
                          <span className="tabular-nums text-[10px] font-medium tracking-[0.16em] text-mm-brass">
                            {displayNum}
                          </span>
                        </div>
                        <h3 className="font-display mt-1 text-xl uppercase leading-snug text-mm-ink">
                          {item.title}
                        </h3>
                        <span className="mm-brass-rule" aria-hidden="true" />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carved Burma Teak Wooden Board Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-mm-dark/85 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
        >
          <div ref={modalCardRef} className="mm-wooden-board relative w-full max-w-3xl rounded-sm p-4 sm:p-6">
            <div className="relative grid grid-cols-1 items-center gap-6 border border-mm-brass/35 p-5 sm:grid-cols-2 sm:gap-8 sm:p-7">
              <span className="mm-brass-stud left-2.5 top-2.5" aria-hidden="true" />
              <span className="mm-brass-stud right-2.5 top-2.5" aria-hidden="true" />
              <span className="mm-brass-stud bottom-2.5 left-2.5" aria-hidden="true" />
              <span className="mm-brass-stud bottom-2.5 right-2.5" aria-hidden="true" />

              <div className="mx-auto w-full max-w-[290px]">
                <div className="mm-taj-arch-wrap">
                  <div className="mm-gallery-media">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <svg
                    className="mm-taj-border-svg"
                    viewBox="0 0 100 125"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 2 123 L 2 56 C 2 34, 17 22, 34 15.5 C 43 12, 48 9, 50 6.5 C 52 9, 57 12, 66 15.5 C 83 22, 98 34, 98 56 L 98 123 Z"
                      stroke="#B5893D"
                      strokeWidth="3.6"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M 5 120 L 5 57 C 5 37, 20 26, 35 20 C 43.5 16.5, 48 13.5, 50 11 C 52 13.5, 56.5 16.5, 65 20 C 80 26, 95 37, 95 57 L 95 120 Z"
                      stroke="#FAF6F0"
                      strokeOpacity="0.7"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex h-full flex-col justify-between py-2">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E5C17B]">
                    {selectedItem.category}
                  </span>
                  <h2 className="font-display mt-2 text-2xl uppercase leading-tight text-mm-paper sm:text-3xl">
                    {selectedItem.title}
                  </h2>
                  <div className="mt-3 h-px w-14 bg-[#E5C17B]/55" />
                  {selectedItem.note && (
                    <p className="mt-4 text-xs leading-relaxed text-mm-sand sm:text-sm">
                      {selectedItem.note}
                    </p>
                  )}
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="mt-7 min-h-[40px] self-start rounded-button border border-[#E5C17B]/75 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-mm-paper transition-colors hover:bg-mm-brass hover:text-mm-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-brass"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
