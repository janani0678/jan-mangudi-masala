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
  const sectionRef = useRef<HTMLElement>(null);
  const cardLeftRef = useRef<HTMLElement>(null);
  const cardCenterRef = useRef<HTMLElement>(null);
  const cardRightRef = useRef<HTMLElement>(null);
  const cardLeftImgRef = useRef<HTMLImageElement>(null);
  const cardRightImgRef = useRef<HTMLImageElement>(null);
  const cardLeftMetaRef = useRef<HTMLDivElement>(null);
  const cardRightMetaRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const ritual = siteData.home.featureRitual;
  const steps = ritual.steps;

  const applyRoll = useCallback((p: number) => {
    const leftCard = cardLeftRef.current;
    const centerCard = cardCenterRef.current;
    const rightCard = cardRightRef.current;
    if (!leftCard || !centerCard || !rightCard) return;

    const isMobile = window.innerWidth <= 768;
    const tRoll = clamp01(p);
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

    // Spin circular spice/halwa discs like wheels while keeping labels crisp & upright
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
      // Mobile stacked layout: keep center coffee card steady and roll circular left & right cards
      // out from behind it into top and bottom slots.
      const centerStartY = leftCard.offsetTop - centerCard.offsetTop;
      const rightStartY = leftCard.offsetTop + 18 - rightCard.offsetTop;

      const cY = lerp(centerStartY, 0, easeInOutQuad(clamp01(tRoll / 0.85)));
      centerCard.style.transform = `translate3d(0, ${cY.toFixed(1)}px, 0)`;

      const lArcX = -68 * hopPrimary;
      const lY = lerp(18, 0, tMove) - 24 * hopPrimary - 10 * hopBounce;

      const rArcX = 68 * hopPrimary;
      const rY = lerp(rightStartY, 0, tMove) - 10 * hopBounce;

      leftCard.style.transform = `translate3d(${lArcX.toFixed(1)}px, ${lY.toFixed(1)}px, 0) scale(${sideScale.toFixed(3)})`;
      rightCard.style.transform = `translate3d(${rArcX.toFixed(1)}px, ${rY.toFixed(1)}px, 0) scale(${sideScale.toFixed(3)})`;
    }
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        applyRoll(1);
        return;
      }

      applyRoll(0);

      const trigger = ScrollTrigger.create({
        id: "mmFilterKaapiRoll",
        trigger: section,
        start: "top 8%",
        end: () => `+=${Math.round(window.innerHeight * 0.72)}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyRoll(self.progress),
        onRefresh: (self) => applyRoll(self.progress),
      });
      triggerRef.current = trigger;

      const onResize = () => applyRoll(trigger.progress);
      window.addEventListener("resize", onResize, { passive: true });
      window.requestAnimationFrame(() => applyRoll(trigger.progress));

      return () => {
        window.removeEventListener("resize", onResize);
        trigger.kill();
        triggerRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [applyRoll] }
  );

  return (
    <section
      ref={sectionRef}
      id="mmFilterKaapi"
      className="mm-kaapi-editorial-stage"
      aria-label="Filter Kaapi — An Afternoon Ritual"
    >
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
    </section>
  );
}
