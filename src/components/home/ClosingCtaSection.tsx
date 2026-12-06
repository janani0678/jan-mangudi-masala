"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import siteData from "@/data/site.json";

gsap.registerPlugin(ScrollTrigger);

export function ClosingCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.to(bgRef.current, {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="mmClosingCta"
      className="relative min-h-[82svh] md:min-h-[92svh] w-full overflow-hidden bg-mm-dark text-white flex items-center justify-center"
    >
      <img
        ref={bgRef}
        src={siteData.images.closingVideo.src}
        alt={siteData.images.closingVideo.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-70 will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-mm-dark/50 via-mm-dark/45 to-mm-dark/80" />
      <span className="mm-light-wash" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-3xl px-[var(--gutter-x)] text-center">
        <h2 className="font-display text-[clamp(40px,4.8vw,64px)] font-normal uppercase leading-[0.94] text-white">
          {siteData.home.closingCta.title}
        </h2>
        <p className="mt-3 font-script text-[clamp(34px,4vw,54px)] leading-[0.7] text-mm-brass">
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
    </section>
  );
}
