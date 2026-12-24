"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  CHAPTER_TARGETS,
  DISH_CATALOG,
  DishLeafOverlay,
  MenuBookSection,
  SPREAD_POP_DATA,
  type SpreadPopConfig,
} from "./MenuBookSection";
import "./menu-book.css";

gsap.registerPlugin(ScrollTrigger);

const ANGLES_DEG = [-90, -18, 54, 126, 198] as const;
const ROTATIONS_DEG = [-5, 6, -4, 5, -6] as const;

const INTRO_DISHES = [
  { src: "/images/menu/dish-dosa.webp", alt: "Karaikudi Ghee Roast Dosa" },
  { src: "/images/menu/dish-varuval.webp", alt: "Kozhi Milagu Varuval" },
  { src: "/images/menu/dish-biryani.webp", alt: "Seeraga Samba Mutton Biryani" },
  { src: "/images/menu/dish-idli-vada.webp", alt: "Mallipoo Idli and Medu Vada" },
  { src: "/images/menu/dish-halwa.webp", alt: "Kavuni Arisi Halwa" },
] as const;

const FLIP_INTERVALS: [number, number][] = [
  [0.255, 0.300],
  [0.375, 0.420],
  [0.495, 0.540],
  [0.615, 0.660],
  [0.735, 0.780],
  [0.855, 0.905],
];

const INTRO_END = 0.24;
const cpFromScrollProgress = (raw: number) =>
  INTRO_END + (1 - INTRO_END) * clamp01(raw);
const scrollProgressFromCp = (cp: number) =>
  clamp01((cp - INTRO_END) / (1 - INTRO_END));

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mapRange = (val: number, start: number, end: number) =>
  clamp01((val - start) / (end - start));
const easePaper = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easePower2 = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export function MenuScrollIntro() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedDishIndex, setSelectedDishIndex] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [partySize, setPartySize] = useState("4 Guests");
  const [seatingSlot, setSeatingSlot] = useState("7:30 PM (Dinner)");
  const [confirmMessage, setConfirmMessage] = useState("");

  const trackRef = useRef<HTMLElement>(null);
  const topProgressFillRef = useRef<HTMLDivElement>(null);

  // Layer A refs
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const bgLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dishRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dishFloatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const brandElRef = useRef<HTMLDivElement>(null);
  const brandTitleRef = useRef<HTMLHeadingElement>(null);
  const brandOvalRef = useRef<SVGEllipseElement>(null);
  const heroControlsRef = useRef<HTMLDivElement>(null);

  // Layer B refs
  const bookStageShellRef = useRef<HTMLDivElement>(null);
  const bookTiltPlaneRef = useRef<HTMLDivElement>(null);
  const bookAssemblyRef = useRef<HTMLDivElement>(null);
  const bookContactShadowRef = useRef<HTMLDivElement>(null);
  const bookAmbientShadowRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);

  const bookScrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const currentChapterRef = useRef(0);
  const heroRadiusRef = useRef(210);
  const heroVminRef = useRef(8);
  const touchStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const sources = [
      "/images/menu/gopuram-etching.webp",
      "/images/menu/yali-pillars.webp",
      "/images/menu/cover-courtyard.webp",
      "/images/menu/antique-cover.webp",
      "/images/menu/leather-cover.webp",
      "/images/menu/parchment-page.webp",
      "/images/menu/banana-leaf.webp",
      "/images/menu/teakwood-bg.webp",
      "/images/menu/steam-plume-a.webp",
      "/images/menu/steam-plume-b.webp",
      ...INTRO_DISHES.map((d) => d.src),
    ];
    sources.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-dish-open", selectedDishIndex !== null);
    return () => {
      document.body.classList.remove("is-dish-open");
    };
  }, [selectedDishIndex]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const openDishOnLeaf = useCallback((idx: number) => {
    setSelectedDishIndex(idx);
  }, []);

  const closeDishOnLeaf = useCallback(() => {
    setSelectedDishIndex(null);
  }, []);

  const scrollToProgress = useCallback((targetProgress: number) => {
    const st = bookScrollTriggerRef.current;
    if (!st) return;
    const rawTarget = scrollProgressFromCp(clamp01(targetProgress));
    const targetY = Math.round(st.start + (st.end - st.start) * rawTarget);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const track = trackRef.current;
      const heroLayer = heroLayerRef.current;
      const brandEl = brandElRef.current;
      const brandTitleEl = brandTitleRef.current;
      const brandOvalEl = brandOvalRef.current;
      const heroControls = heroControlsRef.current;
      const bookStageShell = bookStageShellRef.current;
      const bookTiltPlane = bookTiltPlaneRef.current;
      const bookAssembly = bookAssemblyRef.current;
      const bookContactShadow = bookContactShadowRef.current;
      const bookAmbientShadow = bookAmbientShadowRef.current;

      if (
        !track ||
        !heroLayer ||
        !brandEl ||
        !brandTitleEl ||
        !brandOvalEl ||
        !heroControls ||
        !bookStageShell ||
        !bookTiltPlane ||
        !bookAssembly ||
        !bookContactShadow ||
        !bookAmbientShadow
      ) {
        return;
      }

      let isMobileViewport = window.innerWidth <= 767;
      let heroIsHidden = false;
      let dishPopTimelines: gsap.core.Timeline[] = [];

      const applyTiltPlane = () => {
        isMobileViewport = window.innerWidth <= 767;
        bookTiltPlane.style.transform = `rotateX(${isMobileViewport ? 6 : 12}deg)`;
      };

      const computeHeroMetrics = () => {
        const cw = heroLayer.clientWidth || window.innerWidth;
        const ch = heroLayer.clientHeight || window.innerHeight - 74;
        const dishW = dishRefs.current[0]?.offsetWidth || 100;
        heroVminRef.current = Math.min(cw, ch) / 100;
        const maxSafeY = Math.max(92, ch / 2 - dishW / 2 - 18);
        const maxSafeX = Math.max(
          92,
          (cw / 2 - dishW / 2 - 10) / Math.cos((18 * Math.PI) / 180)
        );
        heroRadiusRef.current = Math.min(heroVminRef.current * 38.5, maxSafeY, maxSafeX);
        gsap.set(brandEl, { xPercent: -50, yPercent: -50, force3D: true });
      };

      const createDishPopTimeline = (
        spreadEl: Element | null,
        dishEl: HTMLElement | null,
        shadowEl: HTMLElement | null,
        glowEl: HTMLElement | null,
        config: SpreadPopConfig
      ) => {
        if (!spreadEl || !dishEl) return null;
        const leafEl = leafRefs.current[config.leafIndex] ?? null;
        const rightLeafEl = leafRefs.current[config.rightLeafIndex] ?? null;
        const medallionEl = rightLeafEl
          ? rightLeafEl.querySelector<HTMLElement>(".leaf-front .cat-medallion")
          : null;
        const steamEl = dishEl.querySelector<HTMLElement>(".dish-steam");
        const isMobile = window.innerWidth <= 767;

        const zLift = isMobile ? 25 : 45;
        const popScale = isMobile ? 1.05 : 1.08;
        const tiltX = isMobile ? 4 : 8;
        const tiltY = isMobile ? -5 : -10;
        const counterY = isMobile ? -5 : -8;
        const driftAmp = 3;

        // Clean baseline at rest: dish flat (0deg), gold circle flat & visible at opacity 0.7
        gsap.set(dishEl, {
          z: 0,
          scale: 1,
          rotationX: 0,
          rotationY: 0,
          x: 0,
          y: 0,
          opacity: 1,
          transformOrigin: "50% 50%",
          force3D: true,
        });
        if (shadowEl) {
          gsap.set(shadowEl, { scale: 0.96, opacity: 0.68, y: 0, force3D: true });
        }
        if (glowEl) {
          gsap.set(glowEl, { scale: 1, opacity: 0.7, z: 0, force3D: true });
        }
        if (steamEl) {
          gsap.set(steamEl, { opacity: 0, y: 6, scaleX: 0.94, force3D: true });
        }
        if (medallionEl) {
          gsap.set(medallionEl, {
            z: 0,
            scale: 1,
            rotationX: 0,
            rotationY: 0,
            y: 0,
            force3D: true,
          });
        }

        const getScrollSpan = () => Math.max(1, track.offsetHeight - window.innerHeight);

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: track,
            start: () => `top+=${Math.round(getScrollSpan() * scrollProgressFromCp(config.popStart))} top`,
            end: () => `top+=${Math.round(getScrollSpan() * scrollProgressFromCp(config.popEnd))} top`,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const active = self.progress > 0.015 && self.progress < 0.985;
              if (leafEl) leafEl.classList.toggle("is-pop-active", active);
            },
            onLeave: () => {
              if (leafEl) leafEl.classList.remove("is-pop-active");
            },
            onLeaveBack: () => {
              if (leafEl) leafEl.classList.remove("is-pop-active");
            },
          },
        });

        // 1. SUBTLE LIFT & 45-DEGREE PRESENTATION TILT (0.00 -> 0.28)
        tl.to(
          dishEl,
          {
            z: zLift,
            scale: popScale,
            rotationX: tiltX,
            rotationY: tiltY,
            y: counterY,
            duration: 0.28,
            ease: "power2.inOut",
            force3D: true,
          },
          0
        );

        if (shadowEl) {
          tl.to(
            shadowEl,
            {
              scale: 1.16,
              opacity: 0.36,
              y: 12,
              duration: 0.28,
              ease: "power2.inOut",
              force3D: true,
            },
            0
          );
        }

        // Flat brushed-gold circle stays at translateZ(0), brightens 0.7 -> 1 with subtle pulse
        if (glowEl) {
          tl.to(
            glowEl,
            {
              scale: 1.03,
              opacity: 1,
              duration: 0.28,
              ease: "power2.inOut",
              force3D: true,
            },
            0
          );
        }

        if (config.hot && steamEl) {
          tl.to(
            steamEl,
            {
              opacity: 0.82,
              y: -4,
              scaleX: 1.03,
              duration: 0.24,
              ease: "power2.inOut",
              force3D: true,
            },
            0.06
          );
        }

        // Mobile medallion rises smoothly and stays popped up on the page
        if (isMobile && medallionEl) {
          tl.to(
            medallionEl,
            {
              z: 65,
              scale: 1.28,
              rotationX: 8,
              rotationY: -8,
              rotation: 8,
              y: -14,
              boxShadow: "0 24px 38px rgba(42,24,16,0.42), 0 0 18px rgba(181,137,61,0.35)",
              duration: 0.35,
              ease: "sine.out",
              force3D: true,
            },
            0
          );
        }

        // 2. HOVER AT PEAK WITH TINY FLOAT (+-3px) & SUBTLE GOLD PULSE (0.28 -> 0.72)
        tl.to(
          dishEl,
          {
            y: counterY - driftAmp,
            duration: 0.22,
            ease: "power2.inOut",
            force3D: true,
          },
          0.28
        ).to(
          dishEl,
          {
            y: counterY + driftAmp,
            duration: 0.22,
            ease: "power2.inOut",
            force3D: true,
          },
          0.50
        );

        if (shadowEl) {
          tl.to(
            shadowEl,
            { scale: 1.2, opacity: 0.32, y: 14, duration: 0.22, ease: "power2.inOut" },
            0.28
          ).to(
            shadowEl,
            { scale: 1.14, opacity: 0.38, y: 11, duration: 0.22, ease: "power2.inOut" },
            0.50
          );
        }

        if (glowEl) {
          tl.to(
            glowEl,
            { scale: 1.045, opacity: 1, duration: 0.22, ease: "power2.inOut" },
            0.28
          ).to(
            glowEl,
            { scale: 1.01, opacity: 0.92, duration: 0.22, ease: "power2.inOut" },
            0.50
          );
        }

        if (config.hot && steamEl) {
          tl.to(
            steamEl,
            { y: -14, opacity: 0.68, scaleX: 1.08, duration: 0.22, ease: "power2.inOut" },
            0.30
          ).to(
            steamEl,
            { y: -22, opacity: 0.78, scaleX: 0.98, duration: 0.20, ease: "power2.inOut" },
            0.52
          );
        }

        // 3. SETTLE FLAT BACK ONTO THE GOLD CIRCLE BEFORE NEXT FLIP (0.72 -> 1.00)
        tl.to(
          dishEl,
          {
            z: 0,
            scale: 1,
            rotationX: 0,
            rotationY: 0,
            x: 0,
            y: 0,
            duration: 0.28,
            ease: "power2.inOut",
            force3D: true,
          },
          0.72
        );

        if (shadowEl) {
          tl.to(
            shadowEl,
            {
              scale: 0.96,
              opacity: 0.68,
              y: 0,
              duration: 0.28,
              ease: "power2.inOut",
              force3D: true,
            },
            0.72
          );
        }

        if (glowEl) {
          tl.to(
            glowEl,
            {
              scale: 1,
              opacity: 0.7,
              duration: 0.28,
              ease: "power2.inOut",
              force3D: true,
            },
            0.72
          );
        }

        if (config.hot && steamEl) {
          tl.to(
            steamEl,
            {
              opacity: 0,
              y: -26,
              duration: 0.22,
              ease: "power2.inOut",
              force3D: true,
            },
            0.72
          );
        }

        // Desktop settles back down; mobile keeps the dish plate popped up cleanly
        if (!isMobile && medallionEl) {
          tl.to(
            medallionEl,
            {
              z: 0,
              scale: 1,
              rotationX: 0,
              rotationY: 0,
              rotation: 0,
              y: 0,
              boxShadow: "0 10px 22px rgba(42,24,16,0.26)",
              duration: 0.45,
              ease: "sine.inOut",
              force3D: true,
            },
            0.55
          );
        }

        return tl;
      };

      const buildAllDishPopTimelines = () => {
        dishPopTimelines.forEach((tl) => {
          if (tl.scrollTrigger) tl.scrollTrigger.kill();
          tl.kill();
        });
        dishPopTimelines = [];
        leafRefs.current.forEach((l) => l?.classList.remove("is-pop-active"));

        // Loop through EVERY spread from SPREAD_POP_DATA using the single reusable factory
        SPREAD_POP_DATA.forEach((cfg) => {
          const spreadEl = track.querySelector(`[data-spread="${cfg.id}"]`);
          if (!spreadEl) return;
          const dishEl = spreadEl.querySelector<HTMLElement>(".dish");
          const shadowEl = spreadEl.querySelector<HTMLElement>(".dish-shadow");
          const glowEl = spreadEl.querySelector<HTMLElement>(".dish-glow");
          const tl = createDishPopTimeline(spreadEl, dishEl, shadowEl, glowEl, cfg);
          if (tl) dishPopTimelines.push(tl);
        });
      };

      const renderAllAtProgress = (p: number) => {
        const cp = clamp01(p);
        const isMobile = isMobileViewport;

        if (topProgressFillRef.current) {
          topProgressFillRef.current.style.transform = `scaleX(${cp})`;
        }

        /* --- PART 1: 5-DISH CENTER EMERGENCE + TEMPLE + MANGUDI MASALA (0% -> 24%) --- */
        if (cp < 0.245) {
          heroIsHidden = false;
          const bg0Op = cp < 0.17 ? 0.24 * (1 - mapRange(cp, 0.1, 0.17)) : 0;
          const bg1Op =
            cp > 0.08 && cp < 0.24 ? 0.22 * Math.sin(Math.PI * mapRange(cp, 0.08, 0.24)) : 0;

          if (bgLayerRefs.current[0]) {
            bgLayerRefs.current[0].style.opacity = bg0Op.toFixed(3);
            bgLayerRefs.current[0].style.transform = `scale(${(1 + cp * 0.06).toFixed(4)})`;
          }
          if (bgLayerRefs.current[1]) {
            bgLayerRefs.current[1].style.opacity = bg1Op.toFixed(3);
            bgLayerRefs.current[1].style.transform = "scale(1.02)";
          }

          const driftP = mapRange(cp, 0.09, 0.17);
          const driftSin = Math.sin(Math.PI * driftP);
          dishRefs.current.forEach((dish, i) => {
            if (!dish) return;
            const emergeP = easePower2(mapRange(cp, i * 0.01, i * 0.01 + 0.075));
            const exitP = easePower2(mapRange(cp, 0.165 + i * 0.005, 0.22 + i * 0.005));

            const r = heroRadiusRef.current * emergeP + 12 * heroVminRef.current * exitP;
            const rad = (ANGLES_DEG[i] * Math.PI) / 180;
            const sc = (0.3 + 0.7 * emergeP) * (1 + 0.12 * exitP);
            const rot = ROTATIONS_DEG[i] * emergeP;
            const tx = (Math.cos(rad) * r).toFixed(2);
            const ty = (Math.sin(rad) * r).toFixed(2);

            dish.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
            dish.style.opacity = (1 - exitP).toFixed(3);

            const floatEl = dishFloatRefs.current[i];
            if (floatEl) {
              floatEl.style.transform = `translate3d(0, ${(driftSin * (i % 2 === 0 ? -4 : 4)).toFixed(2)}px, 0)`;
            }
          });

          const nameIn = easePower2(mapRange(cp, 0.085, 0.145));
          const ovalIn = easePower2(mapRange(cp, 0.095, 0.155));
          const heroOut = easePower2(mapRange(cp, 0.165, 0.235));

          brandEl.style.opacity = (nameIn * (1 - heroOut)).toFixed(3);
          brandEl.style.transform = `translate3d(-50%, -50%, 0) scale(${(1 + 0.04 * heroOut).toFixed(4)})`;
          brandTitleEl.style.transform = `translate3d(0, ${(1 - nameIn) * 110}%, 0)`;
          brandTitleEl.style.opacity = nameIn.toFixed(3);
          brandOvalEl.style.strokeDashoffset = (100 * (1 - ovalIn)).toFixed(2);
          heroControls.style.opacity = (1 - mapRange(cp, 0, 0.08)).toFixed(3);
          heroControls.style.pointerEvents = cp < 0.22 ? "auto" : "none";
          heroLayer.style.opacity = (1 - heroOut).toFixed(3);
        } else if (!heroIsHidden) {
          heroIsHidden = true;
          heroLayer.style.opacity = "0";
          heroControls.style.opacity = "0";
          heroControls.style.pointerEvents = "none";
          brandEl.style.opacity = "0";
        }

        /* --- PART 2: 3D HERITAGE BOOK FADES IN AT EXACT CENTER (17% -> 24%) --- */
        const bookIn = easePower2(mapRange(cp, 0.17, 0.24));
        bookStageShell.style.opacity = bookIn.toFixed(3);
        bookStageShell.style.transform = `scale(${(0.94 + 0.06 * bookIn).toFixed(4)})`;
        bookStageShell.classList.toggle("is-interactive", bookIn > 0.45);

        /* --- PART 3: 6-SPREAD 3D PAGE TURNS (25.5% -> 90.5%, stays open at 100%) --- */
        const openProgress = easePaper(mapRange(cp, FLIP_INTERVALS[0][0], FLIP_INTERVALS[0][1]));

        const shiftPercent = 50 * openProgress;
        const rotZ = -0.8 * (1 - openProgress);
        bookAssembly.style.transform = `translate3d(${shiftPercent.toFixed(3)}%, 0, 0) rotateZ(${rotZ.toFixed(3)}deg)`;

        const contactScaleX = 1 + 0.92 * openProgress;
        const ambientScaleX = 1 + 0.85 * openProgress;
        bookContactShadow.style.transform = `translate3d(-50%, 0, -12px) scaleX(${contactScaleX.toFixed(4)})`;
        bookContactShadow.style.opacity = (0.76 + 0.24 * openProgress).toFixed(3);
        bookAmbientShadow.style.transform = `translate3d(-50%, 0, -16px) scaleX(${ambientScaleX.toFixed(4)})`;
        bookAmbientShadow.style.opacity = (0.7 + 0.3 * openProgress).toFixed(3);

        let highestFullyFlipped = -1;
        let lowestUnflipped = leafRefs.current.length;
        const angles: number[] = [];
        const rawOpens: number[] = [];

        leafRefs.current.forEach((_, idx) => {
          const [s, e] = FLIP_INTERVALS[idx];
          const rawOpen = mapRange(cp, s, e);
          const angle = -180 * easePaper(rawOpen);
          rawOpens[idx] = rawOpen;
          angles[idx] = angle;
          if (angle <= -178) highestFullyFlipped = idx;
          if (angle >= -2 && lowestUnflipped === leafRefs.current.length) lowestUnflipped = idx;
        });

        leafRefs.current.forEach((leaf, idx) => {
          if (!leaf) return;
          const rawOpen = rawOpens[idx];
          const angle = angles[idx];
          const curlPeak = Math.sin(rawOpen * Math.PI);
          const skewY = -2.2 * curlPeak;
          const isFlipped = angle <= -90;
          const isBuriedLeft = idx < highestFullyFlipped;
          const isBuriedRight = idx > lowestUnflipped;

          leaf.classList.toggle("is-flipped", isFlipped);
          leaf.classList.toggle("is-buried", isBuriedLeft || isBuriedRight);
          leaf.style.zIndex = !isFlipped ? String(11 - idx) : String(12 + idx);
          leaf.style.transform = `rotateY(${angle.toFixed(2)}deg) skewY(${skewY.toFixed(2)}deg)`;

          const frontFace = leaf.querySelector<HTMLElement>(".leaf-front");
          const backFace = leaf.querySelector<HTMLElement>(".leaf-back");
          if (frontFace) frontFace.style.clipPath = "";
          if (backFace) backFace.style.clipPath = "";

          const curlOp = (curlPeak * 0.72).toFixed(2);
          const frontCurl = leaf.querySelector<HTMLElement>(".leaf-front .curl-gradient");
          const backCurl = leaf.querySelector<HTMLElement>(".leaf-back .curl-gradient");
          if (frontCurl) frontCurl.style.opacity = curlOp;
          if (backCurl) backCurl.style.opacity = curlOp;
        });

        let activeIdx = 0;
        if (cp >= 0.88) activeIdx = 6;
        else if (cp >= 0.76) activeIdx = 5;
        else if (cp >= 0.64) activeIdx = 4;
        else if (cp >= 0.52) activeIdx = 3;
        else if (cp >= 0.4) activeIdx = 2;
        else if (cp >= 0.28) activeIdx = 1;
        else activeIdx = 0;

        if (activeIdx !== currentChapterRef.current) {
          currentChapterRef.current = activeIdx;
          setActiveChapter(activeIdx);
        }
      };

      let introComplete = false;
      let introRafId: number | null = null;

      const renderIntroAt = (cp: number) => {
        heroIsHidden = false;
        const bg0Op = cp < 0.17 ? 0.24 * (1 - mapRange(cp, 0.1, 0.17)) : 0;
        const bg1Op =
          cp > 0.08 && cp < 0.24 ? 0.22 * Math.sin(Math.PI * mapRange(cp, 0.08, 0.24)) : 0;

        if (bgLayerRefs.current[0]) {
          bgLayerRefs.current[0].style.opacity = bg0Op.toFixed(3);
          bgLayerRefs.current[0].style.transform = `scale(${(1 + cp * 0.06).toFixed(4)})`;
        }
        if (bgLayerRefs.current[1]) {
          bgLayerRefs.current[1].style.opacity = bg1Op.toFixed(3);
          bgLayerRefs.current[1].style.transform = "scale(1.02)";
        }

        const driftP = mapRange(cp, 0.09, 0.17);
        const driftSin = Math.sin(Math.PI * driftP);
        dishRefs.current.forEach((dish, i) => {
          if (!dish) return;
          const emergeP = easePower2(mapRange(cp, i * 0.01, i * 0.01 + 0.075));
          const exitP = easePower2(mapRange(cp, 0.165 + i * 0.005, 0.22 + i * 0.005));

          const r = heroRadiusRef.current * emergeP + 12 * heroVminRef.current * exitP;
          const rad = (ANGLES_DEG[i] * Math.PI) / 180;
          const sc = (0.3 + 0.7 * emergeP) * (1 + 0.12 * exitP);
          const rot = ROTATIONS_DEG[i] * emergeP;
          const tx = (Math.cos(rad) * r).toFixed(2);
          const ty = (Math.sin(rad) * r).toFixed(2);

          dish.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
          dish.style.opacity = (1 - exitP).toFixed(3);

          const floatEl = dishFloatRefs.current[i];
          if (floatEl) {
            floatEl.style.transform = `translate3d(0, ${(driftSin * (i % 2 === 0 ? -4 : 4)).toFixed(2)}px, 0)`;
          }
        });

        const nameIn = easePower2(mapRange(cp, 0.085, 0.145));
        const ovalIn = easePower2(mapRange(cp, 0.095, 0.155));
        const heroOut = easePower2(mapRange(cp, 0.165, 0.235));

        brandEl.style.opacity = (nameIn * (1 - heroOut)).toFixed(3);
        brandEl.style.transform = `translate3d(-50%, -50%, 0) scale(${(1 + 0.04 * heroOut).toFixed(4)})`;
        brandTitleEl.style.transform = `translate3d(0, ${(1 - nameIn) * 110}%, 0)`;
        brandTitleEl.style.opacity = nameIn.toFixed(3);
        brandOvalEl.style.strokeDashoffset = (100 * (1 - ovalIn)).toFixed(2);
        heroControls.style.opacity = "0";
        heroControls.style.pointerEvents = "none";
        heroLayer.style.display = "block";
        heroLayer.style.opacity = (1 - heroOut).toFixed(3);

        const bookIn = easePower2(mapRange(cp, 0.17, 0.24));
        bookStageShell.style.opacity = bookIn.toFixed(3);
        bookStageShell.style.transform = `scale(${(0.94 + 0.06 * bookIn).toFixed(4)})`;
        bookStageShell.classList.toggle("is-interactive", bookIn > 0.45);
      };

      const finishIntroImmediately = () => {
        if (introRafId !== null) {
          window.cancelAnimationFrame(introRafId);
          introRafId = null;
        }
        introComplete = true;
        heroIsHidden = true;
        heroLayer.style.opacity = "0";
        heroLayer.style.display = "none";
        heroControls.style.opacity = "0";
        heroControls.style.pointerEvents = "none";
        brandEl.style.opacity = "0";
        bookStageShell.style.opacity = "1";
        bookStageShell.style.transform = "scale(1)";
        bookStageShell.classList.add("is-interactive");
      };

      const playLoadingIntro = (durationMs = 3100) => {
        introComplete = false;
        const t0 = performance.now();
        const step = (now: number) => {
          const t = clamp01((now - t0) / durationMs);
          renderIntroAt(t * INTRO_END);
          if (t < 1) {
            introRafId = window.requestAnimationFrame(step);
          } else {
            introRafId = null;
            finishIntroImmediately();
          }
        };
        renderIntroAt(0);
        introRafId = window.requestAnimationFrame(step);
      };

      applyTiltPlane();
      computeHeroMetrics();

      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (!introComplete) {
            if (self.progress <= 0.002) return;
            finishIntroImmediately();
          }
          renderAllAtProgress(cpFromScrollProgress(self.progress));
        },
      });

      bookScrollTriggerRef.current = st;
      buildAllDishPopTimelines();
      renderAllAtProgress(INTRO_END);
      if (st.progress > 0.002) {
        finishIntroImmediately();
        renderAllAtProgress(cpFromScrollProgress(st.progress));
      } else {
        playLoadingIntro(3100);
      }
      ScrollTrigger.refresh();

      let resizeTimer: ReturnType<typeof setTimeout> | null = null;
      const onResize = () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          applyTiltPlane();
          computeHeroMetrics();
          buildAllDishPopTimelines();
          ScrollTrigger.refresh();
          if (introComplete) {
            renderAllAtProgress(cpFromScrollProgress(st.progress));
          }
        }, 140);
      };
      window.addEventListener("resize", onResize);

      let active = true;
      document.fonts?.ready.then(() => {
        if (active) {
          computeHeroMetrics();
          buildAllDishPopTimelines();
          ScrollTrigger.refresh();
          if (introComplete) {
            renderAllAtProgress(cpFromScrollProgress(st.progress));
          }
        }
      });

      return () => {
        active = false;
        if (introRafId !== null) window.cancelAnimationFrame(introRafId);
        if (resizeTimer) clearTimeout(resizeTimer);
        window.removeEventListener("resize", onResize);
        dishPopTimelines.forEach((tl) => {
          if (tl.scrollTrigger) tl.scrollTrigger.kill();
          tl.kill();
        });
      };
    },
    { scope: trackRef, dependencies: [reducedMotion] }
  );

  // Keyboard navigation: banana leaf preview OR book spreads
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedDishIndex !== null) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeDishOnLeaf();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setSelectedDishIndex((prev) =>
            prev === null ? 0 : (prev - 1 + DISH_CATALOG.length) % DISH_CATALOG.length
          );
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          setSelectedDishIndex((prev) =>
            prev === null ? 0 : (prev + 1) % DISH_CATALOG.length
          );
        }
        return;
      }
      if (modalOpen) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToProgress(
          CHAPTER_TARGETS[Math.min(CHAPTER_TARGETS.length - 1, currentChapterRef.current + 1)]
        );
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToProgress(CHAPTER_TARGETS[Math.max(0, currentChapterRef.current - 1)]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDishIndex, modalOpen, scrollToProgress, closeDishOnLeaf]);

  const handleBookClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, .dish-row, .tasting-course-item")) return;
    const assembly = bookAssemblyRef.current;
    if (!assembly) return;
    const isMobile = window.innerWidth <= 767;
    const rect = assembly.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const cur = currentChapterRef.current;

    if (cur === 0) {
      scrollToProgress(CHAPTER_TARGETS[1]);
    } else if (isMobile ? clickX < rect.width * 0.45 : clickX < 0) {
      scrollToProgress(CHAPTER_TARGETS[Math.max(0, cur - 1)]);
    } else {
      scrollToProgress(CHAPTER_TARGETS[Math.min(CHAPTER_TARGETS.length - 1, cur + 1)]);
    }
  };

  const handleBookTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleBookTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    const width = bookAssemblyRef.current?.getBoundingClientRect().width || 240;
    const cur = currentChapterRef.current;

    if (Math.abs(dx) > Math.abs(dy)) {
      // Releasing past halfway completes the turn; otherwise falls back smoothly
      if (Math.abs(dx) >= width * 0.25) {
        const nextIdx =
          dx < 0 ? Math.min(CHAPTER_TARGETS.length - 1, cur + 1) : Math.max(0, cur - 1);
        scrollToProgress(CHAPTER_TARGETS[nextIdx]);
      } else {
        scrollToProgress(CHAPTER_TARGETS[cur]);
      }
    }
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = guestName.trim() || "Valued Guest";
    setConfirmMessage(
      `Nandri, ${name}! Your Chettinad Virundhu Banana Leaf Table for ${partySize} at ${seatingSlot} is reserved.`
    );
  };

  return (
    <>
      {/* Inline SVG Kambikolam & Athangudi Geometric Pattern Definitions */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <pattern
            id="kambikolam-strip"
            x="0"
            y="0"
            width="68"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 8 C 9 1.5, 25 1.5, 34 8 C 43 14.5, 59 14.5, 68 8"
              fill="none"
              stroke="#B5893D"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M 0 8 C 9 14.5, 25 14.5, 34 8 C 43 1.5, 59 1.5, 68 8"
              fill="none"
              stroke="#B5893D"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="17" cy="8" r="1.8" fill="#A43B2E" />
            <circle cx="51" cy="8" r="1.8" fill="#A43B2E" />
            <circle cx="34" cy="8" r="1.2" fill="#B5893D" />
          </pattern>

          <g id="kambikolam-corner">
            <path
              d="M 4 42 L 4 14 Q 4 4 14 4 L 42 4"
              fill="none"
              stroke="#B5893D"
              strokeWidth="1.5"
            />
            <path
              d="M 10 35 C 10 19, 19 10, 35 10 C 23 10, 17 17, 17 26 C 17 19, 21 15, 28 15"
              fill="none"
              stroke="#B5893D"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="12.5" cy="12.5" r="2.3" fill="#A43B2E" />
            <circle cx="24" cy="12.5" r="1.4" fill="#B5893D" />
            <circle cx="12.5" cy="24" r="1.4" fill="#B5893D" />
          </g>

          <g id="athangudi-rosette">
            <rect
              x="10"
              y="10"
              width="180"
              height="180"
              fill="none"
              stroke="#2A1810"
              strokeWidth="1.5"
            />
            <rect
              x="26"
              y="26"
              width="148"
              height="148"
              fill="none"
              stroke="#A43B2E"
              strokeWidth="1.2"
            />
            <polygon
              points="100,18 182,100 100,182 18,100"
              fill="none"
              stroke="#B5893D"
              strokeWidth="1.4"
            />
            <circle cx="100" cy="100" r="46" fill="none" stroke="#2A1810" strokeWidth="1.2" />
            <path
              d="M100 32 C128 65, 128 135, 100 168 C72 135, 72 65, 100 32 Z"
              fill="none"
              stroke="#A43B2E"
              strokeWidth="1.2"
            />
            <path
              d="M32 100 C65 72, 135 72, 168 100 C135 128, 65 128, 32 100 Z"
              fill="none"
              stroke="#A43B2E"
              strokeWidth="1.2"
            />
          </g>
        </defs>
      </svg>

      {/* Unified 760svh Scroll-Driven Hero + 3D Heritage Book Section */}
      <section
        ref={trackRef}
        className="mm-menu-book-root book-scroll-track"
        id="book-scroll-track"
        aria-label="Mangudi Masala Interactive 3D Heritage Menu"
      >
        {/* Pinned 2px Top Scroll Progress Bar */}
        <div className="top-progress-track" aria-hidden="true">
          <div ref={topProgressFillRef} className="top-progress-fill" />
        </div>

        <div className="sticky-viewport" id="sticky-viewport">
          {/* LAYER A: 5-DISH CENTER EMERGENCE + TEMPLE ETCHINGS + MANGUDI MASALA */}
          {!reducedMotion && (
            <div ref={heroLayerRef} className="mm-hero-layer" id="mmHeroLayer">
              <div className="mm-heritage-bg" aria-hidden="true">
                <div
                  ref={(el) => {
                    bgLayerRefs.current[0] = el;
                  }}
                  className="mm-heritage-layer"
                >
                  <img
                    className="mm-heritage-img"
                    src="/images/menu/gopuram-etching.webp"
                    alt="Dravidian Temple Gopuram etching"
                    width={1280}
                    height={720}
                    decoding="async"
                  />
                </div>
                <div
                  ref={(el) => {
                    bgLayerRefs.current[1] = el;
                  }}
                  className="mm-heritage-layer"
                >
                  <img
                    className="mm-heritage-img"
                    src="/images/menu/yali-pillars.webp"
                    alt="Temple Yali pillars and sculptures etching"
                    width={1280}
                    height={720}
                    decoding="async"
                  />
                </div>
              </div>

              <div className="mm-dishes-ring">
                {INTRO_DISHES.map((dish, i) => (
                  <div
                    key={dish.src}
                    ref={(el) => {
                      dishRefs.current[i] = el;
                    }}
                    className="mm-dish"
                  >
                    <div
                      ref={(el) => {
                        dishFloatRefs.current[i] = el;
                      }}
                      className="mm-dish__float"
                    >
                      <img
                        className="mm-dish__img"
                        src={dish.src}
                        alt={dish.alt}
                        width={520}
                        height={520}
                        decoding="async"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div ref={brandElRef} className="mm-brand" id="mmBrand">
                <svg
                  className="mm-brand__oval"
                  viewBox="0 0 420 156"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <ellipse ref={brandOvalRef} cx="210" cy="78" rx="206" ry="74" pathLength={100} />
                </svg>
                <div className="mm-brand__mask">
                  <h1 ref={brandTitleRef} className="mm-brand__title" id="mmBrandTitle">
                    <span>Mangudi</span>
                    <span>Masala</span>
                  </h1>
                </div>
              </div>

              <div ref={heroControlsRef} className="mm-hero-controls">
                <div className="mm-scroll-cue">Scroll to Open the Heritage Book</div>
                <button
                  type="button"
                  onClick={() => scrollToProgress(CHAPTER_TARGETS[0])}
                  className="mm-open-book-jump"
                >
                  Open the Book ↓
                </button>
              </div>
            </div>
          )}

          {/* LAYER B: 3D HERITAGE BOOK STAGE */}
          <MenuBookSection
            bookStageShellRef={bookStageShellRef}
            bookTiltPlaneRef={bookTiltPlaneRef}
            bookAssemblyRef={bookAssemblyRef}
            bookContactShadowRef={bookContactShadowRef}
            bookAmbientShadowRef={bookAmbientShadowRef}
            leafRefs={leafRefs}
            scrollToProgress={scrollToProgress}
            onBookClick={handleBookClick}
            onBookTouchStart={handleBookTouchStart}
            onBookTouchEnd={handleBookTouchEnd}
            onOpenReserveModal={() => {
              setConfirmMessage("");
              setModalOpen(true);
            }}
            onSelectDish={openDishOnLeaf}
            activeChapter={activeChapter}
            totalChapters={CHAPTER_TARGETS.length}
            onPrevPage={() =>
              scrollToProgress(
                CHAPTER_TARGETS[Math.max(0, currentChapterRef.current - 1)]
              )
            }
            onNextPage={() =>
              scrollToProgress(
                CHAPTER_TARGETS[
                  Math.min(
                    CHAPTER_TARGETS.length - 1,
                    currentChapterRef.current + 1
                  )
                ]
              )
            }
          />
        </div>
      </section>

      {/* Banana Leaf Dish Preview Overlay */}
      <DishLeafOverlay
        dishIndex={selectedDishIndex}
        onClose={closeDishOnLeaf}
        onPrev={() =>
          setSelectedDishIndex((prev) =>
            prev === null ? 0 : (prev - 1 + DISH_CATALOG.length) % DISH_CATALOG.length
          )
        }
        onNext={() =>
          setSelectedDishIndex((prev) =>
            prev === null ? 0 : (prev + 1) % DISH_CATALOG.length
          )
        }
      />

      {/* Interactive Virundhu Reservation Modal */}
      <div
        className={`mm-reserve-modal-backdrop ${modalOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="virundhuModalTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) setModalOpen(false);
        }}
      >
        <div className="mm-reserve-modal">
          <button
            type="button"
            className="modal-close"
            aria-label="Close reservation dialog"
            onClick={() => setModalOpen(false)}
          >
            ✕
          </button>
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-mm-soft">
            CHETTINAD VIRUNDHU • ₹2,450 / GUEST
          </span>
          <h3
            id="virundhuModalTitle"
            className="font-display text-[32px] font-medium leading-none uppercase mt-1 text-mm-ink"
          >
            RESERVE VIRUNDHU TABLE
          </h3>
          <p className="font-script text-[26px] text-mm-botanical leading-[0.8]">
            Banana Leaf Ceremonial Table
          </p>

          <form onSubmit={handleReserveSubmit}>
            <div className="modal-field">
              <label htmlFor="virundhuGuestName">Guest Name</label>
              <input
                id="virundhuGuestName"
                type="text"
                placeholder="e.g., Meenakshi Chidambaram"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
            </div>

            <div className="modal-field grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="virundhuPartySize">Party Size</label>
                <select
                  id="virundhuPartySize"
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                >
                  <option>2 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests</option>
                  <option>8 Guests (Courtyard Hall)</option>
                </select>
              </div>
              <div>
                <label htmlFor="virundhuSeatingSlot">Dining Seating</label>
                <select
                  id="virundhuSeatingSlot"
                  value={seatingSlot}
                  onChange={(e) => setSeatingSlot(e.target.value)}
                >
                  <option>12:45 PM (Lunch)</option>
                  <option>7:30 PM (Dinner)</option>
                  <option>9:00 PM (Dinner)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mm-waves-cta w-full mt-[18px] justify-center"
            >
              CONFIRM BANANA LEAF RESERVATION
            </button>

            {confirmMessage && (
              <div className="modal-confirm-banner" role="status" aria-live="polite">
                {confirmMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
