"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import siteData from "@/data/site.json";

const ON_THRESHOLD = 36;
const OFF_THRESHOLD = 2;
const STATE_LOCK_MS = 260;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const lockUntilRef = useRef(0);
  const isActiveRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const normalizedPath = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
  const isLightHero =
    normalizedPath === "/" ||
    normalizedPath === "/about" ||
    normalizedPath === "/gallery" ||
    normalizedPath === "/events" ||
    normalizedPath === "/reservations" ||
    normalizedPath === "/contact";

  useEffect(() => {
    let ticking = false;

    const isInsideIntro = (y: number) => {
      if (document.documentElement.getAttribute("data-mm-intro") === "active") {
        return true;
      }
      if (normalizedPath !== "/") return false;
      const introEl = document.getElementById("introTrack");
      if (!introEl || introEl.offsetHeight <= 0) return false;
      const scrollable = Math.max(1, introEl.offsetHeight - window.innerHeight);
      return y < introEl.offsetTop + scrollable * 0.96;
    };

    const updateGlass = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (isInsideIntro(y)) {
        if (isActiveRef.current) {
          isActiveRef.current = false;
          setScrolled(false);
        }
        ticking = false;
        return;
      }

      const now = performance.now();
      if (now < lockUntilRef.current) {
        ticking = false;
        return;
      }

      if (!isActiveRef.current && y > ON_THRESHOLD) {
        isActiveRef.current = true;
        setScrolled(true);
        lockUntilRef.current = now + STATE_LOCK_MS;
      } else if (isActiveRef.current && y <= OFF_THRESHOLD) {
        isActiveRef.current = false;
        setScrolled(false);
        lockUntilRef.current = now + STATE_LOCK_MS;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateGlass);
      }
    };

    const observer = new MutationObserver(() => updateGlass());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mm-intro"],
    });

    updateGlass();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [normalizedPath]);

  useEffect(() => {
    setOverlayOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && overlayOpen) {
        setOverlayOpen(false);
      }
    };
    if (overlayOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
      setTimeout(() => closeBtnRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [overlayOpen]);

  const textColor = scrolled ? "text-mm-ink" : isLightHero ? "text-white" : "text-mm-ink";

  return (
    <>
      <header
        className={`mm-header fixed top-0 inset-x-0 z-50 ${
          scrolled ? "scrolled-glass py-3.5" : "py-5 md:py-6"
        } ${textColor}`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-[var(--gutter-x)]">
          {/* Left Link: 3-Line Overlay Trigger + MENU */}
          <div className="flex flex-1 items-center justify-start gap-2 md:gap-4">
            <button
              type="button"
              onClick={() => setOverlayOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={overlayOpen}
              className={`inline-flex size-12 items-center justify-center transition-opacity duration-200 hover:opacity-70 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-accent md:size-14 text-[var(--footer-brown,#3B2314)] ${
                scrolled || !isLightHero ? "md:text-[var(--footer-brown,#3B2314)]" : "md:text-white"
              }`}
            >
              <Menu className="size-6 md:size-7" strokeWidth={2.25} />
            </button>
            <Link
              href="/menu"
              className="text-sm font-bold uppercase tracking-[0.16em] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current md:text-base py-2"
            >
              Menu
            </Link>
          </div>

          {/* Center Wordmark -> Swaps to Compact Monogram on Scroll */}
          <div className="flex flex-1 items-center justify-center">
            <Link
              href="/"
              aria-label={siteData.brand.name}
              className="relative flex items-center justify-center py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current"
            >
              <span
                className={`font-display text-xl md:text-2xl uppercase tracking-[0.14em] whitespace-nowrap transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  scrolled ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"
                }`}
              >
                {siteData.brand.name}
              </span>
              <span
                aria-hidden={!scrolled}
                className={`absolute inset-0 flex items-center justify-center font-display text-lg uppercase tracking-[0.2em] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  scrolled ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                <span className="inline-flex size-9 items-center justify-center rounded-full border border-mm-ink/30 text-sm">
                  {siteData.brand.monogram}
                </span>
              </span>
            </Link>
          </div>

          {/* Right Link: FIND US */}
          <div className="flex flex-1 items-center justify-end">
            <Link
              href="/contact"
              className={`text-sm font-bold uppercase tracking-[0.16em] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current md:text-base py-2 text-[var(--footer-brown,#3B2314)] ${
                scrolled || !isLightHero ? "md:text-[var(--footer-brown,#3B2314)]" : "md:text-white"
              }`}
            >
              Find Us
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Staggered Overlay (Pier88 Aura Popup Nav v2 timing) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!overlayOpen}
        className={`fixed inset-0 z-[100] bg-mm-dark text-mm-paper transition-[opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          overlayOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-between px-[var(--gutter-x)] py-6 md:py-8 overflow-y-auto">
          {/* Overlay Top Bar */}
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <Link
              href="/"
              onClick={() => setOverlayOpen(false)}
              className="font-display text-xl uppercase tracking-[0.16em] text-mm-paper"
            >
              {siteData.brand.name}
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setOverlayOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-brass"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Overlay Center: Staggered Nav Links + 3 Preview Image Columns */}
          <div className="my-auto grid grid-cols-1 gap-10 py-8 lg:grid-cols-12 lg:items-center">
            <nav className="lg:col-span-6 flex flex-col gap-3 md:gap-4" aria-label="Full screen navigation">
              {siteData.navigation.overlayLinks.map((item, idx) => (
                <div
                  key={item.href}
                  style={{
                    transitionDelay: overlayOpen ? `${160 + idx * 42}ms` : "0ms",
                    transitionTimingFunction: "cubic-bezier(0.14, 0.85, 0.2, 1)",
                  }}
                  className={`transition-[opacity,transform] duration-[560ms] ${
                    overlayOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
                  }`}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOverlayOpen(false)}
                    className={`mm-overlay-link font-display text-3xl md:text-5xl uppercase tracking-[0.04em] ${
                      pathname === item.href ? "text-mm-brass" : "text-mm-paper"
                    }`}
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
              <div
                style={{
                  transitionDelay: overlayOpen
                    ? `${160 + siteData.navigation.overlayLinks.length * 42}ms`
                    : "0ms",
                  transitionTimingFunction: "cubic-bezier(0.14, 0.85, 0.2, 1)",
                }}
                className={`mt-2 flex flex-wrap gap-6 transition-[opacity,transform] duration-[560ms] ${
                  overlayOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
                }`}
              >
                <a
                  href={siteData.brand.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-mm-brass hover:text-white transition-colors"
                >
                  Get Directions <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={siteData.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-white/75 hover:text-white transition-colors"
                >
                  Instagram <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </nav>

            {/* 3 Staggered Preview Images (Desktop) */}
            <div className="hidden lg:grid lg:col-span-6 grid-cols-3 gap-4 items-end">
              {siteData.navigation.overlayPreviews.map((img, idx) => (
                <div
                  key={img.src}
                  style={{
                    transitionDelay: overlayOpen ? `${320 + idx * 70}ms` : "0ms",
                    transitionTimingFunction: "cubic-bezier(0.08, 0.94, 0.12, 1)",
                  }}
                  className={`overflow-hidden rounded-image border border-white/10 transition-[opacity,transform] duration-[1400ms] ${
                    overlayOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
                  } ${idx === 1 ? "mb-8" : ""}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Overlay Bottom Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/70">
            <a href={`mailto:${siteData.brand.email}`} className="hover:text-white transition-colors">
              {siteData.brand.email}
            </a>
            <div className="flex items-center gap-5">
              <a
                href={siteData.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <MessageCircle className="size-4" strokeWidth={1.5} />
                WhatsApp
              </a>
              <a
                href={siteData.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Instagram className="size-4" strokeWidth={1.5} />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
