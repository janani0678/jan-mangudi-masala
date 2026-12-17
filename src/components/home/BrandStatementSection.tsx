"use client";

import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface BeliefImage {
  src: string;
  alt: string;
  caption: string;
  note: string;
  sizeClass: string;
  slot: string;
  restRot: number;
  floatAmp: string;
  floatDur: string;
  floatDelay: string;
  floatAlt: boolean;
  jumpFrom: { xPercent: number; yPercent: number; scale: number; rotation: number };
  drift: { y: number; rotation: number };
  exitTo: { xPercent: number; yPercent: number; scale: number; rotation: number };
}

interface BeliefPillar {
  id: string;
  index: string;
  title: string;
  images: BeliefImage[];
}

const BELIEF_PILLARS: BeliefPillar[] = [
  {
    id: "stone-ground-masalas",
    index: "01",
    title: "STONE-GROUND MASALAS",
    images: [
      {
        src: "/images/beliefs/belief-01.webp",
        alt: "3D cutout of a traditional South Indian granite ammikallu grinding stone with red Chettinad masala paste",
        caption: "Ammikallu Ground",
        note: "Byadgi chillies, Tellicherry pepper, and curry leaves ground cool on heavy granite stone to preserve volatile oils.",
        sizeClass: "is-wide",
        slot: "slot-tl",
        restRot: -2.4,
        floatAmp: "-16px",
        floatDur: "4.1s",
        floatDelay: "0s",
        floatAlt: false,
        jumpFrom: { xPercent: 0, yPercent: -220, scale: 0.66, rotation: -12 },
        drift: { y: 18, rotation: 2.2 },
        exitTo: { xPercent: -35, yPercent: -75, scale: 0.8, rotation: -9 },
      },
      {
        src: "/images/beliefs/belief-02.webp",
        alt: "3D cutout of a hammered brass bowl overflowing with whole Chettinad spices",
        caption: "Karaikudi Spices",
        note: "Star anise, green cardamom, dried red chillies, cinnamon bark, and Tellicherry peppercorns roasted fresh every morning.",
        sizeClass: "is-wide",
        slot: "slot-br",
        restRot: 2.1,
        floatAmp: "-14px",
        floatDur: "4.6s",
        floatDelay: "-1.7s",
        floatAlt: true,
        jumpFrom: { xPercent: 0, yPercent: -340, scale: 0.66, rotation: 12 },
        drift: { y: 24, rotation: -2.0 },
        exitTo: { xPercent: 40, yPercent: -65, scale: 0.82, rotation: 10 },
      },
    ],
  },
  {
    id: "unhurried-virundhu",
    index: "02",
    title: "UNHURRIED VIRUNDHU",
    images: [
      {
        src: "/images/beliefs/belief-03.webp",
        alt: "3D cutout of a traditional Chettinad Virundhu meal plated on a fresh green banana leaf",
        caption: "Banana Leaf Feast",
        note: "Steamed ponni rice, slow-simmered kuzhambu in a brass katori, golden medu vada, and crisp appalam on a fresh banana leaf.",
        sizeClass: "is-wide",
        slot: "slot-tr",
        restRot: 2.2,
        floatAmp: "-17px",
        floatDur: "4.3s",
        floatDelay: "-0.6s",
        floatAlt: false,
        jumpFrom: { xPercent: 0, yPercent: -220, scale: 0.66, rotation: 13 },
        drift: { y: 28, rotation: -1.8 },
        exitTo: { xPercent: 38, yPercent: -72, scale: 0.8, rotation: 11 },
      },
      {
        src: "/images/beliefs/belief-04.webp",
        alt: "3D cutout of a terracotta clay chatti pot with hammered brass ladle and Chettinad pepper kuzhambu",
        caption: "Clay Chatti Kuzhambu",
        note: "Aromatic black-pepper and shallot reductions ladled hot from seasoned terracotta chattis onto the leaf.",
        sizeClass: "is-wide",
        slot: "slot-bl",
        restRot: -1.9,
        floatAmp: "-15px",
        floatDur: "4.8s",
        floatDelay: "-2.3s",
        floatAlt: true,
        jumpFrom: { xPercent: 0, yPercent: -340, scale: 0.66, rotation: -12 },
        drift: { y: -26, rotation: 2.1 },
        exitTo: { xPercent: -42, yPercent: -60, scale: 0.82, rotation: -8 },
      },
    ],
  },
  {
    id: "coastal-freshness",
    index: "03",
    title: "COASTAL FRESHNESS",
    images: [
      {
        src: "/images/beliefs/belief-05.webp",
        alt: "3D cutout of a dark stoneware plate with pan-seared Chettinad vanjaram seer fish fry",
        caption: "Vanjaram Tawa Fry",
        note: "Day-boat seer fish seared in gingelly oil with a charred chilli-fennel crust, roasted shallots, and blistered curry leaves.",
        sizeClass: "is-wide",
        slot: "slot-bl",
        restRot: -2.0,
        floatAmp: "-16px",
        floatDur: "3.9s",
        floatDelay: "-1.1s",
        floatAlt: false,
        jumpFrom: { xPercent: 0, yPercent: -340, scale: 0.66, rotation: -13 },
        drift: { y: -30, rotation: 1.9 },
        exitTo: { xPercent: -35, yPercent: -75, scale: 0.8, rotation: -10 },
      },
      {
        src: "/images/beliefs/belief-06.webp",
        alt: "3D cutout of a terracotta clay bowl filled with Chettinad black-pepper coastal tiger prawns",
        caption: "Milagu Eral Chatti",
        note: "Rameswaram tiger prawns flash-tossed with freshly cracked Tellicherry black pepper and aromatic curry leaves.",
        sizeClass: "is-wide",
        slot: "slot-tr",
        restRot: 2.0,
        floatAmp: "-14px",
        floatDur: "4.5s",
        floatDelay: "-2.6s",
        floatAlt: true,
        jumpFrom: { xPercent: 0, yPercent: -220, scale: 0.66, rotation: 12 },
        drift: { y: 26, rotation: -2.1 },
        exitTo: { xPercent: 42, yPercent: -68, scale: 0.82, rotation: 9 },
      },
    ],
  },
  {
    id: "warm-courtyard-nights",
    index: "04",
    title: "WARM COURTYARD NIGHTS",
    images: [
      {
        src: "/images/beliefs/belief-07.webp",
        alt: "3D cutout of an antique South Indian hanging brass filigree courtyard lantern with warm candle glow",
        caption: "Courtyard Brass Lantern",
        note: "Hand-pierced brass filigree lanterns casting warm geometric light across the carved Burma teak colonnades.",
        sizeClass: "is-tall",
        slot: "slot-tl",
        restRot: -1.6,
        floatAmp: "-18px",
        floatDur: "4.4s",
        floatDelay: "-0.4s",
        floatAlt: false,
        jumpFrom: { xPercent: 0, yPercent: -220, scale: 0.66, rotation: -11 },
        drift: { y: 16, rotation: 1.8 },
        exitTo: { xPercent: -25, yPercent: -35, scale: 0.94, rotation: -4 },
      },
      {
        src: "/images/beliefs/belief-08.webp",
        alt: "3D cutout of a traditional hammered antique brass South Indian filter coffee davara and tumbler",
        caption: "Brass Davara Kaapi",
        note: "Slow-dripped decoction poured frothy in a hammered antique brass davara tumbler to close the evening.",
        sizeClass: "is-wide",
        slot: "slot-br",
        restRot: 2.2,
        floatAmp: "-15px",
        floatDur: "4.9s",
        floatDelay: "-2.0s",
        floatAlt: true,
        jumpFrom: { xPercent: 0, yPercent: -340, scale: 0.66, rotation: 12 },
        drift: { y: 22, rotation: -1.7 },
        exitTo: { xPercent: 25, yPercent: -28, scale: 0.94, rotation: 4 },
      },
    ],
  },
];

const KOLAM_STROKES = [
  { d: "M 24 12 C 42 36, 40 68, 56 82 C 78 100, 122 76, 158 78 C 194 80, 224 108, 256 114", w: 3.1 },
  { d: "M 42 54 C 48 38, 66 36, 67 48 C 68 55, 60 58, 56 52", w: 2.5 },
  { d: "M 156 78 C 134 80, 122 94, 124 108 C 126 121, 145 124, 152 113 C 157 105, 148 96, 140 100 C 135 103, 137 110, 143 109", w: 2.6 },
  { d: "M 172 126 C 174 114, 188 108, 206 111 C 224 114, 240 116, 256 114", w: 2.3 },
  { d: "M 256 114 C 238 108, 222 92, 225 78 C 228 65, 245 64, 250 75 C 254 84, 244 92, 236 87 C 231 84, 234 76, 240 78", w: 2.7 },
  { d: "M 264 114 C 282 108, 298 92, 295 78 C 292 65, 275 64, 270 75 C 266 84, 276 92, 284 87 C 289 84, 286 76, 280 78", w: 2.7 },
  { d: "M 264 114 C 280 116, 296 114, 314 111 C 332 108, 346 114, 348 126", w: 2.3 },
  { d: "M 364 78 C 386 80, 398 94, 396 108 C 394 121, 375 124, 368 113 C 363 105, 372 96, 380 100 C 385 103, 383 110, 377 109", w: 2.6 },
  { d: "M 264 114 C 296 108, 326 80, 362 78 C 398 76, 442 100, 464 82 C 480 68, 478 36, 496 12", w: 3.1 },
  { d: "M 478 54 C 472 38, 454 36, 453 48 C 452 55, 460 58, 464 52", w: 2.5 },
];

const KOLAM_LEAVES = [
  { d: "M 82 86 C 70 88, 60 96, 56 108 C 72 106, 82 98, 82 86 Z", v: "M 79 89 Q 70 96 62 103" },
  { d: "M 110 80 C 98 64, 86 60, 76 48 C 72 66, 84 82, 110 80 Z", v: "M 104 77 Q 90 68 81 56" },
  { d: "M 194 94 C 180 88, 170 92, 161 105 C 175 109, 187 104, 194 94 Z", v: "M 189 95 Q 178 98 168 102" },
  { d: "M 224 100 C 216 82, 222 68, 212 50 C 196 66, 194 84, 224 100 Z", v: "M 220 94 Q 210 78 211 59" },
  { d: "M 296 100 C 304 82, 298 68, 308 50 C 324 66, 326 84, 296 100 Z", v: "M 300 94 Q 310 78 309 59" },
  { d: "M 326 94 C 340 88, 350 92, 359 105 C 345 109, 333 104, 326 94 Z", v: "M 331 95 Q 342 98 352 102" },
  { d: "M 410 80 C 422 64, 434 60, 444 48 C 448 66, 436 82, 410 80 Z", v: "M 416 77 Q 430 68 439 56" },
  { d: "M 438 86 C 450 88, 460 96, 464 108 C 448 106, 438 98, 438 86 Z", v: "M 441 89 Q 450 96 458 103" },
];

export function BrandStatementSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const kolamSvgRef = useRef<SVGSVGElement>(null);
  const cardEntryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const stRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Prep single continuous Lotus-Vine Kolam SVG (draws start-to-end across full section scroll)
      const kolamSvg = kolamSvgRef.current;
      const kolamPaths = kolamSvg ? Array.from(kolamSvg.querySelectorAll<SVGPathElement>(".kolam-stroke")) : [];
      const kolamLeaves = kolamSvg ? Array.from(kolamSvg.querySelectorAll<SVGPathElement>(".kolam-leaf")) : [];
      const kolamVeins = kolamSvg ? Array.from(kolamSvg.querySelectorAll<SVGPathElement>(".kolam-leaf-vein")) : [];

      kolamPaths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 280;
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = prefersReduced ? "0" : `${len}`;
      });
      kolamLeaves.forEach((f) => gsap.set(f, { opacity: prefersReduced ? 1 : 0, scale: prefersReduced ? 1 : 0.4 }));
      kolamVeins.forEach((v) => gsap.set(v, { opacity: prefersReduced ? 1 : 0 }));

      // Prep headlines
      titleRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          opacity: idx === 0 ? 1 : 0,
          y: 0,
        });
      });

      // Prep floating cards
      BELIEF_PILLARS.forEach((pillar) => {
        pillar.images.forEach((imgData, cIdx) => {
          const el = cardEntryRefs.current[`${pillar.id}-${cIdx}`];
          if (!el) return;
          if (prefersReduced) {
            gsap.set(el, { opacity: 0, xPercent: 0, yPercent: 0, scale: 1, rotation: 0 });
          } else {
            gsap.set(el, {
              opacity: 0,
              xPercent: imgData.jumpFrom.xPercent,
              yPercent: imgData.jumpFrom.yPercent,
              scale: imgData.jumpFrom.scale,
              rotation: imgData.jumpFrom.rotation,
            });
          }
        });
      });

      // Master pinned timeline across all 4 pillars
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${BELIEF_PILLARS.length * 1050}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          refreshPriority: 10,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              BELIEF_PILLARS.length - 1,
              Math.floor(self.progress * BELIEF_PILLARS.length)
            );
            setActiveIdx(idx);
          },
        },
      });
      stRef.current = tl.scrollTrigger ?? null;

      BELIEF_PILLARS.forEach((pillar, idx) => {
        const base = idx * 3.0;
        const isFirst = idx === 0;
        const isLast = idx === BELIEF_PILLARS.length - 1;
        const titleEl = titleRefs.current[idx];

        if (!isFirst && titleEl) {
          tl.to(titleEl, { opacity: 1, duration: 0.65, ease: "power3.out" }, base);
        }

        pillar.images.forEach((imgData, cardIdx) => {
          const el = cardEntryRefs.current[`${pillar.id}-${cardIdx}`];
          if (!el) return;
          const staggerOffset = cardIdx * 0.14;
          if (prefersReduced) {
            tl.to(el, { opacity: 1, duration: 0.5, ease: "power1.out" }, base + staggerOffset);
          } else {
            tl.to(
              el,
              {
                opacity: 1,
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                rotation: 0,
                duration: 0.85,
                ease: "back.out(1.8)",
              },
              base + staggerOffset
            );
            tl.to(
              el,
              {
                y: imgData.drift.y,
                rotation: imgData.drift.rotation,
                duration: 1.35,
                ease: "none",
              },
              base + 0.85 + staggerOffset
            );
          }
        });

        if (!isLast) {
          const exitStart = base + 2.3;
          if (titleEl) {
            tl.to(titleEl, { opacity: 0, duration: 0.55, ease: "power2.in" }, exitStart);
          }
          pillar.images.forEach((imgData, cardIdx) => {
            const el = cardEntryRefs.current[`${pillar.id}-${cardIdx}`];
            if (!el) return;
            if (prefersReduced) {
              tl.to(el, { opacity: 0, duration: 0.45, ease: "power1.in" }, exitStart + cardIdx * 0.08);
            } else {
              tl.to(
                el,
                {
                  opacity: 0,
                  xPercent: imgData.exitTo.xPercent,
                  yPercent: imgData.exitTo.yPercent,
                  scale: imgData.exitTo.scale,
                  rotation: imgData.exitTo.rotation,
                  duration: 0.65,
                  ease: "power2.in",
                },
                exitStart + cardIdx * 0.08
              );
            }
          });
        } else {
          tl.to({}, { duration: 0.65 }, base + 2.35);
        }
      });

      // Continuous left-to-right Kolam draw from start (0) to end (11.5) across the entire scroll
      if (!prefersReduced && kolamSvg) {
        const totalDrawSpan = BELIEF_PILLARS.length * 3.0 - 0.6;
        tl.to(
          kolamPaths,
          {
            strokeDashoffset: 0,
            duration: totalDrawSpan * 0.45,
            stagger: (totalDrawSpan * 0.55) / Math.max(1, kolamPaths.length),
            ease: "none",
          },
          0
        );
        tl.to(
          kolamLeaves,
          {
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: (totalDrawSpan * 0.7) / Math.max(1, kolamLeaves.length),
            ease: "back.out(1.7)",
          },
          totalDrawSpan * 0.12
        );
        tl.to(
          kolamVeins,
          {
            opacity: 1,
            duration: 0.6,
            stagger: (totalDrawSpan * 0.7) / Math.max(1, kolamVeins.length),
            ease: "power2.out",
          },
          totalDrawSpan * 0.16
        );
      }

      const rafRefresh = requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);
      return () => {
        cancelAnimationFrame(rafRefresh);
        window.removeEventListener("resize", onResize);
        stRef.current = null;
      };
    },
    { scope: sectionRef }
  );

  const jumpToPillar = useCallback((idx: number) => {
    const st = stRef.current;
    if (!st) return;
    const total = st.end - st.start;
    const fraction = (idx + 0.42) / BELIEF_PILLARS.length;
    window.scrollTo({
      top: st.start + total * fraction,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="mm-beliefs-section"
        id="beliefsSection"
        aria-label="What We Believe In"
      >
        {/* Very Mild Traditional Tamil Kolam Background Sketch */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          fill="none"
          className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[min(86vw,680px)] w-[min(86vw,680px)] -translate-x-1/2 -translate-y-1/2 text-mm-ink opacity-[0.065] select-none"
        >
          {/* Outer Sikku Kolam Diamond Loops */}
          <path
            d="M300 36 C332 36 346 68 320 94 L94 320 C68 346 36 332 36 300 C36 268 68 254 94 280 L320 506 C346 532 332 564 300 564 C268 564 254 532 280 506 L506 280 C532 254 564 268 564 300 C564 332 532 346 506 320 L280 94 C254 68 268 36 300 36 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Rotated Interlocking Square Lattice */}
          <path
            d="M150 150 C175 125 210 135 225 165 L435 375 C465 390 475 425 450 450 C425 475 390 465 375 435 L165 225 C135 210 125 175 150 150 Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M450 150 C475 175 465 210 435 225 L225 435 C210 465 175 475 150 450 C125 425 135 390 165 375 L375 165 C390 135 425 125 450 150 Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          {/* Inner 8-Petal Tamil Lotus Kolam */}
          <circle cx="300" cy="300" r="118" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <path
            d="M300 182 C322 222 322 260 300 300 C278 260 278 222 300 182 Z
               M300 418 C322 378 322 340 300 300 C278 340 278 378 300 418 Z
               M182 300 C222 278 260 278 300 300 C260 322 222 322 182 300 Z
               M418 300 C378 278 340 278 300 300 C340 322 378 322 418 300 Z
               M217 217 C255 232 280 257 300 300 C257 280 232 255 217 217 Z
               M383 383 C345 368 320 343 300 300 C343 320 368 345 383 383 Z
               M383 217 C368 255 343 280 300 300 C320 257 345 232 383 217 Z
               M217 383 C232 345 257 320 300 300 C280 343 255 368 217 383 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Traditional Pulli (Grid Dots) */}
          {[
            [300, 68], [300, 532], [68, 300], [532, 300],
            [180, 180], [420, 180], [180, 420], [420, 420],
            [240, 240], [360, 240], [240, 360], [360, 360],
            [300, 150], [300, 450], [150, 300], [450, 300],
            [300, 300],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.2" fill="currentColor" />
          ))}
        </svg>

        {/* Subtle Botanical Line-Art Accents */}
        <svg className="mm-botanical mm-botanical-tl" viewBox="0 0 240 240" fill="none" aria-hidden="true">
          <path d="M220 220 C160 180, 120 120, 48 34" stroke="currentColor" strokeWidth="1" />
          <path d="M155 162 C110 158, 86 135, 76 108" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="48" cy="34" r="2.5" fill="currentColor" />
          <circle cx="76" cy="108" r="2" fill="currentColor" />
        </svg>
        <svg className="mm-botanical mm-botanical-br" viewBox="0 0 260 260" fill="none" aria-hidden="true">
          <path d="M250 250 C190 196, 152 130, 80 30" stroke="currentColor" strokeWidth="1" />
          <path d="M174 176 C206 146, 224 114, 232 74" stroke="currentColor" strokeWidth="0.9" />
          <path d="M136 120 C98 118, 66 102, 42 78" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="80" cy="30" r="2.5" fill="currentColor" />
          <circle cx="232" cy="74" r="2" fill="currentColor" />
          <circle cx="42" cy="78" r="2" fill="currentColor" />
        </svg>

        {/* Floating 3D Image Stage */}
        <div className="mm-float-stage" aria-hidden="true">
          {BELIEF_PILLARS.map((pillar) => (
            <div key={pillar.id} className="mm-pillar-group">
              {pillar.images.map((imgData, cIdx) => (
                <div
                  key={`${pillar.id}-${cIdx}`}
                  ref={(el) => {
                    cardEntryRefs.current[`${pillar.id}-${cIdx}`] = el;
                  }}
                  className={`float-card-entry ${imgData.slot} ${imgData.sizeClass}`}
                >
                  <div className="float-obj-stage">
                    <div
                      className={`float-obj-bob ${imgData.floatAlt ? "float-alt" : ""}`}
                      style={
                        {
                          "--rest-rot": `${imgData.restRot}deg`,
                          "--float-amp": imgData.floatAmp,
                          "--float-dur": imgData.floatDur,
                          "--float-delay": imgData.floatDelay,
                        } as React.CSSProperties
                      }
                    >
                      <img
                        className="float-obj-img"
                        src={imgData.src}
                        alt=""
                        loading="eager"
                      />
                    </div>
                    <div className="float-obj-shadow-wrap" aria-hidden="true">
                      <div
                        className={`float-obj-shadow ${imgData.floatAlt ? "float-alt" : ""}`}
                        style={
                          {
                            "--float-dur": imgData.floatDur,
                            "--float-delay": imgData.floatDelay,
                          } as React.CSSProperties
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Centered Editorial Manifesto */}
        <div className="mm-beliefs-center">
          <p className="mm-beliefs-eyebrow">WE BELIEVE IN</p>

          <div className="mm-headline-stage">
            {BELIEF_PILLARS.map((pillar, idx) => (
              <h2
                key={pillar.id}
                ref={(el) => {
                  titleRefs.current[idx] = el;
                }}
                className="mm-belief-title"
              >
                {pillar.title}
              </h2>
            ))}
          </div>

          <div className="mm-kolam-stage" aria-hidden="true">
            <div className="mm-kolam-layer">
              <svg ref={kolamSvgRef} viewBox="0 0 520 136" className="mm-kolam-svg" aria-hidden="true">
                {KOLAM_STROKES.map((s, sIdx) => (
                  <path
                    key={sIdx}
                    d={s.d}
                    className="kolam-stroke"
                    strokeWidth={s.w}
                  />
                ))}
                {KOLAM_LEAVES.map((l, lIdx) => (
                  <g key={lIdx}>
                    <path d={l.d} className="kolam-leaf" />
                    <path d={l.v} className="kolam-leaf-vein" />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="mm-progress-pills" role="tablist" aria-label="Belief pillars">
            {BELIEF_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-label={`Jump to ${pillar.title}`}
                aria-selected={idx === activeIdx}
                onClick={() => jumpToPillar(idx)}
                className={`mm-pill ${idx === activeIdx ? "is-active" : ""}`}
              />
            ))}
          </div>

          <p className="mm-scroll-hint-inline">
            SCROLL TO EXPLORE
          </p>
        </div>
      </section>
    </>
  );
}
