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
  const cardRightRef = useRef<HTMLElement>(null);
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
    // Mobile  (1920x4242): bbox (354, 1938, 1560, 3720) -> 62.81% x 42.01%, center (49.84%, 66.69%)
    const rectPctW = 0.6281;
    const rectPctH = isMobile ? 0.4201 : 0.1992;
    const centerX = 0.4984;
    const centerY = isMobile ? 0.6669 : 0.7305;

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

    // Single unified editorial stage fills the cutout edge-to-edge on both desktop (horizontal hole)
    // and mobile (vertical hole), settles smoothly to scale(1), then pans vertically down to footer copy.
    editorialStage.style.width = `${W}px`;
    editorialStage.style.opacity = "1";
    const contentH = editorialStage.offsetHeight || H * 1.22;
    const extraScroll = Math.max(0, contentH - H);
    const fillScale = Math.min(1.0, Math.max(curW / W, curH / contentH));
    const sc = lerp(fillScale, 1.0, easeInOutQuad(seg(p, 0.35, 0.56)));
    const panTopY = Math.max(0, (contentH * sc - curH) * 0.5);
    const tPan = easeInOutQuad(seg(p, 0.58, 1.0));
    const panY = lerp(panTopY, -extraScroll * 0.5, tPan);
    editorialStage.style.transform = `translateY(${panY.toFixed(2)}px) scale(${sc.toFixed(4)})`;

    if (cardLeftRef.current && cardRightRef.current) {
      if (!isMobile) {
        const tTilt = easeOutQuad(seg(p, 0.45, 0.9));
        const deg = lerp(2.4, 0, tTilt);
        const yOff = lerp(16, 0, tTilt);
        cardLeftRef.current.style.transform = `rotate(${(-deg).toFixed(2)}deg) translateY(${yOff.toFixed(2)}px)`;
        cardRightRef.current.style.transform = `rotate(${deg.toFixed(2)}deg) translateY(${yOff.toFixed(2)}px)`;
      } else {
        cardLeftRef.current.style.transform = "none";
        cardRightRef.current.style.transform = "none";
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
                    key === "left" ? cardLeftRef : key === "right" ? cardRightRef : undefined;
                  return (
                    <article
                      key={key}
                      ref={ref}
                      className={`mm-kaapi-card mm-kaapi-card--${variant} ${
                        key !== "center" ? `mm-kaapi-card--${key}` : ""
                      }`}
                    >
                      <div className="mm-kaapi-card-frame">
                        <img src={image.src} alt={image.alt} />
                      </div>
                      <div className="mm-kaapi-card-meta">
                        <div className="mm-kaapi-card-num">{step.number}</div>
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
