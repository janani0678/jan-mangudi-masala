"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import type { GalleryItem } from "./CourtyardGallery";

interface CuratedCinemaArchiveProps {
  items: GalleryItem[];
  onInspectDetails?: (id: string) => void;
}

interface SlotData {
  slotIdx: number;
  slotKey: string;
  item: GalleryItem;
  row: number;
  col: number;
}

interface RectDelta {
  dx: number;
  dy: number;
  scaleX: number;
  scaleY: number;
}

const COLS = 7;
const ROWS = 5;

export function CuratedCinemaArchive({
  items,
  onInspectDetails,
}: CuratedCinemaArchiveProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const heroCaptionRef = useRef<HTMLDivElement>(null);
  const zigzagTlRef = useRef<gsap.core.Timeline | null>(null);

  const [activeSlotIdx, setActiveSlotIdx] = useState<number | null>(null);
  const [closingSlotIdx, setClosingSlotIdx] = useState<number | null>(null);

  const activeSlotRef = useRef<number | null>(null);
  const animLockRef = useRef(false);

  useEffect(() => {
    activeSlotRef.current = activeSlotIdx;
  }, [activeSlotIdx]);

  // Organize 5 rows x 7 columns so alternating rows glide smoothly in zig-zag
  const rowsData: SlotData[][] = useMemo(() => {
    if (items.length === 0) return [];
    const grid: SlotData[][] = [];
    for (let r = 0; r < ROWS; r++) {
      const rowSlots: SlotData[] = [];
      for (let c = 0; c < COLS; c++) {
        const slotIdx = r * COLS + c;
        const item = items[(slotIdx + r * 2) % items.length];
        rowSlots.push({
          slotIdx,
          slotKey: `${item.id}-r${r}-c${c}`,
          item,
          row: r,
          col: c,
        });
      }
      grid.push(rowSlots);
    }
    return grid;
  }, [items]);

  const totalSlots = rowsData.length * COLS;
  const flatSlots = useMemo(() => rowsData.flat(), [rowsData]);

  const displayedSlotIdx = activeSlotIdx ?? closingSlotIdx;
  const displayedSlot =
    displayedSlotIdx !== null && flatSlots[displayedSlotIdx]
      ? flatSlots[displayedSlotIdx]
      : null;

  // Continuous opposing horizontal zig-zag drift across alternating rows
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rowEls = rowRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (prefersReduced || rowEls.length === 0) return;

    zigzagTlRef.current?.kill();

    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    rowEls.forEach((rowEl, rIdx) => {
      const dir = rIdx % 2 === 0 ? 1 : -1;
      gsap.set(rowEl, { xPercent: dir * -3.5 });
      tl.to(
        rowEl,
        {
          xPercent: dir * 3.5,
          duration: 11 + (rIdx % 2) * 1.4,
          ease: "sine.inOut",
        },
        0
      );
    });

    zigzagTlRef.current = tl;
    return () => {
      tl.kill();
      zigzagTlRef.current = null;
    };
  }, [rowsData.length]);

  const pauseZigzagRows = useCallback(() => {
    if (zigzagTlRef.current) {
      gsap.to(zigzagTlRef.current, { timeScale: 0, duration: 0.25, ease: "power2.out" });
    }
  }, []);

  const resumeZigzagRows = useCallback(() => {
    if (zigzagTlRef.current) {
      gsap.to(zigzagTlRef.current, { timeScale: 1, duration: 0.7, ease: "power2.inOut" });
    }
  }, []);

  // Measure live offset & scale between slot's projected 3D rect and centered upright card
  const computeSlotToHeroDelta = useCallback((slotIdx: number): RectDelta | null => {
    const stage = stageRef.current;
    const slotEl = slotRefs.current[slotIdx];
    const heroCardEl = heroCardRef.current;
    if (!stage || !slotEl || !heroCardEl) return null;

    const stageRect = stage.getBoundingClientRect();
    const slotRect = slotEl.getBoundingClientRect();
    const heroRect = heroCardEl.getBoundingClientRect();

    if (heroRect.width <= 0 || heroRect.height <= 0 || stageRect.width <= 0) {
      return null;
    }

    const slotCenterX = slotRect.left + slotRect.width / 2;
    const slotCenterY = slotRect.top + slotRect.height / 2;
    const heroCenterX = heroRect.left + heroRect.width / 2;
    const heroCenterY = heroRect.top + heroRect.height / 2;

    return {
      dx: slotCenterX - heroCenterX,
      dy: slotCenterY - heroCenterY,
      scaleX: Math.max(0.22, Math.min(0.95, slotRect.width / heroRect.width)),
      scaleY: Math.max(0.22, Math.min(0.95, slotRect.height / heroRect.height)),
    };
  }, []);

  // Lift chosen card out of its tilted slot -> upright flat center
  const openSlot = useCallback(
    (slotIdx: number) => {
      if (slotIdx < 0 || slotIdx >= totalSlots) return;
      if (animLockRef.current) return;
      animLockRef.current = true;
      pauseZigzagRows();
      setClosingSlotIdx(null);
      setActiveSlotIdx(slotIdx);

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const heroCardEl = heroCardRef.current;
          const captionEl = heroCaptionRef.current;
          const delta = computeSlotToHeroDelta(slotIdx);

          if (!heroCardEl || !delta) {
            animLockRef.current = false;
            return;
          }

          gsap.killTweensOf([heroCardEl, captionEl]);
          if (captionEl) {
            gsap.set(captionEl, { opacity: 0, y: 6 });
          }

          const avgScale = (delta.scaleX + delta.scaleY) / 2;

          gsap.fromTo(
            heroCardEl,
            {
              x: delta.dx,
              y: delta.dy,
              scale: avgScale,
              rotateX: 22,
              rotateY: -13,
              rotateZ: -19,
              borderRadius: "10px",
              boxShadow: "0 12px 28px rgba(10, 4, 2, 0.55)",
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              borderRadius: "12px",
              boxShadow: "0 36px 94px -14px rgba(8, 3, 1, 0.9)",
              duration: 0.78,
              ease: "power3.out",
              onComplete: () => {
                animLockRef.current = false;
              },
            }
          );

          if (captionEl) {
            gsap.to(captionEl, {
              opacity: 1,
              y: 0,
              duration: 0.56,
              delay: 0.34,
              ease: "power2.out",
            });
          }
        });
      });
    },
    [computeSlotToHeroDelta, pauseZigzagRows, totalSlots]
  );

  // Return centered card smoothly back into its tilted 3D slot, then resume zig-zag rows
  const closeSlot = useCallback(
    (onDone?: () => void) => {
      const targetIdx = activeSlotRef.current;
      if (targetIdx === null) {
        resumeZigzagRows();
        onDone?.();
        return;
      }
      if (animLockRef.current) return;
      animLockRef.current = true;

      const heroCardEl = heroCardRef.current;
      const captionEl = heroCaptionRef.current;
      const delta = computeSlotToHeroDelta(targetIdx);

      setClosingSlotIdx(targetIdx);
      setActiveSlotIdx(null);

      if (!heroCardEl || !delta) {
        setClosingSlotIdx(null);
        animLockRef.current = false;
        resumeZigzagRows();
        onDone?.();
        return;
      }

      gsap.killTweensOf([heroCardEl, captionEl]);
      if (captionEl) {
        gsap.to(captionEl, {
          opacity: 0,
          y: 4,
          duration: 0.22,
          ease: "power2.in",
        });
      }

      const avgScale = (delta.scaleX + delta.scaleY) / 2;

      gsap.to(heroCardEl, {
        x: delta.dx,
        y: delta.dy,
        scale: avgScale,
        rotateX: 22,
        rotateY: -13,
        rotateZ: -19,
        borderRadius: "10px",
        boxShadow: "0 10px 24px rgba(10, 4, 2, 0.45)",
        duration: 0.74,
        ease: "power3.inOut",
        onComplete: () => {
          setClosingSlotIdx(null);
          animLockRef.current = false;
          resumeZigzagRows();
          onDone?.();
        },
      });
    },
    [computeSlotToHeroDelta, resumeZigzagRows]
  );

  // Reset active card cleanly whenever chapter filter changes
  useEffect(() => {
    setActiveSlotIdx(null);
    setClosingSlotIdx(null);
    animLockRef.current = false;
    resumeZigzagRows();
  }, [items, resumeZigzagRows]);

  // Escape closes focused card
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeSlotRef.current !== null) {
        closeSlot();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeSlot]);

  const handleSlotClick = useCallback(
    (idx: number) => {
      if (activeSlotRef.current === idx) {
        closeSlot();
        return;
      }
      if (activeSlotRef.current !== null) {
        closeSlot(() => openSlot(idx));
        return;
      }
      openSlot(idx);
    },
    [closeSlot, openSlot]
  );

  const isDimmed = activeSlotIdx !== null;

  return (
    <div ref={stageRef} className={`mm-cin-stage ${isDimmed ? "is-dimmed" : ""}`}>
      {/* Rich Roast Espresso & Warm Umber/Amber Studio Backdrop */}
      <div className="mm-cin-bg" aria-hidden="true" />

      {/* 3D Tilted Diagonal Wall with Zig-Zag Alternating Rows */}
      <div className="mm-cin-viewport">
        <div className="mm-cin-plane">
          {rowsData.map((rowSlots, rIdx) => (
            <div
              key={`row-${rIdx}`}
              ref={(el) => {
                rowRefs.current[rIdx] = el;
              }}
              className={`mm-cin-row ${rIdx % 2 === 1 ? "is-row-offset" : ""}`}
            >
              {rowSlots.map((slot) => {
                const isHiddenOrigin =
                  activeSlotIdx === slot.slotIdx || closingSlotIdx === slot.slotIdx;
                return (
                  <button
                    key={slot.slotKey}
                    ref={(el) => {
                      slotRefs.current[slot.slotIdx] = el;
                    }}
                    type="button"
                    className="mm-cin-card"
                    style={{
                      visibility: isHiddenOrigin ? "hidden" : "visible",
                    }}
                    aria-label={`Inspect ${slot.item.title.replace(/\.$/, "")}`}
                    onClick={() => handleSlotClick(slot.slotIdx)}
                  >
                    <img
                      src={slot.item.image}
                      alt={slot.item.title.replace(/\.$/, "")}
                      loading="lazy"
                    />
                    <span className="mm-cin-card-sheen" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Warm Espresso Edge Vignette & Fine Film Grain */}
      <div className="mm-cin-vignette" aria-hidden="true" />
      <div className="mm-cin-grain" aria-hidden="true" />

      {/* Focused Center Card Overlay Layer */}
      {displayedSlot && (
        <div
          ref={heroWrapRef}
          className="mm-cin-hero-layer"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeSlot();
            }
          }}
        >
          <div className="mm-cin-hero-anchor">
            <div
              ref={heroCardRef}
              className="mm-cin-hero-card"
              role="button"
              tabIndex={0}
              aria-label={`Close ${displayedSlot.item.title.replace(/\.$/, "")}`}
              onClick={() => closeSlot()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  closeSlot();
                }
              }}
            >
              <img
                src={displayedSlot.item.image}
                alt={displayedSlot.item.title.replace(/\.$/, "")}
              />
              <span className="mm-cin-hero-rim" aria-hidden="true" />
            </div>

            <div ref={heroCaptionRef} className="mm-cin-hero-caption">
              <div className="mm-cin-hero-title">
                {displayedSlot.item.title.replace(/\.$/, "")}
              </div>
              <div className="mm-cin-hero-sub">
                {displayedSlot.item.location} &middot; {displayedSlot.item.num}
              </div>
              {onInspectDetails && (
                <button
                  type="button"
                  className="mm-cin-hero-note-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onInspectDetails(displayedSlot.item.id);
                  }}
                >
                  Inspect note &rarr;
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage Chrome */}
      {isDimmed && (
        <button
          type="button"
          className="mm-cin-chrome-tr is-highlighted"
          aria-label="Close focused card"
          title="Close card"
          onClick={() => closeSlot()}
        >
          &times;
        </button>
      )}


    </div>
  );
}
