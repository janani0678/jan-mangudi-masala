"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

interface FloatingItem {
  type: "photo" | "doodle";
  src: string;
  alt: string;
  positionClass: string;
  aspectRatio?: string;
  start: number;
  end: number;
  lift: number;
  sway: number;
  rotate: number;
}

export function PlateJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const plateSceneRef = useRef<HTMLDivElement>(null);
  const plateImgRef = useRef<HTMLImageElement>(null);
  const contentWrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const scriptRef = useRef<HTMLParagraphElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const currentRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const floatingRefs = useRef<(HTMLDivElement | null)[]>([]);

  const slides = siteData.home.plateJourney.slides;
  const collage = siteData.images.journeyCollage;
  const doodles = siteData.images.journeyDoodles;

  // Responsive Pier88 mobile & desktop positions, sizes, and scroll windows (photos glide UNDER circular plate)
  const floatingItems: FloatingItem[] = [
    // 1. Left Portrait Photo (--left)
    {
      type: "photo",
      src: collage[0].src,
      alt: collage[0].alt,
      positionClass:
        "left-[-8px] bottom-[17%] w-[min(44vw,188px)] lg:left-[clamp(-18px,5vw,86px)] lg:bottom-[12%] lg:w-[clamp(192px,23vw,330px)]",
      aspectRatio: "0.82 / 1",
      start: 0.0,
      end: 0.46,
      lift: 320,
      sway: -22,
      rotate: -4,
    },
    // 2. Top-Left Olive Sticker (Curry Leaf & Spices)
    {
      type: "doodle",
      src: doodles[0].src,
      alt: doodles[0].alt,
      positionClass:
        "left-[-2%] top-[10%] w-[clamp(66px,20vw,96px)] lg:left-[clamp(8px,3vw,56px)] lg:top-[10%] lg:w-[clamp(96px,10vw,160px)]",
      start: 0.02,
      end: 0.44,
      lift: 260,
      sway: 16,
      rotate: -8,
    },
    // 3. Upper-Left Landscape Photo (--top)
    {
      type: "photo",
      src: collage[1].src,
      alt: collage[1].alt,
      positionClass:
        "left-[10%] bottom-[34%] w-[min(46vw,198px)] lg:left-[clamp(48px,11vw,180px)] lg:bottom-[28%] lg:w-[clamp(172px,20vw,278px)]",
      aspectRatio: "1.08 / 0.78",
      start: 0.16,
      end: 0.76,
      lift: 380,
      sway: 18,
      rotate: 3,
    },
    // 4. Top-Right Olive Sticker (Filter Kaapi Brass Tumbler)
    {
      type: "doodle",
      src: doodles[1].src,
      alt: doodles[1].alt,
      positionClass:
        "right-[-2%] top-[11%] w-[clamp(66px,20vw,96px)] lg:right-[clamp(10px,3.4vw,62px)] lg:top-[11%] lg:w-[clamp(96px,10vw,160px)]",
      start: 0.24,
      end: 0.82,
      lift: 280,
      sway: -16,
      rotate: 7,
    },
    // 5. Center-Low Photo (--center-low — glides directly underneath the spinning plate!)
    {
      type: "photo",
      src: collage[2].src,
      alt: collage[2].alt,
      positionClass:
        "left-[32%] bottom-[7%] w-[min(44vw,188px)] lg:left-[clamp(210px,27vw,420px)] lg:bottom-[7%] lg:w-[clamp(172px,20vw,282px)]",
      aspectRatio: "1 / 1.18",
      start: 0.3,
      end: 0.98,
      lift: 330,
      sway: -10,
      rotate: -2,
    },
    // 6. Right Large Landscape Photo (--right)
    {
      type: "photo",
      src: collage[3].src,
      alt: collage[3].alt,
      positionClass:
        "right-[-12px] bottom-[18%] w-[min(50vw,226px)] lg:right-[clamp(-18px,5vw,86px)] lg:bottom-[10%] lg:w-[clamp(210px,25vw,360px)]",
      aspectRatio: "1.18 / 0.88",
      start: 0.36,
      end: 0.96,
      lift: 360,
      sway: 24,
      rotate: 4,
    },
    // 7. Mid-Right Olive Sticker (Coastal Prawn & Cardamom)
    {
      type: "doodle",
      src: doodles[2].src,
      alt: doodles[2].alt,
      positionClass:
        "right-[-3%] top-[49%] w-[clamp(72px,21vw,98px)] lg:right-[clamp(4px,2.4vw,44px)] lg:top-[48%] lg:w-[clamp(108px,11vw,172px)]",
      start: 0.48,
      end: 1.08,
      lift: 280,
      sway: -18,
      rotate: 9,
    },
    // 8. Bottom-Left Olive Sticker (Brass Vilakku Oil Lamp)
    {
      type: "doodle",
      src: doodles[3].src,
      alt: doodles[3].alt,
      positionClass:
        "left-[-4%] top-[79%] w-[clamp(62px,18vw,82px)] lg:left-[clamp(2px,1.5vw,28px)] lg:top-[74%] lg:w-[clamp(88px,9.5vw,148px)]",
      start: 0.5,
      end: 0.98,
      lift: 300,
      sway: -6,
      rotate: 8,
    },
    // 9. Right-High Portrait Photo (--right-high)
    {
      type: "photo",
      src: collage[4].src,
      alt: collage[4].alt,
      positionClass:
        "right-[10%] bottom-[37%] w-[min(44vw,188px)] lg:right-[clamp(52px,12vw,188px)] lg:bottom-[31%] lg:w-[clamp(172px,20vw,280px)]",
      aspectRatio: "0.86 / 1",
      start: 0.58,
      end: 1.16,
      lift: 410,
      sway: -18,
      rotate: -3,
    },
    // 10. Late Left Olive Sticker (Curry Leaf reprise)
    {
      type: "doodle",
      src: doodles[0].src,
      alt: doodles[0].alt,
      positionClass:
        "left-[5%] top-[33%] w-[clamp(60px,18vw,82px)] lg:left-[clamp(18px,4vw,74px)] lg:top-[34%] lg:w-[clamp(86px,8.8vw,140px)]",
      start: 0.72,
      end: 1.24,
      lift: 260,
      sway: 8,
      rotate: -7,
    },
    // 11. Late Right Olive Sticker (Kaapi Tumbler reprise)
    {
      type: "doodle",
      src: doodles[1].src,
      alt: doodles[1].alt,
      positionClass:
        "right-[-3%] top-[72%] w-[clamp(66px,20vw,94px)] lg:right-[clamp(10px,3vw,58px)] lg:top-[70%] lg:w-[clamp(96px,10vw,156px)]",
      start: 0.72,
      end: 1.22,
      lift: 300,
      sway: -12,
      rotate: 8,
    },
  ];

  useGSAP(
    () => {
      const section = sectionRef.current;
      const plateScene = plateSceneRef.current;
      const plateImg = plateImgRef.current;
      const contentWrap = contentWrapRef.current;
      const progressBar = progressBarRef.current;

      if (!section || !plateScene || !plateImg || !contentWrap || !progressBar) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        gsap.set(plateScene, { xPercent: -50, yPercent: -50, y: 0, scale: 1, autoAlpha: 1 });
        gsap.set(contentWrap, { autoAlpha: 1, y: 0 });
        return;
      }

      let activeIndex = -1;
      let endingLocked = false;

      const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
      const easeOutCubic = (v: number) => 1 - Math.pow(1 - v, 3);
      const easeInOutSine = (v: number) => -(Math.cos(Math.PI * v) - 1) / 2;

      const contentItems = [titleRef.current, scriptRef.current, copyRef.current].filter(Boolean);

      const updateDomText = (idx: number) => {
        const slide = slides[idx];
        if (titleRef.current) titleRef.current.textContent = slide.title;
        if (scriptRef.current) scriptRef.current.textContent = slide.script;
        if (copyRef.current) copyRef.current.textContent = slide.copy;
        if (currentRef.current) currentRef.current.textContent = String(idx + 1).padStart(2, "0");
      };

      const setSlide = (nextIdx: number, animate = true) => {
        if (nextIdx === activeIndex) return;
        activeIndex = nextIdx;
        updateDomText(activeIndex);

        if (!animate) {
          gsap.set(contentItems, { autoAlpha: 1, y: 0, filter: "none" });
          return;
        }

        const isCompact = window.innerWidth < 1024;
        gsap.killTweensOf(contentItems);
        gsap.fromTo(
          contentItems,
          { autoAlpha: 0, y: 10, filter: isCompact ? "none" : "blur(2px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "none",
            duration: 0.46,
            stagger: 0.04,
            ease: "power3.out",
            overwrite: true,
          }
        );
      };

      const applyProgress = (rawProgress: number, animateSlide = true) => {
        const viewportHeight = window.innerHeight || 900;
        const isCompact = window.innerWidth < 1024;
        const swayScale = isCompact ? 0.55 : 1;
        const liftScale = isCompact ? 0.72 : 1;
        const sectionProgress = clamp(rawProgress, 0, 1);

        const entranceProgress = easeOutCubic(clamp(sectionProgress / 0.14, 0, 1));
        const journeyProgress = clamp((sectionProgress - 0.14) / 0.86, 0, 1);
        const slideProgress = clamp((sectionProgress - 0.14) / 0.7, 0, 1);
        const galleryProgress = clamp(sectionProgress / 0.96, 0, 1);
        const contentReveal = easeOutCubic(clamp((sectionProgress - 0.16) / 0.11, 0, 1));
        const contentExitProgress = easeOutCubic(clamp((sectionProgress - 0.86) / 0.05, 0, 1));
        const exitProgress = easeInOutSine(clamp((sectionProgress - 0.88) / 0.12, 0, 1)) * 0.55;
        const plateExitProgress = easeInOutSine(clamp((sectionProgress - 0.87) / 0.13, 0, 1)) * 0.72;

        // Progress bar inside plate
        const progressScale = 1 / slides.length + slideProgress * (1 - 1 / slides.length);
        gsap.set(progressBar, { scaleX: progressScale, transformOrigin: "left center" });

        // Giant Plate Scene (min(94vw, 74dvh, 640px) on mobile -> min(88dvh, 820px) on desktop)
        const plateStartScale = 0.72;
        const plateHeight =
          plateScene.offsetHeight ||
          (isCompact
            ? Math.min(window.innerWidth * 0.94, viewportHeight * 0.74, 640)
            : Math.min(viewportHeight * 0.88, 820));
        const startY = viewportHeight / 2 + (plateHeight * plateStartScale) / 2;
        const exitDistance = viewportHeight / 2 + plateHeight / 2 + 40;
        const exitY = -exitDistance * plateExitProgress;

        gsap.set(plateScene, {
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: (1 - entranceProgress) * startY + exitY,
          scale: plateStartScale + (1 - plateStartScale) * entranceProgress - 0.03 * plateExitProgress,
          autoAlpha: 1,
        });

        // Continuous clockwise rotation of the transparent RGBA porcelain plate rim
        gsap.set(plateImg, {
          rotation: entranceProgress * 220 + journeyProgress * 360 + plateExitProgress * 18,
        });

        // Chapter text swap inside plate center
        const nextIndex = Math.min(slides.length - 1, Math.floor(slideProgress * slides.length));
        if (sectionProgress >= 0.86) {
          if (!endingLocked) {
            endingLocked = true;
            activeIndex = slides.length - 1;
            updateDomText(activeIndex);
            gsap.killTweensOf(contentItems);
            gsap.set(contentItems, { autoAlpha: 1, y: 0, filter: "none" });
          }
        } else {
          endingLocked = false;
          setSlide(nextIndex, animateSlide);
        }

        gsap.set(contentWrap, {
          autoAlpha: contentReveal * (1 - contentExitProgress),
          y: contentExitProgress * -18,
        });

        // Staggered drifting postcard photos (z-10, pass UNDER plate) & olive stickers (z-15)
        floatingItems.forEach((item, i) => {
          const el = floatingRefs.current[i];
          if (!el) return;
          const frameProgress = clamp(
            (galleryProgress - item.start) / Math.max(0.01, item.end - item.start),
            0,
            1
          );
          const eased = easeOutCubic(frameProgress);
          const scaledLift = item.lift * liftScale;
          const entryOffset = viewportHeight * 0.7;
          const exitOffset = viewportHeight * 1.08 + scaledLift;
          const sharedExitOffset = (viewportHeight + scaledLift) * exitProgress;
          const visible = frameProgress > 0 && frameProgress < 1;

          gsap.set(el, {
            autoAlpha: visible ? 1 - exitProgress : 0,
            rotation: item.rotate * eased,
            scale: 0.92 + eased * 0.08,
            x: Math.sin(eased * Math.PI) * item.sway * swayScale,
            y: entryOffset - (entryOffset + exitOffset) * frameProgress - sharedExitOffset,
          });
        });
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        refreshPriority: 5,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(self.progress, true),
        onRefresh: (self) => applyProgress(self.progress, false),
      });

      // Initialize offscreen/resting transforms immediately before `start: "top top"` is reached
      applyProgress(trigger.progress, false);

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="mmPlateJourney"
      className="relative bg-white text-mm-ink h-[460vh]"
    >
      {/* UNIFIED PINNED ROTATING PLATE STAGE (Mobile & Desktop — 1:1 Pier88 Geometry) */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Drifting Postcard Photos (z-10, glide UNDER circular plate) & Transparent Olive Stickers (z-15) */}
        {floatingItems.map((item, idx) => (
          <div
            key={`${item.type}-${idx}`}
            ref={(el) => {
              floatingRefs.current[idx] = el;
            }}
            style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : undefined}
            className={`pointer-events-none absolute ${item.positionClass} ${
              item.type === "photo" ? "z-10" : "z-[15]"
            } opacity-0 will-change-transform`}
          >
            {item.type === "photo" ? (
              <div className="h-full w-full overflow-hidden rounded-[4px] border-[4px] lg:border-[6px] border-white/95 bg-mm-wash shadow-[0_14px_32px_rgba(42,24,16,0.16)] lg:shadow-[0_18px_42px_rgba(42,24,16,0.16)]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-auto object-contain select-none"
              />
            )}
          </div>
        ))}

        {/* Giant Centered Transparent RGBA Porcelain Plate */}
        <div
          ref={plateSceneRef}
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 h-[min(94vw,74dvh,640px)] lg:h-[min(88dvh,820px)] aspect-square -translate-x-1/2 translate-y-[100vh] scale-[0.72] opacity-0 will-change-transform"
        >
          {/* Rotating True-Alpha Porcelain Plate Image */}
          <img
            ref={plateImgRef}
            src={siteData.images.journeyPlate.src}
            alt={siteData.images.journeyPlate.alt}
            className="h-full w-full object-contain select-none will-change-transform drop-shadow-[0_24px_42px_rgba(42,24,16,0.18)]"
          />

          {/* Upright Editorial Typography Centered INSIDE the Hollow Plate */}
          <div
            ref={contentWrapRef}
            className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0"
          >
            <div className="w-[56%] max-w-[290px] lg:w-full lg:max-w-none lg:px-[23%] flex flex-col items-center">
              <h3
                ref={titleRef}
                className="font-display text-[clamp(20px,5.6vw,36px)] lg:text-[clamp(32px,3.2vw,46px)] font-normal uppercase leading-[0.9] tracking-[0.04em] text-mm-ink"
              >
                {slides[0].title}
              </h3>
              <p
                ref={scriptRef}
                className="font-script text-[clamp(19px,5.2vw,34px)] lg:text-[clamp(30px,3vw,42px)] leading-[0.7] lg:leading-[0.55] text-mm-botanical mt-0.5 mb-2.5 lg:mb-4"
              >
                {slides[0].script}
              </p>
              <p
                ref={copyRef}
                className="text-[10.5px] sm:text-[11.5px] lg:text-[12.5px] leading-[1.42] lg:leading-[1.48] text-mm-ink/75 max-w-full lg:max-w-[270px]"
              >
                {slides[0].copy}
              </p>

              {/* Horizontal Slim Counter: 01 [━━━━━━──] 05 */}
              <div className="mt-3.5 lg:mt-8 flex w-[min(145px,76%)] lg:w-[200px] items-center gap-2.5 lg:gap-3 text-[10px] lg:text-[10.5px] font-medium tracking-[0.14em] tabular-nums text-mm-ink/70">
                <span ref={currentRef}>01</span>
                <div className="relative h-[1.5px] flex-1 bg-mm-ink/15 overflow-hidden">
                  <div
                    ref={progressBarRef}
                    className="absolute inset-0 bg-mm-accent origin-left"
                  />
                </div>
                <span>{String(slides.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
