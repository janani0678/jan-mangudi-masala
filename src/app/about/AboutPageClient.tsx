"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function AboutPageClient() {
  const cards = siteData.about.teamCards;
  const wrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const section3TrackRef = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLElement>(null);
  const cardStageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Section 1 -> Section 2 cover-on-scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const wrap = wrapRef.current;
    const hero = heroRef.current;
    const content = heroContentRef.current;
    const overlay = heroOverlayRef.current;
    const cover = coverRef.current;
    if (!wrap || !hero || !content || !overlay || !cover) return;

    const ctx = gsap.context(() => {
      const getPeek = () => {
        const mt = Math.abs(parseFloat(getComputedStyle(cover).marginTop));
        return Number.isFinite(mt) && mt > 0 ? mt : 16;
      };

      gsap.set(cover, {
        scaleX: 0.82,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        transformOrigin: "center bottom",
        willChange: "transform, border-radius",
      });
      gsap.set(content, { willChange: "transform" });
      gsap.set(overlay, { opacity: 0, willChange: "opacity" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => "+=" + Math.max(1, hero.offsetHeight - getPeek()),
          scrub: 0.6,
          invalidateOnRefresh: true,
          onLeave: () => cover.classList.add("is-flat"),
          onEnterBack: () => cover.classList.remove("is-flat"),
          onRefresh: (self) => cover.classList.toggle("is-flat", self.progress >= 1),
        },
        defaults: { ease: "power2.out" },
      });

      tl.to(
        cover,
        {
          scaleX: 1,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          duration: 0.45,
        },
        0
      );

      tl.to(overlay, { opacity: 0.8, duration: 1 }, 0);
      tl.to(content, { yPercent: -9, duration: 1 }, 0);
    }, wrap);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);

  // Section 3: pile -> spread (zoom out) -> hold -> zoom in.
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const track = section3TrackRef.current;
    const sticky = section3Ref.current;
    const stage = cardStageRef.current;
    const items = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!track || !sticky || !stage || items.length !== cards.length) return;

    const ctx = gsap.context(() => {
      let mobile = false;
      let gap = 16;
      let arc = 0;
      let cardW = 120;

      const layout = () => {
        const vw = window.innerWidth;
        const stageW = stage.clientWidth;
        const stageH = stage.clientHeight;
        mobile = vw < 600;
        gap = Math.min(24, Math.max(12, vw * 0.016));

        // Width first, then measure the real card height (image + visible text).
        const setWidth = (value: number) => {
          cardW = value;
          items.forEach((el) => {
            el.style.width = `${value}px`;
          });
        };

        const measure = () =>
          Math.max(...items.map((el) => el.offsetHeight || 0));

        const rows = mobile ? 2 : 1;
        const fitWidth = () => {
          const colW = mobile
            ? Math.min(vw * 0.28, (stageW - 2 * gap) / 3)
            : (stageW - 4 * gap) / 5;
          setWidth(Math.max(44, Math.min(colW, stageH * 0.72)));
          // Leave room for the max 1.04 zoom and the gentle arc.
          const budget = stageH - (mobile ? gap : 0);
          for (let i = 0; i < 8; i += 1) {
            const totalH = rows * measure() + (rows - 1) * gap;
            if (totalH * 1.04 <= budget) break;
            setWidth(cardW * 0.94);
          }
        };

        fitWidth();
        if (!mobile) {
          // A 3deg tilt plus the 4% zoom needs a little more than the base gap.
          const safeGap = Math.max(
            gap,
            measure() * Math.sin(Math.PI / 60) + cardW * 0.04 + 4
          );
          if (safeGap > gap + 0.5) {
            gap = safeGap;
            fitWidth();
          }
        }
        const cardH = measure();

        if (mobile) {
          const topY = -(cardH + gap) / 2;
          const bottomY = (cardH + gap) / 2;
          const step = cardW + gap;
          const mobileOrder = [0, 1, 2, 3, 4];
          mobileOrder.forEach((idx) => {
            const el = items[idx] as any;
            if (idx < 3) {
              const d = idx - 1;
              el._mmX = d * step;
              el._mmY = topY;
              el._mmR = d * 3;
            } else {
              const d = idx - 3 - 0.5;
              el._mmX = d * step;
              el._mmY = bottomY;
              el._mmR = d * 3;
            }
          });
        } else {
          const mid = (items.length - 1) / 2;
          arc = Math.min(8, stageH * 0.014);
          items.forEach((el, idx) => {
            const d = idx - mid;
            (el as any)._mmX = d * (cardW + gap);
            (el as any)._mmY = Math.abs(d) * arc - arc * mid;
            (el as any)._mmR = (d / (mid || 1)) * 3;
          });
        }
      };

      const setPile = () => {
        const mid = (items.length - 1) / 2;
        items.forEach((el, idx) => {
          const d = idx - mid;
          gsap.set(el, {
            xPercent: -50,
            yPercent: -50,
            x: d * 5,
            y: Math.abs(d) * 4,
            rotation: d * 1.2,
            scale: 1.06,
            zIndex: idx + 1,
            force3D: true,
            transformOrigin: "center center",
          });
        });
      };

      const reset = () => {
        layout();
        setPile();
      };
      reset();

      // The wrapper height is 100svh (stage) + spread + hold + 100svh (footer
      // cover). Scrub the cards across the sticky travel only, so the zoom in
      // lines up with the footer rising over the parked Section 3.
      const stickyTravel = () =>
        Math.max(1, track.offsetHeight - window.innerHeight);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: () => "+=" + stickyTravel(),
          scrub: 1,
          invalidateOnRefresh: true,
          onRefreshInit: reset,
        },
        defaults: { ease: "power2.inOut" },
      });

      // Center outward stagger (2,1,3,0,4 for five cards).
      const order = [2, 1, 3, 0, 4].filter((i) => i < items.length);
      order.forEach((idx, rank) => {
        const el = items[idx] as any;
        tl.to(
          el,
          {
            x: () => el._mmX || 0,
            y: () => el._mmY || 0,
            rotation: () => el._mmR || 0,
            scale: 0.96,
            duration: 1,
          },
          rank * 0.12
        );
      });

      // Spread (1.06 -> 0.96), then hold, then zoom back in (0.96 -> 1.04)
      // while the footer curtain rises over the final 100svh.
      const spreadEnd = 1.48;
      const hold = 0.5;
      const zoomStart = spreadEnd + hold;
      tl.to({}, { duration: hold }, spreadEnd);
      tl.to(items, { scale: 1.04, duration: 1 }, zoomStart);
    }, track);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", refresh);
    window.addEventListener("load", refresh);
    const imgs = Array.from(sticky.querySelectorAll("img"));
    imgs.forEach((img) => img.addEventListener("load", refresh));
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      window.removeEventListener("resize", refresh);
      window.removeEventListener("load", refresh);
      imgs.forEach((img) => img.removeEventListener("load", refresh));
      ctx.revert();
    };
  }, [cards.length]);

  return (
    <div ref={wrapRef} className="relative bg-mm-dark">
      {/* Section 1: pinned full-screen hero */}
      <section
        ref={heroRef}
        className="sticky top-0 z-0 h-[100svh] w-full overflow-hidden bg-mm-dark text-white"
        aria-label="About hero"
      >
        <div ref={heroContentRef} className="absolute inset-0">
          <img
            src={siteData.images.aboutHero.src}
            alt={siteData.images.aboutHero.alt}
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mm-dark/80 via-mm-dark/35 to-mm-dark/45" />
          <span className="mm-light-wash" aria-hidden="true" />
          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1280px] items-end px-[var(--gutter-x)] pb-20 md:pb-24 pt-32">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mm-brass mb-3">
                {siteData.about.heroEyebrow}
              </p>
              <h1 className="font-display text-[clamp(42px,6vw,88px)] font-normal uppercase leading-[0.94] text-white">
                {siteData.about.heroTitle}
              </h1>
              <p className="mt-5 max-w-xl text-sm md:text-base leading-relaxed text-white/80">
                {siteData.about.heroIntro}
              </p>
            </div>
          </div>
        </div>
        <div
          ref={heroOverlayRef}
          className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0"
          aria-hidden="true"
        />
      </section>

      {/* Sheet that covers the hero on scroll */}
      <div
        ref={coverRef}
        className="mm-about-cover relative z-[2] bg-mm-paper shadow-[0_-24px_80px_rgba(0,0,0,0.28)]"
      >
        {/* Reveal: Section 2 (moving) over Section 3 (stationary) */}
        <div className="relative">
          {/* Section 2 — A Southern Welcome (moving layer, on top) */}
          <section
            id="s2"
            className="relative z-[2] flex min-h-0 w-full items-center overflow-x-clip bg-mm-paper py-10 text-mm-ink md:min-h-[100svh] md:py-[var(--section-py)]"
          >
            {[
              {
                src: "/images/about-kolam-top-right.png?v=2",
                style: {
                  top: "clamp(12px, 2vw, 28px)",
                  right: "clamp(12px, 2vw, 28px)",
                },
              },
              {
                src: "/images/about-kolam-bottom-left.png?v=2",
                style: {
                  bottom: "clamp(12px, 2vw, 28px)",
                  left: "clamp(12px, 2vw, 28px)",
                },
              },
            ].map((kolam) => (
              <img
                key={kolam.src}
                src={kolam.src}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute z-0 h-auto w-[clamp(86px,20vw,132px)] md:w-[clamp(140px,15vw,210px)] opacity-75 lg:opacity-90 select-none"
                style={kolam.style}
                loading="lazy"
                draggable={false}
              />
            ))}
            <div className="relative z-[1] mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 px-[var(--gutter-x)] lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-mm-soft">
                  {siteData.about.welcome.eyebrow}
                </p>
                <h2 className="font-display text-3xl md:text-5xl uppercase leading-[1.08]">
                  {siteData.about.welcome.title}
                </h2>
                <p className="font-script text-3xl md:text-4xl text-mm-botanical">
                  {siteData.about.welcome.script}
                </p>
                <p className="text-sm md:text-base leading-relaxed text-mm-soft max-w-lg pt-2">
                  {siteData.about.welcome.copy}
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <img
                  src={siteData.images.journeyCollage[3].src}
                  alt={siteData.images.journeyCollage[3].alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-image object-cover mt-8"
                />
                <img
                  src={siteData.images.journeyCollage[2].src}
                  alt={siteData.images.journeyCollage[2].alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-image object-cover"
                />
              </div>
            </div>
          </section>

          {/* Section 3 — The People & Craft: parked stage, pile -> spread -> zoom */}
          <div id="s3-wrap" ref={section3TrackRef}>
            <section
              id="s3"
              ref={section3Ref}
              className="w-full overflow-x-clip bg-mm-sand text-mm-ink"
              aria-label="The People & Craft"
            >
              <div className="mx-auto flex h-full max-w-[1280px] flex-col px-[var(--gutter-x)] pt-[calc(var(--header-h)+8px)] pb-6 md:pt-[calc(var(--header-h)+clamp(24px,5svh,56px))] md:pb-[max(var(--section-py),calc(env(safe-area-inset-bottom)+96px))]">
                <div className="max-w-2xl shrink-0">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-mm-soft mb-1.5 md:mb-2.5">
                    The People & Craft
                  </p>
                  <h2 className="font-display text-3xl md:text-5xl uppercase leading-[1.06]">
                    Stories Behind the Table
                  </h2>
                </div>

                <div ref={cardStageRef} className="relative min-h-[340px] flex-1 md:min-h-0">
                  {cards.map((card, idx) => (
                    <div
                      key={card.title}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      data-card="true"
                      className="absolute left-1/2 top-1/2 rounded-card border border-mm-line bg-white p-1.5 md:p-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.10)] will-change-transform"
                      style={{ zIndex: idx + 1 }}
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        draggable={false}
                        className="aspect-[4/5] w-full rounded-image object-cover"
                      />
                      <div className="px-0.5 pt-1.5 md:pt-2.5">
                        <p className="text-[7px] md:text-[10px] uppercase tracking-[0.12em] text-mm-accent break-words">
                          {card.label}
                        </p>
                        <h3 className="font-display text-[9px] md:text-sm uppercase leading-tight text-mm-ink break-words">
                          {card.title}
                        </h3>
                      </div>
                      <p className="sr-only">{card.copy}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
