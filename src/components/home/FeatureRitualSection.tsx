"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeInOutQuad = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeOutQuad = (t: number) => 1 - Math.pow(1 - t, 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const CARD_SLOTS = [
  { key: "left", variant: "side", image: siteData.images.ritualLeft, stepIndex: 0 },
  { key: "center", variant: "center", image: siteData.images.ritualCenter, stepIndex: 1 },
  { key: "right", variant: "side", image: siteData.images.ritualRight, stepIndex: 2 },
] as const;

export function FeatureRitualSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const expandFrameRef = useRef<HTMLDivElement>(null);
  const archWrapRef = useRef<HTMLDivElement>(null);
  const editorialStageRef = useRef<HTMLDivElement>(null);
  const cardLeftRef = useRef<HTMLElement>(null);
  const cardCenterRef = useRef<HTMLElement>(null);
  const cardRightRef = useRef<HTMLElement>(null);
  const cardLeftImgRef = useRef<HTMLImageElement>(null);
  const cardRightImgRef = useRef<HTMLImageElement>(null);
  const cardLeftMetaRef = useRef<HTMLDivElement>(null);
  const cardRightMetaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const ritual = siteData.home.featureRitual;
  const steps = ritual.steps;

  const applyProgress = useCallback((p: number) => {
    const stage = stageRef.current;
    const expandFrame = expandFrameRef.current;
    const archWrap = archWrapRef.current;
    const editorialStage = editorialStageRef.current;
    if (!stage || !expandFrame || !archWrap || !editorialStage) return;

    const W = stage.clientWidth || window.innerWidth;
    const H = stage.clientHeight || window.innerHeight;
    const isMobile = window.innerWidth <= 768;

    const aW = archWrap.offsetWidth;
    const aH = archWrap.offsetHeight;
    if (!aW || !aH) return;

    // Exact sanctuary cutout coordinates:
    // Desktop (1920x3072): bbox (354, 1938, 1560, 2550) -> 62.81% x 19.92%, center (49.84%, 73.05%)
    // Mobile  (1920x3852): bbox (478, 1938, 1436, 3330) -> 49.90% x 36.14%, center (49.84%, 68.38%)
    const rectPctW = isMobile ? 0.499 : 0.6281;
    const rectPctH = isMobile ? 0.3614 : 0.1992;
    const centerX = 0.4984;
    const centerY = isMobile ? 0.6838 : 0.7305;

    const rectW = aW * rectPctW;
    const rectH = aH * rectPctH;
    const holeCX = W / 2 + aW * (centerX - 0.5);
    const holeCY = H / 2 + aH * (centerY - 0.5);

    // Phase 1 (0.00 -> 0.52): Lock expanding portal to the sanctuary cutout until full viewport
    const tPortal = easeInOutQuad(seg(p, 0.0, 0.52));
    const maxScale = Math.max(W / rectW, H / rectH) * 1.08;
    const gScale = Math.pow(maxScale, tPortal);

    const curW = Math.min(W, rectW * gScale);
    const curH = Math.min(H, rectH * gScale);
    expandFrame.style.width = `${curW.toFixed(1)}px`;
    expandFrame.style.height = `${curH.toFixed(1)}px`;
    expandFrame.style.left = `${(curW >= W - 0.5 ? W / 2 : holeCX).toFixed(1)}px`;
    expandFrame.style.top = `${(curH >= H - 0.5 ? H / 2 : holeCY).toFixed(1)}px`;
    expandFrame.style.borderRadius = "0px";

    // Fade out stone archway before its zoomed lintel overlaps the Filter Kaapi header
    archWrap.style.transform = `scale(${gScale.toFixed(4)})`;
    archWrap.style.opacity = lerp(
      1,
      0,
      easeOutQuad(seg(p, isMobile ? 0.24 : 0.28, isMobile ? 0.44 : 0.48))
    ).toFixed(3);

    // Single unified editorial stage fills the cutout edge-to-edge on both desktop and mobile,
    // settles cleanly to scale(1), then pans vertically down to footer copy.
    editorialStage.style.width = `${W}px`;
    editorialStage.style.opacity = "1";
    const contentH = editorialStage.offsetHeight || H * 1.22;
    const extraScroll = Math.max(0, contentH - H);
    const fillScale = Math.min(1.0, Math.max(curW / W, curH / contentH));
    const sc = lerp(fillScale, 1.0, easeInOutQuad(seg(p, 0.35, 0.56)));
    const headerClearance = isMobile ? lerp(0, 56, easeInOutQuad(seg(p, 0.35, 0.56))) : 0;
    const panTopY = Math.max(0, (contentH * sc - curH) * 0.5) + headerClearance;
    const tPan = easeInOutQuad(seg(p, 0.58, 1.0));
    const panY = lerp(panTopY, -extraScroll * 0.5, tPan);
    editorialStage.style.transform = `translateY(${panY.toFixed(2)}px) scale(${sc.toFixed(4)})`;

    // Phase 2 (0.52 -> 0.88): Circular left & right medallions start stacked behind center coffee card,
    // then roll down/outward 360deg into their left and right positions with a light landing bounce.
    const leftCard = cardLeftRef.current;
    const centerCard = cardCenterRef.current;
    const rightCard = cardRightRef.current;
    if (leftCard && centerCard && rightCard) {
      const tRoll = seg(p, 0.52, 0.88);
      const tMove = easeOutQuad(tRoll);
      const tScale = easeOutQuad(clamp01(tRoll / 0.72));
      const hopPrimary = Math.sin(clamp01(tRoll / 0.82) * Math.PI);
      const hopBounce = Math.sin(clamp01((tRoll - 0.82) / 0.18) * Math.PI);
      const sideScale = lerp(0.78, 1.0, tScale);
      const metaOpacity = easeOutQuad(seg(tRoll, 0.4, 0.78));
      const sideZ = tRoll < 0.35 ? "2" : "6";

      centerCard.style.zIndex = "5";
      leftCard.style.zIndex = sideZ;
      rightCard.style.zIndex = sideZ;
      if (cardLeftMetaRef.current) cardLeftMetaRef.current.style.opacity = metaOpacity.toFixed(3);
      if (cardRightMetaRef.current) cardRightMetaRef.current.style.opacity = metaOpacity.toFixed(3);

      // Spin circular spice/halwa discs like wheels while keeping metadata text crisp & upright
      if (cardLeftImgRef.current) {
        cardLeftImgRef.current.style.transform = `rotate(${(-360 * tMove).toFixed(1)}deg)`;
      }
      if (cardRightImgRef.current) {
        cardRightImgRef.current.style.transform = `rotate(${(360 * tMove).toFixed(1)}deg)`;
      }

      const leftMidX = leftCard.offsetLeft + leftCard.offsetWidth / 2;
      const centerMidX = centerCard.offsetLeft + centerCard.offsetWidth / 2;
      const rightMidX = rightCard.offsetLeft + rightCard.offsetWidth / 2;

      if (!isMobile) {
        centerCard.style.transform = "none";

        const startLeftX = centerMidX - leftMidX;
        const startRightX = centerMidX - rightMidX;
        const elevatedBehindCenterY = centerCard.offsetTop + centerCard.offsetHeight * 0.1;
        const startLeftY = elevatedBehindCenterY - leftCard.offsetTop;
        const startRightY = elevatedBehindCenterY - rightCard.offsetTop;

        const bounceY = -20 * hopBounce;
        const lx = lerp(startLeftX, 0, tMove);
        const ly = lerp(startLeftY, 0, easeInOutQuad(tRoll)) + bounceY;

        const rx = lerp(startRightX, 0, tMove);
        const ry = lerp(startRightY, 0, easeInOutQuad(tRoll)) + bounceY;

        leftCard.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) scale(${sideScale.toFixed(3)})`;
        rightCard.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) scale(${sideScale.toFixed(3)})`;
      } else {
        // Mobile stacked layout: keep center coffee card framed at top inside the vertical gopuram,
        // then roll circular left & right cards down/outward into top & bottom slots.
        const topSlotY = leftCard.offsetTop;
        const centerStartY = topSlotY - centerCard.offsetTop;
        const rightStartY = topSlotY + 18 - rightCard.offsetTop;

        const cY = lerp(centerStartY, 0, easeInOutQuad(clamp01(tRoll / 0.85)));
        centerCard.style.transform = `translate3d(0, ${cY.toFixed(1)}px, 0)`;

        const lArcX = -68 * hopPrimary;
        const lY = lerp(18, 0, tMove) - 24 * hopPrimary - 10 * hopBounce;

        const rArcX = 68 * hopPrimary;
        const rY = lerp(rightStartY, 0, tMove) - 10 * hopBounce;

        leftCard.style.transform = `translate3d(${lArcX.toFixed(1)}px, ${lY.toFixed(1)}px, 0) scale(${sideScale.toFixed(3)})`;
        rightCard.style.transform = `translate3d(${rArcX.toFixed(1)}px, ${rY.toFixed(1)}px, 0) scale(${sideScale.toFixed(3)})`;
      }
    }

    if (scrollCueRef.current) {
      const tCue = easeOutQuad(seg(p, 0.0, 0.16));
      scrollCueRef.current.style.opacity = lerp(1, 0, tCue).toFixed(3);
      scrollCueRef.current.style.transform = `translate(-50%, ${lerp(0, 8, tCue).toFixed(2)}px)`;
    }
  }, []);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      applyProgress(0);

      const trigger = ScrollTrigger.create({
        id: "mmFilterKaapi",
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.12,
        invalidateOnRefresh: true,
        refreshPriority: 3,
        onUpdate: (self) => applyProgress(self.progress),
        onRefresh: (self) => applyProgress(self.progress),
      });
      triggerRef.current = trigger;

      const onResize = () => {
        applyProgress(trigger.progress);
      };
      window.addEventListener("resize", onResize, { passive: true });
      window.requestAnimationFrame(() => applyProgress(trigger.progress));

      return () => {
        window.removeEventListener("resize", onResize);
        trigger.kill();
        triggerRef.current = null;
      };
    },
    { scope: trackRef, dependencies: [applyProgress] }
  );

  return (
    <div ref={trackRef} id="mmFilterKaapi" className="mm-kaapi-track">
      <section
        ref={stageRef}
        className="mm-kaapi-stage"
        aria-label="Filter Kaapi — An Afternoon Ritual"
      >
        <div ref={expandFrameRef} className="mm-kaapi-expand-frame">
          <div ref={editorialStageRef} className="mm-kaapi-editorial-stage">
            <svg
              className="mm-kaapi-corner-arc mm-kaapi-corner-arc--tl"
              viewBox="0 0 160 160"
              fill="none"
              aria-hidden="true"
            >
              <path d="M0 10 C60 15, 110 60, 125 125" stroke="rgb(var(--mm-brass))" strokeWidth="1" />
              <path d="M35 0 C50 35, 45 75, 25 110" stroke="rgb(var(--mm-brass))" strokeWidth="0.8" />
              <circle cx="125" cy="125" r="3" fill="rgb(var(--mm-brass))" />
            </svg>
            <svg
              className="mm-kaapi-corner-arc mm-kaapi-corner-arc--br"
              viewBox="0 0 160 160"
              fill="none"
              aria-hidden="true"
            >
              <path d="M0 10 C60 15, 110 60, 125 125" stroke="rgb(var(--mm-brass))" strokeWidth="1" />
              <path d="M35 0 C50 35, 45 75, 25 110" stroke="rgb(var(--mm-brass))" strokeWidth="0.8" />
              <circle cx="125" cy="125" r="3" fill="rgb(var(--mm-brass))" />
            </svg>

            <div className="mm-kaapi-editorial-inner">
              <div className="mm-kaapi-header">
                <p className="mm-kaapi-eyebrow">{ritual.eyebrow}</p>
                <h2 className="mm-kaapi-title">{ritual.title}</h2>
                <p className="mm-kaapi-script">{ritual.script}</p>
                <div className="mm-kaapi-divider" aria-hidden="true">
                  <span className="mm-kaapi-divider-line" />
                  <span className="mm-kaapi-divider-diamond" />
                  <span className="mm-kaapi-divider-line" />
                </div>
              </div>

              <div className="mm-kaapi-triptych">
                {CARD_SLOTS.map(({ key, variant, image, stepIndex }) => {
                  const step = steps[stepIndex];
                  const ref =
                    key === "left"
                      ? cardLeftRef
                      : key === "right"
                        ? cardRightRef
                        : cardCenterRef;
                  const imgRef =
                    key === "left"
                      ? cardLeftImgRef
                      : key === "right"
                        ? cardRightImgRef
                        : undefined;
                  const metaRef =
                    key === "left"
                      ? cardLeftMetaRef
                      : key === "right"
                        ? cardRightMetaRef
                        : undefined;
                  return (
                    <article
                      key={key}
                      ref={ref}
                      className={`mm-kaapi-card mm-kaapi-card--${variant} ${
                        key !== "center" ? `mm-kaapi-card--${key}` : ""
                      }`}
                    >
                      <div className="mm-kaapi-card-frame">
                        <img ref={imgRef} src={image.src} alt={image.alt} />
                      </div>
                      <div ref={metaRef} className="mm-kaapi-card-meta">
                        <h3 className="mm-kaapi-card-title">{step.label}</h3>
                        <p className="mm-kaapi-card-desc">{step.caption}</p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <p className="mm-kaapi-footer-copy">{ritual.copy}</p>
            </div>
          </div>
        </div>

        <div ref={archWrapRef} className="mm-kaapi-arch-wrap" aria-hidden="true">
          <picture>
            <source media="(max-width: 768px)" srcSet={siteData.images.ritualArchMobile.src} />
            <img
              className="mm-kaapi-arch-img"
              src={siteData.images.ritualArch.src}
              alt={siteData.images.ritualArch.alt}
              onLoad={() => applyProgress(triggerRef.current?.progress ?? 0)}
            />
          </picture>
        </div>

        <div ref={scrollCueRef} className="mm-kaapi-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <span className="mm-kaapi-scroll-cue-line" />
        </div>
      </section>
    </div>
  );
}
