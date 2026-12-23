"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./gallery-code.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type GalleryCategory = "ALL" | "CUISINE" | "ATMOSPHERE" | "RITUAL";

export interface GalleryItem {
  id: string;
  num: string;
  eyebrow: string;
  title: string;
  script: string;
  category: Exclude<GalleryCategory, "ALL">;
  location: string;
  arch: boolean;
  cta: string;
  image: string;
  note: string;
}

interface CourtyardGalleryProps {
  heroEyebrow?: string;
  heroTitle?: string;
  heroScript?: string;
  heroImage?: string;
  walkLabel?: string;
  walkHeading?: string;
  walkHint?: string;
  archiveEyebrow?: string;
  archiveTitle?: string;
  categories?: GalleryCategory[];
  items: GalleryItem[];
}

const DEFAULT_CATEGORIES: GalleryCategory[] = ["ALL", "CUISINE", "ATMOSPHERE", "RITUAL"];

export function CourtyardGallery({
  heroEyebrow = "Gallery Exhibition",
  heroTitle = "Courtyard Moments",
  heroScript = "Karaikudi to Madurai",
  heroImage = "/images/gallery/courtyard-hero.jpg",
  walkLabel = "Colonnade Exhibition Walk",
  walkHeading = "Select a Chapter",
  walkHint = "Hover or tap a panel to expand",
  archiveEyebrow = "Browse by Chapter",
  archiveTitle = "Curated Archive",
  categories = DEFAULT_CATEGORIES,
  items,
}: CourtyardGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const heroBgImgRef = useRef<HTMLImageElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const archiveGridRef = useRef<HTMLDivElement>(null);
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabBarRef = useRef<HTMLSpanElement>(null);
  const lbCloseRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const walkPlates = useMemo(() => items.slice(0, 5), [items]);

  const [activeWalkIdx, setActiveWalkIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("ALL");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredItems = useMemo(
    () =>
      activeFilter === "ALL"
        ? items
        : items.filter((item) => item.category === activeFilter),
    [activeFilter, items]
  );

  const categoryCounts = useMemo(() => {
    const map: Record<GalleryCategory, number> = {
      ALL: items.length,
      CUISINE: 0,
      ATMOSPHERE: 0,
      RITUAL: 0,
    };
    items.forEach((item) => {
      map[item.category] = (map[item.category] ?? 0) + 1;
    });
    return map;
  }, [items]);

  const selectWalkPanel = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(walkPlates.length - 1, idx));
      setActiveWalkIdx(clamped);
    },
    [walkPlates.length]
  );

  const moveArchiveBar = useCallback((cat: GalleryCategory) => {
    const container = tabsContainerRef.current;
    const bar = tabBarRef.current;
    const btn = tabRefs.current[cat];
    if (!container || !bar || !btn) return;
    const pr = container.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    bar.style.width = `${br.width}px`;
    bar.style.transform = `translateX(${br.left - pr.left + container.scrollLeft}px)`;
  }, []);

  // Global brass scroll progress rail
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (railRef.current) {
        railRef.current.style.transform = `scaleX(${p})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tab underline indicator positioning
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => moveArchiveBar(activeFilter));
    const onResize = () => moveArchiveBar(activeFilter);
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [activeFilter, moveArchiveBar]);

  // GSAP ScrollTrigger choreography: Hero parallax + Kolam draw (NO pin/scroll lock on Select a Chapter)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (heroBgImgRef.current) {
          gsap.to(heroBgImgRef.current, {
            yPercent: 16,
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
              trigger: ".mm-gal-hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }

        gsap.fromTo(
          ".mm-gal-k-svg path",
          { strokeDashoffset: 240 },
          {
            strokeDashoffset: 0,
            ease: "none",
            stagger: 0.14,
            scrollTrigger: {
              trigger: ".mm-gal-kolam-divider",
              start: "top 92%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          ".mm-gal-k-line",
          { scaleX: 0.1 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".mm-gal-kolam-divider",
              start: "top 92%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: rootRef }
  );

  // Curated Archive card parallax & filter switch stagger
  useGSAP(
    () => {
      const grid = archiveGridRef.current;
      if (!grid) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = Array.from(grid.querySelectorAll<HTMLButtonElement>(".mm-gal-card"));
      if (cards.length === 0) return;

      ScrollTrigger.getAll().forEach((st) => {
        if (typeof st.vars.id === "string" && st.vars.id.startsWith("mm-arch-")) {
          st.kill();
        }
      });

      gsap.fromTo(
        cards,
        { opacity: 0, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.05,
          clearProps: "scale",
        }
      );

      cards.forEach((card, i) => {
        const shift = i % 3 === 1 ? 26 : -12;
        gsap.fromTo(
          card,
          { y: shift + 18, opacity: 0.35 },
          {
            y: -shift * 0.45,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              id: `mm-arch-${i}`,
              trigger: card,
              start: "top 96%",
              end: "top 45%",
              scrub: 0.6,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: archiveGridRef, dependencies: [activeFilter, filteredItems.length] }
  );

  // Lightbox keyboard & scroll-lock handlers
  const openLightboxById = useCallback(
    (id: string) => {
      const idx = items.findIndex((p) => p.id === id);
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      setLightboxIdx(idx >= 0 ? idx : 0);
    },
    [items]
  );

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    window.setTimeout(() => lbCloseRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev + 1) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, items.length, closeLightbox]);

  const activeLbItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <div ref={rootRef} className="mm-gal-root">
      <div ref={railRef} className="mm-gal-rail" aria-hidden="true" />

      {/* 1. Hero */}
      <header className="mm-gal-hero">
        <div className="mm-gal-hero-bg">
          <img ref={heroBgImgRef} src={heroImage} alt={heroTitle} />
        </div>
        <div className="mm-gal-hero-scrim" aria-hidden="true" />
        <div className="mm-gal-hero-frame" aria-hidden="true" />

        <div className="mm-gal-hero-body">
          <div>
            <div className="mm-gal-eyebrow">{heroEyebrow}</div>
            <h1 className="mm-gal-hero-title">{heroTitle}</h1>
          </div>
          <div className="mm-gal-hero-script">{heroScript}</div>
        </div>
      </header>

      {/* 2. Colonnade Exhibition Walk — Hover (Desktop) / Vertical Step-by-Step Tap (Mobile), No Scroll Lock */}
      <section
        id="exhibitionSection"
        className="mm-gal-walk-section"
        aria-label={walkLabel}
      >
        <div className="mm-gal-walk-inner">
          <div className="mm-gal-walk-head">
            <div>
              <div className="mm-gal-walk-label">&#9670; {walkLabel}</div>
              <h2 className="mm-gal-walk-heading">{walkHeading}</h2>
            </div>
            <div className="mm-gal-walk-hint">
              {walkHint.toLowerCase().includes("scroll")
                ? "Hover or tap a panel to expand"
                : walkHint}
            </div>
          </div>

          <div className="mm-gal-accordion-wrap">
            <div
              className="mm-gal-accordion"
              role="tablist"
              aria-label={walkLabel}
            >
              {walkPlates.map((plate, i) => {
                const isActive = i === activeWalkIdx;
                return (
                  <div
                    key={plate.id}
                    ref={(el) => {
                      panelRefs.current[i] = el;
                    }}
                    className={`mm-gal-panel ${isActive ? "is-active" : ""}`}
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={0}
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        selectWalkPanel(i);
                      }
                    }}
                    onFocus={() => selectWalkPanel(i)}
                    onClick={() => selectWalkPanel(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        selectWalkPanel(i);
                      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                        e.preventDefault();
                        const next = Math.min(walkPlates.length - 1, activeWalkIdx + 1);
                        selectWalkPanel(next);
                        panelRefs.current[next]?.focus();
                      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                        e.preventDefault();
                        const prev = Math.max(0, activeWalkIdx - 1);
                        selectWalkPanel(prev);
                        panelRefs.current[prev]?.focus();
                      }
                    }}
                  >
                    <div className="mm-gal-panel-media">
                      <img src={plate.image} alt={plate.title.replace(/\.$/, "")} />
                    </div>
                    <div className="mm-gal-panel-scrim" aria-hidden="true" />
                    <div className="mm-gal-panel-top">
                      <span className="mm-gal-panel-eyebrow">{plate.eyebrow}</span>
                      <span className="mm-gal-panel-toggle" aria-hidden="true">
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 12 12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        >
                          <line x1="6" y1="1.5" x2="6" y2="10.5" />
                          <line x1="1.5" y1="6" x2="10.5" y2="6" />
                        </svg>
                      </span>
                    </div>
                    <div className="mm-gal-panel-bottom">
                      <h3 className="mm-gal-panel-title">{plate.title}</h3>
                      <div className="mm-gal-panel-details">
                        <p className="mm-gal-panel-desc">{plate.note}</p>
                        <button
                          type="button"
                          className="mm-gal-panel-cta"
                          onClick={(e) => {
                            e.stopPropagation();
                            openLightboxById(plate.id);
                          }}
                        >
                          <span>{plate.cta}</span>
                          <span aria-hidden="true">&rarr;</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Botanical Kolam Divider */}
      <div className="mm-gal-kolam-divider" aria-hidden="true">
        <span className="mm-gal-k-line" />
        <svg className="mm-gal-k-svg" viewBox="0 0 68 28">
          <path d="M4 14 C 14 2, 24 26, 34 14 C 44 2, 54 26, 64 14" strokeLinecap="round" />
          <path d="M27 14 L34 7 L41 14 L34 21 Z" strokeLinejoin="round" />
        </svg>
        <span className="mm-gal-k-line" />
      </div>

      {/* 4. Curated Archive 3-Column Framed & Arched Grid */}
      <section className="mm-gal-archive" id="galleryArchive" aria-label={archiveTitle}>
        <div className="mm-gal-archive-inner">
          <div className="mm-gal-archive-head">
            <div>
              <div className="mm-gal-archive-eyebrow">{archiveEyebrow}</div>
              <h2 className="mm-gal-archive-title">{archiveTitle}</h2>
            </div>

            <div
              ref={tabsContainerRef}
              className="mm-gal-tabs"
              role="tablist"
              aria-label="Gallery chapters"
            >
              {categories.map((cat) => {
                const isActive = cat === activeFilter;
                const count = String(categoryCounts[cat] ?? 0).padStart(2, "0");
                const baseLabel =
                  cat === "ALL" ? "All" : `${cat.charAt(0) + cat.slice(1).toLowerCase()}`;
                return (
                  <button
                    key={cat}
                    ref={(el) => {
                      tabRefs.current[cat] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`mm-gal-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveFilter(cat)}
                  >
                    {baseLabel} ({count})
                  </button>
                );
              })}
              <span ref={tabBarRef} className="mm-gal-tab-bar" aria-hidden="true" />
            </div>
          </div>

          <div ref={archiveGridRef} className="mm-gal-grid">
            {filteredItems.map((plate) => (
              <button
                key={plate.id}
                type="button"
                className="mm-gal-card"
                data-arch={plate.arch ? "true" : "false"}
                onClick={() => openLightboxById(plate.id)}
              >
                <div className="mm-gal-card-frame">
                  <div className="mm-gal-card-img">
                    <img
                      src={plate.image}
                      alt={plate.title.replace(/\.$/, "")}
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="mm-gal-card-cat">
                  {plate.num} &middot; {plate.category} &middot; {plate.location}
                </div>
                <div className="mm-gal-card-title">
                  {plate.title.replace(/\.$/, "")}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Lightbox Dialog */}
      <div
        className={`mm-gal-lightbox ${activeLbItem ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!activeLbItem}
        aria-label={activeLbItem ? activeLbItem.title.replace(/\.$/, "") : "Gallery preview"}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <button
          ref={lbCloseRef}
          type="button"
          className="mm-gal-lb-close"
          aria-label="Close lightbox"
          onClick={closeLightbox}
        >
          &times;
        </button>

        {activeLbItem && (
          <div className="mm-gal-lb-shell">
            <div className="mm-gal-lb-img-box">
              <img
                src={activeLbItem.image}
                alt={activeLbItem.title.replace(/\.$/, "")}
              />
            </div>
            <div>
              <div className="mm-gal-lb-meta">
                {activeLbItem.num} / {String(items.length).padStart(2, "0")} &middot;{" "}
                {activeLbItem.category} &middot; {activeLbItem.location}
              </div>
              <h2 className="mm-gal-lb-title">
                {activeLbItem.title.replace(/\.$/, "")}
              </h2>
              <div className="mm-gal-lb-script">{activeLbItem.script}</div>
              <p className="mm-gal-lb-note">{activeLbItem.note}</p>
              <div>
                <button
                  type="button"
                  className="mm-gal-lb-btn"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null ? 0 : (prev - 1 + items.length) % items.length
                    )
                  }
                >
                  &larr; Prev
                </button>
                <button
                  type="button"
                  className="mm-gal-lb-btn"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null ? 0 : (prev + 1) % items.length
                    )
                  }
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
