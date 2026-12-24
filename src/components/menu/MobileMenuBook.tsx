"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ChapterSpreadData } from "./MenuBookSection";
import "./mobile-menu-book.css";

interface MobileSpread {
  eyebrow: string;
  heading: string;
  subtitle: string;
  footerLeft: string;
  footerRight: string;
  rows: { name: string; price: string }[];
  totalNote?: string;
  totalAmt?: string;
}

interface TurnState {
  dir: "next" | "prev";
  from: number;
  to: number;
}

function MenuPageContent({ spread }: { spread: MobileSpread }) {
  return (
    <>
      <div className="mm-mbook-header">
        <span className="mm-mbook-eyebrow">{spread.eyebrow}</span>
        <h2 className="mm-mbook-heading">{spread.heading}</h2>
        <p className="mm-mbook-subtitle">{spread.subtitle}</p>
      </div>

      <div className="mm-mbook-list">
        {spread.rows.map((row) => (
          <div key={row.name} className="mm-mbook-row">
            <span className="mm-mbook-dish">{row.name}</span>
            <span className="mm-mbook-price">{row.price}</span>
          </div>
        ))}
      </div>

      {spread.totalAmt && (
        <div className="mm-mbook-virundhu-total">
          <span className="mm-mbook-virundhu-note">{spread.totalNote}</span>
          <span className="mm-mbook-virundhu-amt">{spread.totalAmt}</span>
        </div>
      )}

      <div className="mm-mbook-footer">
        <span>{spread.footerLeft}</span>
        <span>{spread.footerRight}</span>
      </div>
    </>
  );
}

const TURN_DURATION_MS = 850;

export function MobileMenuBook({
  chapters,
  virundhuCourses,
}: {
  chapters: ChapterSpreadData[];
  virundhuCourses: string[];
}) {
  const spreads = useMemo<MobileSpread[]>(() => {
    const chapterSpreads: MobileSpread[] = chapters.map((ch, idx) => ({
      eyebrow: ch.eyebrow,
      heading: ch.heading,
      subtitle: ch.subtitle,
      footerLeft: "MANGUDI MASALA",
      footerRight: `PAGE ${String(idx + 1).padStart(2, "0")}`,
      rows: ch.dishes.map((d) => ({ name: d.title, price: d.price })),
    }));

    chapterSpreads.push({
      eyebrow: "SEVEN-COURSE FEAST",
      heading: "CHETTINAD VIRUNDHU",
      subtitle: "Curated ceremonial progression",
      footerLeft: "MANGUDI MASALA",
      footerRight: `PAGE ${String(chapters.length + 1).padStart(2, "0")}`,
      rows: virundhuCourses.map((course, idx) => ({
        name: course,
        price: `COURSE ${String(idx + 1).padStart(2, "0")}`,
      })),
      totalNote: "Per guest • advance request",
      totalAmt: "₹2,450",
    });

    return chapterSpreads;
  }, [chapters, virundhuCourses]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [turn, setTurn] = useState<TurnState | null>(null);
  const timerRef = useRef<number | null>(null);
  const pointerStartX = useRef<number | null>(null);

  const total = spreads.length;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerTurn = useCallback(
    (dir: "next" | "prev") => {
      if (turn !== null) return;
      const target = dir === "next" ? currentIdx + 1 : currentIdx - 1;
      if (target < 0 || target >= total) return;

      setTurn({ dir, from: currentIdx, to: target });
      timerRef.current = window.setTimeout(() => {
        setCurrentIdx(target);
        setTurn(null);
        timerRef.current = null;
      }, TURN_DURATION_MS);
    },
    [turn, currentIdx, total]
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = pointerStartX.current - e.clientX;
    pointerStartX.current = null;
    if (Math.abs(delta) >= 32) {
      triggerTurn(delta > 0 ? "next" : "prev");
    }
  };

  // Base (underneath) whole page: on "next" reveals the next menu immediately underneath;
  // on "prev" stays on the current menu while the previous page waves back over it.
  const baseSpread = turn?.dir === "next" ? spreads[turn.to] : spreads[currentIdx];
  const counterIndex = turn ? turn.to : currentIdx;

  return (
    <div className="md:hidden flex w-full flex-col items-center gap-4">
      {/* Crisp box-shaped hardbound book with whole right-side menu & wavey page turn */}
      <div
        className="mm-mbook-outer"
        role="region"
        aria-label="Mobile Menu Book"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
      >
        <div className="mm-mbook-stage">
          {/* Whole menu page underneath */}
          <div className="mm-mbook-page">
            <MenuPageContent spread={baseSpread} />
          </div>

          {/* Wavey cast shadow on the underneath page during turn */}
          {turn && <div className="mm-mbook-under-shadow" aria-hidden="true" />}

          {/* Static left spine crease shadow */}
          <div className="mm-mbook-spine-shadow" aria-hidden="true" />

          {/* Wavey turning whole page (NO left-side animation!) */}
          {turn && (
            <div
              className={`mm-mbook-page mm-mbook-turn-leaf ${
                turn.dir === "next"
                  ? "mm-mbook-turn-leaf--next"
                  : "mm-mbook-turn-leaf--prev"
              }`}
              aria-hidden="true"
            >
              <MenuPageContent
                spread={turn.dir === "next" ? spreads[turn.from] : spreads[turn.to]}
              />
              <div className="mm-mbook-curl-sheen" />
            </div>
          )}
        </div>
      </div>

      {/* Spread Counter with Arrow Buttons */}
      <div className="relative z-[14] flex items-center justify-center gap-4 pb-3 pt-1">
        <button
          type="button"
          onClick={() => triggerTurn("prev")}
          disabled={counterIndex <= 0 || turn !== null}
          aria-label="Previous menu page"
          className="inline-flex size-10 items-center justify-center rounded-full border border-mm-brass/45 bg-mm-paper/90 text-mm-ink shadow-[0_6px_18px_rgba(42,24,16,0.12)] backdrop-blur-sm transition-colors duration-200 hover:border-mm-brass hover:bg-mm-dark hover:text-mm-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-brass disabled:pointer-events-none disabled:opacity-35"
        >
          <ArrowLeft className="size-4" strokeWidth={1.75} />
        </button>

        <span className="min-w-[88px] text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-mm-ink/75">
          {`SPREAD ${counterIndex + 1} / ${total}`}
        </span>

        <button
          type="button"
          onClick={() => triggerTurn("next")}
          disabled={counterIndex >= total - 1 || turn !== null}
          aria-label="Next menu page"
          className="inline-flex size-10 items-center justify-center rounded-full border border-mm-brass/45 bg-mm-paper/90 text-mm-ink shadow-[0_6px_18px_rgba(42,24,16,0.12)] backdrop-blur-sm transition-colors duration-200 hover:border-mm-brass hover:bg-mm-dark hover:text-mm-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-brass disabled:pointer-events-none disabled:opacity-35"
        >
          <ArrowRight className="size-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
