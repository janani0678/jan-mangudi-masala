"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

const FRAME_PATHS = Array.from(
  { length: 8 },
  (_, idx) => `/spice-frames/keyframe_${String(idx + 1).padStart(2, "0")}.png`
);

const LERP_FACTOR = 0.08;

/**
 * Keys the uniform studio cream background (#F6E9CE) out of each preloaded frame
 * once into an offscreen canvas so spices float cleanly as the backdrop transitions
 * from cream (#FAF6F0) into --footer-brown (#3B2314).
 */
function keyCreamFrameToOffscreen(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth || 1920;
  const h = img.naturalHeight || 1080;
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d", { willReadFrequently: true });
  if (!octx) return off;

  octx.drawImage(img, 0, 0, w, h);
  const imgData = octx.getImageData(0, 0, w, h);
  const d = imgData.data;

  const bgR = 246;
  const bgG = 232;
  const bgB = 205;

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];

    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);

    if (dist < 72 && r > 158 && g > 142 && b > 118) {
      if (dist <= 28) {
        d[i + 3] = 0;
      } else {
        const t = (dist - 28) / 44;
        d[i + 3] = Math.round(t * t * 255);
      }
    }
  }

  octx.putImageData(imgData, 0, 0);
  return off;
}

export function ClosingCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const brownBackdropRef = useRef<HTMLDivElement>(null);
  const topCreamBlendRef = useRef<HTMLDivElement>(null);
  const ctaContentRef = useRef<HTMLDivElement>(null);
  const ctaScrimRef = useRef<HTMLDivElement>(null);
  const bottomSeamRef = useRef<HTMLDivElement>(null);

  const [framesReadyState, setFramesReadyState] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let destroyed = false;
    let hasStartedPreload = false;
    let framesReady = false;
    const offscreenFrames: (HTMLCanvasElement | null)[] = new Array(FRAME_PATHS.length).fill(null);

    let canvasW = 0;
    let canvasH = 0;
    let targetProgress = reducedMotion ? 1 : 0;
    let currentProgress = reducedMotion ? 1 : 0;
    let lastDrawnProgress = -1;
    let rafId: number | null = null;
    let scrollTriggerInstance: ScrollTrigger | null = null;

    const updateCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvasW = Math.max(1, Math.round(rect.width));
      canvasH = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnProgress = -1;
    };

    const drawCoverBottom = (source: HTMLCanvasElement, alpha: number) => {
      if (alpha <= 0.002) return;
      const iw = source.width || 1920;
      const ih = source.height || 1080;
      // Cover-fit with focus anchored at bottom-center (wooden scoops cleanly anchored)
      const scale = Math.max(canvasW / iw, canvasH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (canvasW - dw) * 0.5;
      const dy = canvasH - dh;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(source, dx, dy, dw, dh);
      ctx.restore();
    };

    const renderAtProgress = (progress: number) => {
      const p = Math.max(0, Math.min(1, progress));

      // Smoothly transition backdrop from Events cream (#FAF6F0) -> footer brown (#3B2314)
      // as spices erupt from bottom scoops and scatter across the stage.
      const brownOpacity = Math.max(0, Math.min(1, (p - 0.06) / 0.62));
      if (brownBackdropRef.current) {
        brownBackdropRef.current.style.opacity = brownOpacity.toFixed(3);
      }
      if (bottomSeamRef.current) {
        bottomSeamRef.current.style.opacity = brownOpacity.toFixed(3);
      }
      if (topCreamBlendRef.current) {
        topCreamBlendRef.current.style.opacity = (1 - brownOpacity).toFixed(3);
      }

      // Fade in CTA typography & dark readability veil once spices fill the frame (beach reference ~00:04)
      const ctaReveal = reducedMotion ? 1 : Math.max(0, Math.min(1, (p - 0.5) / 0.28));
      if (ctaScrimRef.current) {
        ctaScrimRef.current.style.opacity = (ctaReveal * 0.72).toFixed(3);
      }
      if (ctaContentRef.current) {
        ctaContentRef.current.style.opacity = ctaReveal.toFixed(3);
        const ty = (1 - ctaReveal) * 24;
        ctaContentRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        ctaContentRef.current.style.pointerEvents = ctaReveal > 0.35 ? "auto" : "none";
      }

      if (!framesReady || canvasW <= 0 || canvasH <= 0) return;

      ctx.clearRect(0, 0, canvasW, canvasH);

      if (reducedMotion) {
        const last = offscreenFrames[offscreenFrames.length - 1];
        if (last) drawCoverBottom(last, 1);
        return;
      }

      const maxIdx = offscreenFrames.length - 1;
      const scaled = p * maxIdx;
      const idxA = Math.floor(scaled);
      const idxB = Math.min(maxIdx, idxA + 1);
      const blend = scaled - idxA;

      const frameA = offscreenFrames[idxA];
      const frameB = offscreenFrames[idxB];

      if (frameA && idxA === idxB) {
        drawCoverBottom(frameA, 1);
      } else {
        if (frameA) drawCoverBottom(frameA, 1 - blend);
        if (frameB) drawCoverBottom(frameB, blend);
      }
    };

    const tick = () => {
      rafId = null;
      if (destroyed) return;

      if (reducedMotion) {
        renderAtProgress(1);
        return;
      }

      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0004) {
        currentProgress += diff * LERP_FACTOR;
      } else {
        currentProgress = targetProgress;
      }

      if (Math.abs(currentProgress - lastDrawnProgress) > 0.00025) {
        lastDrawnProgress = currentProgress;
        renderAtProgress(currentProgress);
      }

      if (Math.abs(targetProgress - currentProgress) > 0.0004) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startRaf = () => {
      if (rafId === null && !destroyed) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const preloadFrames = () => {
      if (hasStartedPreload) return;
      hasStartedPreload = true;

      let loadedCount = 0;
      FRAME_PATHS.forEach((src, index) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (destroyed) return;
          offscreenFrames[index] = keyCreamFrameToOffscreen(img);
          loadedCount += 1;
          setLoadProgress(Math.round((loadedCount / FRAME_PATHS.length) * 100));

          if (loadedCount === FRAME_PATHS.length) {
            framesReady = true;
            setFramesReadyState(true);
            lastDrawnProgress = -1;
            renderAtProgress(reducedMotion ? 1 : currentProgress);
            startRaf();
          }
        };
        img.onerror = () => {
          if (destroyed) return;
          loadedCount += 1;
          if (loadedCount === FRAME_PATHS.length) {
            framesReady = true;
            setFramesReadyState(true);
            startRaf();
          }
        };
        img.src = src;
      });
    };

    updateCanvasSize();
    renderAtProgress(reducedMotion ? 1 : 0);

    // Lazy-load keyframe sequence when user nears the Closing CTA section
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          preloadFrames();
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    observer.observe(section);

    if (!reducedMotion) {
      scrollTriggerInstance = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetProgress = self.progress;
          startRaf();
        },
        onRefresh: (self) => {
          targetProgress = self.progress;
          currentProgress = self.progress;
          renderAtProgress(self.progress);
        },
      });
    }

    const onResize = () => {
      updateCanvasSize();
      ScrollTrigger.refresh();
      renderAtProgress(reducedMotion ? 1 : currentProgress);
    };

    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      destroyed = true;
      observer.disconnect();
      scrollTriggerInstance?.kill();
      window.removeEventListener("resize", onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mmClosingCta"
      aria-label="Closing Invitation & Spice Craft"
      style={{ "--footer-brown": "#3B2314" } as React.CSSProperties}
      className="relative w-full bg-mm-paper h-[165svh] md:h-[230svh] motion-reduce:h-auto"
    >
      {/* Sticky full-screen stage: pins cleanly, plays 0 -> 100%, then unpins into the brown footer */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden will-change-transform motion-reduce:relative motion-reduce:min-h-[92svh]">
        {/* Base Layer 1: Warm Cream/Beige (#FAF6F0 -> #F5E7CC) matching EventsCalendar above */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(180deg, rgb(var(--mm-paper)) 0%, #F7EEDB 55%, #F3E2C3 100%)",
          }}
        />

        {/* Base Layer 2: Progressive Footer Brown (--footer-brown #3B2314) Merge Overlay */}
        <div
          ref={brownBackdropRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] will-change-opacity"
          style={{
            opacity: 0,
            background:
              "linear-gradient(180deg, rgba(59, 35, 20, 0.94) 0%, var(--footer-brown, #3B2314) 48%, var(--footer-brown, #3B2314) 100%)",
          }}
        />

        {/* Smooth Top Edge Seam Blend with EventsCalendarSection when p = 0 */}
        <div
          ref={topCreamBlendRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[24svh] will-change-opacity"
          style={{
            opacity: 1,
            background: "linear-gradient(180deg, rgb(var(--mm-paper)) 0%, transparent 100%)",
          }}
        />

        {/* Scroll-Driven 16:9 Spice Animation Canvas Stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-full w-full md:h-auto md:aspect-video md:max-h-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 14%, black 32%, black 92%, transparent 100%), linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 14%, black 32%, black 92%, transparent 100%), linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
        >
          <canvas
            ref={canvasRef}
            className="block h-full w-full object-cover object-bottom will-change-transform"
          />
        </div>

        {/* Contrast Veil & Bottom Seam Merge into Footer (--footer-brown #3B2314) */}
        <div
          ref={ctaScrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 will-change-opacity"
          style={{
            opacity: 0,
            background:
              "radial-gradient(ellipse 68% 54% at 50% 50%, rgba(59, 35, 20, 0.72) 0%, rgba(59, 35, 20, 0.35) 68%, rgba(59, 35, 20, 0.85) 100%)",
          }}
        />
        <div
          ref={bottomSeamRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-[16svh] will-change-opacity"
          style={{
            opacity: 0,
            background:
              "linear-gradient(180deg, transparent 0%, rgba(59, 35, 20, 0.55) 55%, var(--footer-brown, #3B2314) 100%)",
          }}
        />

        {/* Small frame preload badge while lazy frames download */}
        {!framesReadyState && (
          <div
            aria-live="polite"
            className="pointer-events-none absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-mm-ink/15 bg-mm-paper/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-mm-ink/75 shadow-sm"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-mm-accent" />
            Preparing Spices {loadProgress > 0 ? `${loadProgress}%` : ""}
          </div>
        )}

        {/* Revealed CTA Copy over the Floating Spices (matches beach reference 00:04–00:05) */}
        <div
          ref={ctaContentRef}
          className="relative z-20 mx-auto max-w-3xl px-[var(--gutter-x)] text-center will-change-transform"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <h2 className="font-display text-[clamp(40px,4.8vw,64px)] font-normal uppercase leading-[0.94] text-[#FAF6F0] drop-shadow-[0_4px_24px_rgba(20,11,8,0.55)]">
            {siteData.home.closingCta.title}
          </h2>
          <p className="mt-3 font-script text-[clamp(34px,4vw,54px)] leading-[0.7] text-[#D8B46C] drop-shadow-[0_2px_16px_rgba(20,11,8,0.55)]">
            {siteData.home.closingCta.script}
          </p>

          <div className="mt-10">
            <Button asChild variant="wave" size="default">
              <Link href={siteData.home.closingCta.ctaHref}>
                {siteData.home.closingCta.ctaLabel}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
