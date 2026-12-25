"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

// 49 frames: step-3 outdoor approach (0..93) + step-2 crisp inner vilakku corridor (96..128)
// Keeps total GPU VRAM ~85 MB and loads fast before scroll begins
const FRAME_INDICES = [
  ...Array.from({ length: 32 }, (_, i) => i * 3),
  ...Array.from({ length: 17 }, (_, i) => 96 + i * 2),
];

const ENTRANCE_CONFIG = {
  frameCount: FRAME_INDICES.length,
  heroEnd: 0.08,
  approachEnd: 0.56,
  portalZoomStart: 0.54,
  portalFadeStart: 0.54,
  portalFadeEnd: 0.74,
  portalZoomEnd: 0.96,
};

// Exact lit courtyard doorway rectangle inside frame-0128.webp (960x540):
// Horizontal jambs: 42.0% .. 57.2% (width 15.2%, center 49.6%)
// Vertical opening: 25.5% .. 72.2% (height 46.7%, center 48.85%)
const DOORWAY_RECT = {
  pctW: 0.152,
  pctH: 0.467,
  centerX: 0.496,
  centerY: 0.4885,
};

interface FrameEntry {
  drawable: ImageBitmap | HTMLImageElement | null;
  width: number;
  height: number;
  ready: boolean;
  isBitmap: boolean;
  promise?: Promise<FrameEntry | null>;
}

const PINNED_ANCHOR_FRAMES = new Set([0, 50, 96, 108, 118, 128]);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeInOutQuad = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutQuad = (t: number) => 1 - Math.pow(1 - t, 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function frameSrc(idx: number): string {
  return `/images/entrance/frame-${String(idx).padStart(4, "0")}.webp`;
}

export function EntranceIntroSection() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portalFrameRef = useRef<HTMLDivElement>(null);
  const portalSiteRef = useRef<HTMLDivElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  const [preloaderPct, setPreloaderPct] = useState(0);
  const [preloaderHidden, setPreloaderHidden] = useState(false);
  const [portalInteractive, setPortalInteractive] = useState(false);
  const portalInteractiveRef = useRef(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotionQuery.matches) {
      setPreloaderHidden(true);
      return;
    }

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!canvas || !stage || !track) return;

    const initialScrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    if (window.scrollY - track.offsetTop < initialScrollable * 0.96) {
      document.documentElement.setAttribute("data-mm-intro", "active");
    }

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    const frames: (FrameEntry | null)[] = new Array(ENTRANCE_CONFIG.frameCount).fill(null);
    const canCreateBitmap = typeof window.createImageBitmap === "function";
    const isMobileInit = (stage.clientWidth || window.innerWidth) <= 820;

    const getTargetBitmapSize = (seqIdx: number) => {
      const actualFrame = FRAME_INDICES[seqIdx];
      if (actualFrame === 128) {
        return isMobileInit ? { w: 1440, h: 810 } : { w: 1920, h: 1080 };
      }
      if (PINNED_ANCHOR_FRAMES.has(actualFrame)) {
        return isMobileInit ? { w: 1152, h: 648 } : { w: 1600, h: 900 };
      }
      if (actualFrame >= 96) {
        return isMobileInit ? { w: 768, h: 432 } : { w: 1024, h: 576 };
      }
      return isMobileInit ? { w: 768, h: 432 } : { w: 1024, h: 576 };
    };

    const loadFrame = (seqIdx: number): Promise<FrameEntry | null> => {
      if (seqIdx < 0 || seqIdx >= frames.length) return Promise.resolve(null);
      const existing = frames[seqIdx];
      if (existing?.promise) return existing.promise;

      const actualFrame = FRAME_INDICES[seqIdx];
      const targetSize = getTargetBitmapSize(seqIdx);
      const entry: FrameEntry = {
        drawable: null,
        width: targetSize.w,
        height: targetSize.h,
        ready: false,
        isBitmap: false,
      };

      const loadViaImageElement = (resolve: (val: FrameEntry | null) => void) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (cancelled) {
            resolve(null);
            return;
          }
          entry.drawable = img;
          entry.width = img.naturalWidth || targetSize.w;
          entry.height = img.naturalHeight || targetSize.h;
          entry.ready = true;
          entry.isBitmap = false;
          resolve(entry);
        };
        img.onerror = () => resolve(null);
        img.src = frameSrc(actualFrame);
      };

      if (canCreateBitmap && typeof window.fetch === "function") {
        entry.promise = window
          .fetch(frameSrc(actualFrame))
          .then((res) => (res.ok ? res.blob() : null))
          .then(async (blob) => {
            if (!blob || cancelled) return null;
            try {
              const bmp = await window.createImageBitmap(blob, {
                resizeWidth: targetSize.w,
                resizeHeight: targetSize.h,
                resizeQuality: "medium",
              });
              if (cancelled) {
                bmp.close();
                return null;
              }
              entry.drawable = bmp;
              entry.width = bmp.width;
              entry.height = bmp.height;
              entry.ready = true;
              entry.isBitmap = true;
              return entry;
            } catch {
              const bmp = await window.createImageBitmap(blob);
              if (cancelled) {
                bmp.close();
                return null;
              }
              entry.drawable = bmp;
              entry.width = bmp.width;
              entry.height = bmp.height;
              entry.ready = true;
              entry.isBitmap = true;
              return entry;
            }
          })
          .catch(() => new Promise<FrameEntry | null>((res) => loadViaImageElement(res)));
      } else {
        entry.promise = new Promise<FrameEntry | null>((res) => loadViaImageElement(res));
      }

      frames[seqIdx] = entry;
      return entry.promise;
    };

    let viewportW = window.innerWidth;
    let viewportH = window.innerHeight;
    let coverRect = { dx: 0, dy: 0, dw: 960, dh: 540 };
    let trackTop = 0;
    let trackScrollable = 1;

    const updateCoverRect = (srcW: number, srcH: number) => {
      const imgRatio = srcW / Math.max(1, srcH);
      const canvasRatio = viewportW / Math.max(1, viewportH);
      let dw: number;
      let dh: number;
      if (canvasRatio > imgRatio) {
        dw = viewportW;
        dh = viewportW / imgRatio;
      } else {
        dh = viewportH;
        dw = viewportH * imgRatio;
      }
      coverRect = {
        dx: Math.round((viewportW - dw) * 0.5),
        dy: Math.round((viewportH - dh) * 0.5),
        dw: Math.round(dw),
        dh: Math.round(dh),
      };
    };

    const measureTrack = () => {
      const rect = track.getBoundingClientRect();
      trackTop = rect.top + window.scrollY;
      trackScrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    };

    const resizeCanvas = () => {
      viewportW = stage.clientWidth || window.innerWidth;
      viewportH = stage.clientHeight || window.innerHeight;
      canvas.width = viewportW;
      canvas.height = viewportH;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
      updateCoverRect(1920, 1080);
      measureTrack();
    };

    const resolveReadyEntry = (index: number): FrameEntry | null => {
      const exact = frames[index];
      if (exact?.ready && exact.drawable) return exact;
      for (let off = 1; off < 32; off++) {
        const prev = frames[index - off];
        if (prev?.ready && prev.drawable) return prev;
        const next = frames[index + off];
        if (next?.ready && next.drawable) return next;
      }
      return null;
    };

    const drawSmoothFrame = (
      exactFrame: number,
      zoomScale = 1,
      doorCX = 0,
      doorCY = 0
    ) => {
      const maxIdx = frames.length - 1;
      const frameIdx = Math.round(Math.max(0, Math.min(maxIdx, exactFrame)));
      const entry = resolveReadyEntry(frameIdx);
      if (!entry?.drawable) return;

      ctx.globalAlpha = 1;
      if (zoomScale <= 1.0005) {
        ctx.drawImage(entry.drawable, coverRect.dx, coverRect.dy, coverRect.dw, coverRect.dh);
        return;
      }

      // Native sub-rectangle crop zoom directly from 2.5K/HD bitmap (zero CSS scale or double-frame ghosting)
      const zDx = doorCX + (coverRect.dx - doorCX) * zoomScale;
      const zDy = doorCY + (coverRect.dy - doorCY) * zoomScale;
      const zDw = coverRect.dw * zoomScale;
      const zDh = coverRect.dh * zoomScale;

      const vx0 = Math.max(0, zDx);
      const vy0 = Math.max(0, zDy);
      const vx1 = Math.min(viewportW, zDx + zDw);
      const vy1 = Math.min(viewportH, zDy + zDh);
      if (vx1 <= vx0 || vy1 <= vy0) return;

      const srcW = entry.width || 1920;
      const srcH = entry.height || 1080;
      const sx = ((vx0 - zDx) / zDw) * srcW;
      const sy = ((vy0 - zDy) / zDh) * srcH;
      const sw = ((vx1 - vx0) / zDw) * srcW;
      const sh = ((vy1 - vy0) / zDh) * srcH;

      if (vx0 > 0.5 || vy0 > 0.5 || vx1 < viewportW - 0.5 || vy1 < viewportH - 0.5) {
        ctx.fillStyle = "#0b0704";
        ctx.fillRect(0, 0, viewportW, viewportH);
      }
      ctx.drawImage(entry.drawable, sx, sy, sw, sh, vx0, vy0, vx1 - vx0, vy1 - vy0);
    };

    let currentProgress = 0;
    let lastFrameIdx = -1;
    let lastDrawnZoom = -1;
    let lastRenderedP = -1;
    let rafId: number | null = null;

    const computeScrollTarget = () => {
      const y = window.scrollY - trackTop;
      return Math.max(0, Math.min(1, y / trackScrollable));
    };

    const renderAtProgress = (p: number, forceDraw = false) => {
      if (!forceDraw && Math.abs(p - lastRenderedP) < 0.00005) return;
      lastRenderedP = p;

      const {
        heroEnd,
        approachEnd,
        portalZoomStart,
        portalFadeStart,
        portalFadeEnd,
        portalZoomEnd,
      } = ENTRANCE_CONFIG;

      // 1. Frame progression (0% -> 56%: crisp stone corridor & vilakku frames with zero premature overlay)
      const tFrame = clamp01(p / approachEnd);
      const exactFrame = tFrame * (frames.length - 1);
      const frameIdx = Math.round(exactFrame);

      // 2. Exact pixel doorway rectangle inside coverRect
      const W = viewportW;
      const H = viewportH;
      const doorW = coverRect.dw * DOORWAY_RECT.pctW;
      const doorH = coverRect.dh * DOORWAY_RECT.pctH;
      const doorCX = coverRect.dx + coverRect.dw * DOORWAY_RECT.centerX;
      const doorCY = coverRect.dy + coverRect.dh * DOORWAY_RECT.centerY;

      // 3. Continuous zoom through the doorway (54% -> 96%) bringing live site out with zero stop/pause
      const tPortal = easeInOutQuad(seg(p, portalZoomStart, portalZoomEnd));
      const maxScale = Math.max(W / Math.max(1, doorW), H / Math.max(1, doorH)) * 1.06;
      const gScale = Math.pow(maxScale, tPortal);

      const zoomChanged = Math.abs(gScale - lastDrawnZoom) > 0.0005;
      if (forceDraw || frameIdx !== lastFrameIdx || zoomChanged) {
        drawSmoothFrame(frameIdx, gScale, doorCX, doorCY);
        lastFrameIdx = frameIdx;
        lastDrawnZoom = gScale;
      }

      // Disable header backdrop blur strictly while intro canvas fills the top viewport
      const introActive = p < 0.96;
      if (introActive) {
        document.documentElement.setAttribute("data-mm-intro", "active");
      } else {
        document.documentElement.removeAttribute("data-mm-intro");
      }

      // Fade outer stone walls cleanly near full doorway expansion without CSS scale blur
      canvas.style.opacity = lerp(1, 0, easeInOutCubic(seg(p, 0.8, 0.95))).toFixed(3);

      // Compositor-only GPU doorway clip-path + transform (keep visibility hidden during 0%..54% so zero hero repaint happens behind canvas)
      const portalFrame = portalFrameRef.current;
      const portalSite = portalSiteRef.current;
      if (portalFrame && portalSite) {
        const portalOpacity = easeInOutCubic(seg(p, portalFadeStart, portalFadeEnd));
        if (portalOpacity <= 0.002) {
          portalFrame.style.visibility = "hidden";
          portalFrame.style.opacity = "0";
          if (portalInteractiveRef.current) {
            portalInteractiveRef.current = false;
            setPortalInteractive(false);
          }
        } else {
          portalFrame.style.visibility = "visible";
          const curW = Math.min(W, doorW * gScale);
          const curH = Math.min(H, doorH * gScale);
          const cx = curW >= W - 0.5 ? W * 0.5 : doorCX;
          const cy = curH >= H - 0.5 ? H * 0.5 : doorCY;
          const radius = lerp(4, 0, clamp01(tPortal / 0.45));

          const insetTop = Math.max(0, cy - curH * 0.5);
          const insetBottom = Math.max(0, H - (cy + curH * 0.5));
          const insetLeft = Math.max(0, cx - curW * 0.5);
          const insetRight = Math.max(0, W - (cx + curW * 0.5));

          portalFrame.style.clipPath = `inset(${insetTop.toFixed(1)}px ${insetRight.toFixed(1)}px ${insetBottom.toFixed(1)}px ${insetLeft.toFixed(1)}px round ${radius.toFixed(1)}px)`;
          portalFrame.style.opacity = portalOpacity.toFixed(3);

          const fitScale = Math.min(1, Math.max(curW / Math.max(1, W), curH / Math.max(1, H)));
          const tx = cx - W * 0.5;
          const ty = cy - H * 0.5;
          portalSite.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${fitScale.toFixed(4)})`;

          const nowInteractive = p >= 0.72;
          if (nowInteractive !== portalInteractiveRef.current) {
            portalInteractiveRef.current = nowInteractive;
            setPortalInteractive(nowInteractive);
          }
        }
      }

      // 4. Opening title overlay (visible at 0% -> 8%, fades out smoothly as you approach temple)
      if (heroOverlayRef.current) {
        const heroOpacity = 1 - easeOutQuad(seg(p, 0.01, heroEnd));
        heroOverlayRef.current.style.opacity = heroOpacity.toFixed(3);
        heroOverlayRef.current.style.transform = `translateY(${(-18 * (1 - heroOpacity)).toFixed(1)}px)`;
        heroOverlayRef.current.style.pointerEvents = heroOpacity > 0.1 ? "auto" : "none";
      }

      // 5. UI indicators
      if (scrollCueRef.current) {
        scrollCueRef.current.classList.toggle("is-hidden", p >= heroEnd);
      }

      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${(p * 100).toFixed(2)}%`;
      }
    };

    let targetProgress = 0;

    const syncScrollFrame = () => {
      rafId = null;
      if (cancelled) return;
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.00015) {
        currentProgress = targetProgress;
        renderAtProgress(currentProgress, false);
        return;
      }
      // Smooth damped inertia for slow, silky cinematic glide through the gopuram
      currentProgress += diff * 0.085;
      renderAtProgress(currentProgress, false);
      rafId = window.requestAnimationFrame(syncScrollFrame);
    };

    const scheduleRender = () => {
      if (cancelled) return;
      targetProgress = computeScrollTarget();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncScrollFrame);
      }
    };

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.2,
      refreshPriority: 10,
      onUpdate: (self) => {
        if (cancelled) return;
        targetProgress = self.progress;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(syncScrollFrame);
        }
      },
    });

    const onResize = () => {
      resizeCanvas();
      targetProgress = computeScrollTarget();
      currentProgress = targetProgress;
      renderAtProgress(currentProgress, true);
    };
    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("resize", onResize);

    const startPreload = async () => {
      resizeCanvas();
      const lastSeqIdx = frames.length - 1;
      await Promise.all([loadFrame(0), loadFrame(lastSeqIdx)]);
      if (cancelled) return;
      drawSmoothFrame(0, 1, 0, 0);

      const total = frames.length;
      let loaded = 2;
      let lastReportedPct = 0;
      const updatePct = (force = false) => {
        if (cancelled) return;
        const pct = Math.min(100, Math.round((loaded / total) * 100));
        if (force || pct >= lastReportedPct + 8 || pct === 100) {
          lastReportedPct = pct;
          setPreloaderPct(pct);
        }
      };
      updatePct(true);

      let started = false;
      const startLoop = () => {
        if (started || cancelled) return;
        started = true;
        currentProgress = computeScrollTarget();
        renderAtProgress(currentProgress, true);
        setPreloaderHidden(true);
      };

      const safetyTimer = window.setTimeout(startLoop, 4800);

      let cursor = 1;
      const workers = Array.from({ length: 6 }, async () => {
        while (cursor < total - 1 && !cancelled) {
          const seqIdx = cursor++;
          await loadFrame(seqIdx);
          loaded++;
          updatePct();
        }
      });

      await Promise.all(workers);
      window.clearTimeout(safetyTimer);
      updatePct(true);

      // Pre-upload all decoded ImageBitmaps to GPU texture cache while preloader covers canvas
      // so the first scroll pass never stalls on lazy D3D11/ANGLE texture uploads.
      if (!cancelled) {
        for (let s = 1; s < frames.length; s++) {
          const d = frames[s]?.drawable;
          if (d) {
            ctx.drawImage(d, 0, 0, 128, 72);
          }
        }
        drawSmoothFrame(0, 1, 0, 0);
      }

      startLoop();
    };

    startPreload();

    return () => {
      cancelled = true;
      st.kill();
      document.documentElement.removeAttribute("data-mm-intro");
      window.removeEventListener("scroll", scheduleRender);
      window.removeEventListener("resize", onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      frames.forEach((f) => {
        if (f?.isBitmap && f.drawable && "close" in f.drawable) {
          f.drawable.close();
        }
      });
    };
  }, []);

  return (
    <>
      {/* Preloader Overlay (fades away once entrance keyframes decode) */}
      <div
        className={`mm-ent-preloader ${preloaderHidden ? "is-hidden" : ""}`}
        role="status"
        aria-live="polite"
      >
        <span className="mm-ent-preloader-kicker">Chettinad Heritage Dining</span>
        <div className="mm-ent-preloader-title">Mangudi Masala</div>
        <div className="mm-ent-preloader-track">
          <div
            className="mm-ent-preloader-fill"
            style={{ width: `${preloaderPct}%` }}
          />
        </div>
        <div className="mm-ent-preloader-pct">{preloaderPct}%</div>
      </div>

      {/* Reduced-Motion Static Landing Fallback */}
      <section className="mm-ent-reduced" aria-label="Mangudi Masala Welcome">
        <img
          src={siteData.images.heroPoster.src}
          alt={siteData.images.heroPoster.alt}
          className="mm-ent-reduced-poster"
          loading="eager"
          decoding="async"
        />
        <div className="mm-ent-reduced-scrim" aria-hidden="true" />
        <div className="mm-ent-reduced-content">
          <p className="mm-ent-kicker">{siteData.home.hero.eyebrow}</p>
          <h1 className="mm-ent-hero-title">{siteData.home.hero.headline}</h1>
          <div className="mm-ent-hero-rule" aria-hidden="true" />
          <p className="mm-ent-hero-sub">From Karaikudi Courtyards to Your Table</p>
          <div className="mm-ent-cta-row mm-ent-reduced-actions">
            <Link href="/reservations" className="mm-ent-btn mm-ent-btn--gold">
              Reserve a Table
            </Link>
            <Link href="/menu" className="mm-ent-btn mm-ent-btn--outline">
              View the Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Gopuram Portal Entrance -> Reveals the Live Website Inside the Doorway */}
      <section
        ref={trackRef}
        id="introTrack"
        className="mm-ent-track"
        aria-label="Cinematic temple entrance"
      >
        <div ref={stageRef} className="mm-ent-stage">
          {/* Layer 1 (z-1): Website Portal sitting INSIDE the illuminated Gopuram doorway */}
          <div
            ref={portalFrameRef}
            className={`mm-ent-portal-frame ${portalInteractive ? "is-interactive" : ""}`}
          >
            <div ref={portalSiteRef} className="mm-ent-portal-site">
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-mm-dark text-white pt-24 md:pt-28 pb-12">
                <img
                  src={siteData.images.heroPoster.src}
                  alt={siteData.images.heroPoster.alt}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-80"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-b from-mm-dark/70 via-mm-dark/25 to-mm-dark/90"
                  aria-hidden="true"
                />

                <div className="relative z-10 mx-auto my-auto max-w-[1140px] px-[var(--gutter-x)] text-center">
                  <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-mm-brass md:text-xs">
                    {siteData.home.hero.eyebrow}
                  </p>
                  <h2 className="font-display text-[clamp(34px,6vw,88px)] font-normal uppercase leading-[0.94] tracking-[0.02em] text-white">
                    {siteData.home.hero.headline}
                  </h2>
                  <p className="mt-4 font-script text-[clamp(22px,2.8vw,38px)] text-mm-brass">
                    From Karaikudi Courtyards to Your Table
                  </p>
                  <div className="mm-ent-cta-row mt-7">
                    <Link href="/reservations" className="mm-ent-btn mm-ent-btn--gold">
                      Reserve a Table
                    </Link>
                    <Link href="/menu" className="mm-ent-btn mm-ent-btn--outline">
                      View the Menu
                    </Link>
                  </div>
                </div>

                {/* Bottom hint previewing the next Home Page chapter */}
                <div className="relative z-10 text-center text-[10px] uppercase tracking-[0.26em] text-mm-paper/70">
                  Scroll to explore &darr;
                </div>
              </div>
            </div>
          </div>

          {/* Layer 2 (z-4): Temple Gopuram & Stone Corridor Canvas zooming outward around the doorway */}
          <canvas ref={canvasRef} className="mm-ent-canvas" />
          <div className="mm-ent-vignette" aria-hidden="true" />

          {/* Opening Aerial Title (0% -> 8%) */}
          <div ref={heroOverlayRef} className="mm-ent-panel is-active">
            <p className="mm-ent-kicker">Chettinad Heritage Dining</p>
            <h1 className="mm-ent-hero-title">Mangudi Masala</h1>
            <div className="mm-ent-hero-rule" aria-hidden="true" />
            <p className="mm-ent-hero-sub">From Karaikudi Courtyards to Your Table</p>
          </div>

          <div ref={scrollCueRef} className="mm-ent-cue" aria-hidden="true">
            <span className="mm-ent-cue-label">Scroll to enter</span>
            <span className="mm-ent-cue-line" />
          </div>

          <div className="mm-ent-progress" aria-hidden="true">
            <div ref={progressFillRef} className="mm-ent-progress-fill" />
          </div>
        </div>
      </section>
    </>
  );
}
