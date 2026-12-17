"use client";

import { useEffect, useRef } from "react";

interface MilaguParticle {
  col: number;
  row: number;
  size: number;
  startX: number;
  targetX: number;
  targetY: number;
  arcX: number;
  rotStart: number;
  rotSpin: number;
  delay: number;
  span: number;
}

// Seeded PRNG (Mulberry32) for deterministic milagu (peppercorn) scatter
function createRng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function SpiceFooterSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!wrapper || !canvas || !video) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Offscreen keying buffer + persistent double-buffer to prevent seek flicker
    const keyCanvas = document.createElement("canvas");
    const keyW = 640;
    const keyH = 360;
    keyCanvas.width = keyW;
    keyCanvas.height = keyH;
    const keyCtx = keyCanvas.getContext("2d", { willReadFrequently: true });

    const cachedFrameCanvas = document.createElement("canvas");
    cachedFrameCanvas.width = keyW;
    cachedFrameCanvas.height = keyH;
    const cachedCtx = cachedFrameCanvas.getContext("2d");
    let hasCachedFrame = false;

    const atlas = new Image();
    atlas.src = "/images/spice-atlas.png";
    let atlasReady = false;
    atlas.onload = () => {
      atlasReady = true;
      scheduleDraw();
    };

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let milaguParticles: MilaguParticle[] = [];
    let rafId: number | null = null;
    let lastSeekTime = -1;
    let pendingSeekTime: number | null = null;

    const buildMilagu = () => {
      const rng = createRng(19240901);
      const isMobile = width < 768;
      const count = isMobile ? 95 : 175;
      const sizeScale = isMobile ? 0.78 : 1;
      const spoonTopY = height - Math.min(height * 0.24, isMobile ? 120 : 195);

      const list: MilaguParticle[] = [];
      for (let i = 0; i < count; i++) {
        // Heavily favor black milagu (col 1, row 1) + some green (col 0, row 1) & pink (col 2, row 1)
        const pick = rng();
        const col = pick < 0.68 ? 1 : pick < 0.88 ? 0 : 2;
        const heightBias = Math.pow(rng(), 1.3);
        const startX = (0.1 + rng() * 0.82) * width;
        const targetX = Math.max(
          16,
          Math.min(width - 16, startX + (rng() - 0.5) * width * 0.28)
        );
        const targetY = spoonTopY - heightBias * (spoonTopY - 28);

        list.push({
          col,
          row: 1,
          size: (12 + rng() * 9) * sizeScale,
          startX,
          targetX,
          targetY,
          arcX: (rng() - 0.5) * 46,
          rotStart: rng() * Math.PI * 2,
          rotSpin: (rng() - 0.5) * Math.PI * 2,
          delay: 0.08 + heightBias * 0.42 + rng() * 0.14,
          span: 0.28 + rng() * 0.24,
        });
      }
      milaguParticles = list;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMilagu();
      scheduleDraw();
    };

    const getScrollProgress = () => {
      if (prefersReduced) return 0.65;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      return scrolled / scrollable;
    };

    const captureKeyedFrame = () => {
      if (!keyCtx || !cachedCtx || video.seeking || video.readyState < 2) return;
      keyCtx.drawImage(video, 0, 0, keyW, keyH);
      const imgData = keyCtx.getImageData(0, 0, keyW, keyH);
      const data = imgData.data;

      // Key out dark slate/black background while preserving rich spices, powder haze, and spoons
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const mx = r > g ? (r > b ? r : b) : g > b ? g : b;
        const mn = r < g ? (r < b ? r : b) : g < b ? g : b;
        const lum = (r + g + b) / 3;
        const sat = mx - mn;

        if (lum < 64 && sat < 24) {
          if (lum <= 34) {
            data[i + 3] = 0;
          } else {
            data[i + 3] = Math.round(((lum - 34) / 30) * 255);
          }
        }
      }
      keyCtx.putImageData(imgData, 0, 0);
      cachedCtx.clearRect(0, 0, keyW, keyH);
      cachedCtx.drawImage(keyCanvas, 0, 0);
      hasCachedFrame = true;
    };

    const drawKeyedVideoFrame = () => {
      if (!hasCachedFrame) {
        captureKeyedFrame();
      }
      if (!hasCachedFrame) return;

      // Cover-fit cached keyed frame onto full-screen #f4efe6 canvas
      const scale = Math.max(width / keyW, height / keyH);
      const dw = keyW * scale;
      const dh = keyH * scale;
      const dx = (width - dw) / 2;
      const dy = height - dh;
      ctx.drawImage(cachedFrameCanvas, dx, dy, dw, dh);
    };

    const requestVideoSeek = (targetTime: number) => {
      if (Math.abs(targetTime - lastSeekTime) <= 0.015) return;
      if (video.seeking) {
        pendingSeekTime = targetTime;
        return;
      }
      lastSeekTime = targetTime;
      pendingSeekTime = null;
      video.currentTime = targetTime;
    };

    const draw = () => {
      rafId = null;
      const p = getScrollProgress();

      // Scrub MP4 keyframes by scroll progress (queued cleanly so seeking never flickers)
      if (video.duration && Number.isFinite(video.duration)) {
        const targetTime = Math.min(
          video.duration - 0.04,
          Math.max(0, p * (video.duration * 0.92))
        );
        requestVideoSeek(targetTime);
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Keyed MP4 spice explosion keyframes on transparent #f4efe6 background
      drawKeyedVideoFrame();

      // 2. Extra natural black/green/pink milagu (peppercorns) rising from the spoons
      if (!atlasReady) return;
      const cellW = atlas.naturalWidth / 4;
      const cellH = atlas.naturalHeight / 3;
      const isMobile = width < 768;
      const spoonTopY = height - Math.min(height * 0.24, isMobile ? 120 : 195);

      for (let i = 0; i < milaguParticles.length; i++) {
        const pt = milaguParticles[i];
        const rawT = (p - pt.delay) / pt.span;
        if (rawT <= 0) continue;
        const t = Math.min(1, rawT);
        const e = easeOutCubic(t);

        const x =
          pt.startX +
          (pt.targetX - pt.startX) * e +
          Math.sin(e * Math.PI) * pt.arcX;
        const y = spoonTopY + (pt.targetY - spoonTopY) * e;
        const rot = pt.rotStart + pt.rotSpin * e;
        const alpha = Math.min(1, t * 3);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.shadowColor = "rgba(35, 18, 10, 0.28)";
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 3;

        const half = pt.size / 2;
        ctx.drawImage(
          atlas,
          pt.col * cellW,
          pt.row * cellH,
          cellW,
          cellH,
          -half,
          -half,
          pt.size,
          pt.size
        );
        ctx.restore();
      }
    };

    const scheduleDraw = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(draw);
    };

    const onVideoLoaded = () => {
      captureKeyedFrame();
      scheduleDraw();
    };
    const onVideoSeeked = () => {
      captureKeyedFrame();
      scheduleDraw();
      if (pendingSeekTime !== null) {
        const nextTime = pendingSeekTime;
        pendingSeekTime = null;
        requestVideoSeek(nextTime);
      }
    };

    video.addEventListener("loadeddata", onVideoLoaded);
    video.addEventListener("seeked", onVideoSeeked);

    resize();
    window.addEventListener("scroll", scheduleDraw, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      video.removeEventListener("loadeddata", onVideoLoaded);
      video.removeEventListener("seeked", onVideoSeeked);
      window.removeEventListener("scroll", scheduleDraw);
      window.removeEventListener("resize", resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={wrapperRef}
      aria-label="Chettinad Spice Craft"
      className="relative bg-[#f4efe6] h-[360vh] motion-reduce:h-screen"
    >
      {/* Hidden scroll-scrubbed MP4 keyframe source */}
      <video
        ref={videoRef}
        src="/videos/spice-spread.mp4"
        muted
        playsInline
        preload="auto"
        className="hidden"
      />

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Keyed MP4 Keyframes + Milagu Scatter Canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {/* Row of Wooden Spoons anchored along the Bottom Edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
          <img
            src="/images/spices-spoons-bottom.png"
            alt="Wooden spoons filled with saffron, chili, turmeric, peppercorns, star anise, cardamom, and fenugreek"
            className="h-[22vh] min-h-[120px] max-h-[260px] w-full object-cover object-top select-none"
          />
        </div>

        {/* Soft Gradient Merge into the Dark Brown Footer (#3b2314) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[14vh] bg-[linear-gradient(to_bottom,transparent_0%,rgba(59,35,20,0.62)_58%,#3b2314_100%)]"
        />
      </div>
    </section>
  );
}
