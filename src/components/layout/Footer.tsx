"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Instagram,
  MessageCircle,
  MapPin,
  BookOpen,
  Images,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import siteData from "@/data/site.json";

const PANEL_ICONS: Record<string, LucideIcon> = {
  "our-story": BookOpen,
  gallery: Images,
  events: CalendarDays,
  instagram: Instagram,
};

function FooterIdentity({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex flex-col border-t border-white/15 md:flex-row md:items-center md:justify-between ${
        compact ? "gap-5 pt-6 md:gap-8 md:pt-10" : "gap-8 pt-10"
      }`}
    >
      <div>
        <Link
          href="/"
          className="font-display text-2xl uppercase tracking-[0.16em] text-white"
        >
          {siteData.brand.name}
        </Link>
        <p className="mt-2 text-xs text-white/55">{siteData.brand.address}</p>
      </div>

      <div
        className={`flex flex-wrap items-center text-xs text-white/75 ${
          compact ? "gap-x-5 gap-y-2" : "gap-6"
        }`}
      >
        <a
          href={`mailto:${siteData.brand.email}`}
          className="hover:text-white transition-colors"
        >
          {siteData.brand.email}
        </a>
        <a
          href={siteData.brand.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
        >
          <MapPin className="size-4" strokeWidth={1.5} />
          Directions
        </a>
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
  );
}

function FooterCopyright({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-4 text-[11px] text-white/45 ${
        compact ? "mt-4 md:mt-8" : "mt-8"
      }`}
    >
      <p>
        &copy; {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.
      </p>
      <p>Crafted by {siteData.brand.studio}</p>
    </div>
  );
}

function SiteFooter() {
  return (
    <>
      {/* Closing Architectural Bookend: Hero Twilight Courtyard above Footer */}
      <section
        aria-label={siteData.images.heroPoster.alt}
        className="relative z-[1] w-full overflow-hidden bg-[var(--footer-brown,#3B2314)]"
      >
        <div className="relative h-[44svh] min-h-[280px] w-full md:h-[62svh] md:min-h-[420px]">
          <img
            src={siteData.images.heroPoster.src}
            alt={siteData.images.heroPoster.alt}
            loading="lazy"
            decoding="async"
            className="block h-full w-full object-cover object-center"
          />
          {/* Smooth top blend from closing section/footer brown into the courtyard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-[var(--footer-brown,#3B2314)] via-[rgba(59,35,20,0.55)] to-transparent"
          />
          {/* Smooth bottom blend into the footer brown (#3B2314) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[var(--footer-brown,#3B2314)] via-[rgba(59,35,20,0.55)] to-transparent"
          />
        </div>
      </section>

      <footer className="relative z-[1] bg-[var(--footer-brown,#3B2314)] text-mm-paper pt-20 pb-12 md:pb-14 overflow-hidden [--row-pad-x:clamp(16px,3vw,40px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(181,137,61,0.13),transparent_58%)]"
      />
      <span className="mm-light-wash opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-[var(--gutter-x)]">
        {/* Heading Block */}
        <div className="mb-12 md:mb-16 max-w-2xl" style={{ paddingInline: "var(--row-pad-x)" }}>
          <p className="text-[11px] uppercase tracking-[0.2em] text-mm-brass mb-3">
            {siteData.footer.heading}
          </p>
          <h2 className="font-display text-3xl md:text-5xl uppercase leading-[1.08] text-mm-paper">
            {siteData.footer.subheading}
          </h2>
        </div>

        {/* 4 Expandable Panels */}
        <Accordion
          type="single"
          collapsible
          defaultValue={siteData.footer.panels[0].id}
          className="border-t border-white/25"
        >
          {siteData.footer.panels.map((panel, index) => {
            const Icon = PANEL_ICONS[panel.id];
            return (
              <AccordionItem key={panel.id} value={panel.id} className="border-b border-white/25">
                <AccordionTrigger className="font-display text-2xl md:text-4xl uppercase tracking-[0.03em] text-mm-paper hover:text-mm-brass py-0 min-h-[var(--row-bar-h)]" style={{ paddingInline: "var(--row-pad-x)" }}>
                  <span className="flex items-center gap-4 md:gap-5 pr-4">
                    {Icon && (
                      <span className="inline-flex size-9 md:size-11 shrink-0 items-center justify-center rounded-full border border-[rgba(181,137,61,0.35)] text-mm-brass">
                        <Icon className="size-4 md:size-5" strokeWidth={1.4} />
                      </span>
                    )}
                    {panel.title}
                  </span>
                  <span className="ml-auto pl-4 font-display text-xs md:text-sm uppercase tracking-[0.2em] text-mm-brass/80 shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end pt-1 pb-6 md:pb-10" style={{ paddingInline: "var(--row-pad-x)" }}>
                    <div className="md:col-span-8 space-y-3">
                      <h3 className="text-base md:text-lg font-medium text-white">
                        {panel.headline}
                      </h3>
                      <p className="text-sm leading-relaxed text-white/70 max-w-xl">
                        {panel.copy}
                      </p>
                    </div>
                    <div className="md:col-span-4 md:flex md:justify-end">
                      {panel.external ? (
                        <a
                          href={panel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-mm-brass hover:text-white transition-colors py-2"
                        >
                          {panel.ctaLabel}
                          <ChevronRight className="size-4" strokeWidth={1.5} />
                        </a>
                      ) : (
                        <Link
                          href={panel.href}
                          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-mm-brass hover:text-white transition-colors py-2"
                        >
                          {panel.ctaLabel}
                          <ChevronRight className="size-4" strokeWidth={1.5} />
                        </Link>
                      )}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        {/* Bottom Identity & Utility Bar */}
        <div className="mt-16" style={{ paddingInline: "var(--row-pad-x)" }}>
          <FooterIdentity />
          <FooterCopyright />
        </div>
      </div>
    </footer>
    </>
  );
}

function AboutFooter() {
  const panels = siteData.footer.panels;
  const [openId, setOpenId] = useState<string>(panels[0]?.id ?? "");
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const innerRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Keep heights in sync (open panel follows content size; closed panels are 0).
  useEffect(() => {
    const update = () => {
      panels.forEach((panel) => {
        const el = panelRefs.current[panel.id];
        const inner = innerRefs.current[panel.id];
        if (!el || !inner) return;
        if (panel.id === openId) {
          el.style.height = `${inner.scrollHeight}px`;
        } else {
          el.style.height = "0px";
        }
      });
    };

    update();
    const ro = new ResizeObserver(update);
    panels.forEach((panel) => {
      const inner = innerRefs.current[panel.id];
      if (inner) ro.observe(inner);
    });
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [openId, panels]);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <footer id="footer" className="text-mm-paper pt-16 md:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(181,137,61,0.13),transparent_58%)]"
      />
      <span className="mm-light-wash opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-[var(--gutter-x)]">
        {/* Heading Block */}
        <div className="mb-10 md:mb-14 max-w-2xl" style={{ paddingInline: "var(--row-pad-x)" }}>
          <p className="text-[11px] uppercase tracking-[0.2em] text-mm-brass mb-3">
            {siteData.footer.heading}
          </p>
          <h2 className="font-display text-3xl md:text-5xl uppercase leading-[1.08] text-mm-paper">
            {siteData.footer.subheading}
          </h2>
        </div>

        {/* Vertical accordion: rows in normal document flow. */}
        <div className="mm-footer-rows border-t border-white/25">
          {panels.map((panel, index) => {
            const Icon = PANEL_ICONS[panel.id];
            const isOpen = openId === panel.id;
            const contentId = `footer-panel-${panel.id}`;

            return (
              <div key={panel.id} className="mm-footer-row border-b border-white/25">
                <button
                  type="button"
                  className="mm-footer-bar flex w-full items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => toggle(panel.id)}
                >
                  <span className="flex min-w-0 items-center gap-4 md:gap-5">
                    {Icon && (
                      <span className="inline-flex size-9 md:size-11 shrink-0 items-center justify-center rounded-full border border-[rgba(181,137,61,0.35)] text-mm-brass">
                        <Icon className="size-4 md:size-5" strokeWidth={1.4} />
                      </span>
                    )}
                    <span className="font-display text-2xl md:text-4xl uppercase tracking-[0.03em] text-mm-paper">
                      {panel.title}
                    </span>
                  </span>
                  <span className="ml-4 flex shrink-0 items-center gap-3 md:gap-5">
                    <span className="font-display text-xs md:text-sm uppercase tracking-[0.2em] text-mm-brass/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ChevronDown
                      className={`size-5 text-mm-brass/80 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "rotate-180" : ""}`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <div
                  id={contentId}
                  ref={(el) => {
                    panelRefs.current[panel.id] = el;
                  }}
                  className="mm-footer-panel"
                  aria-hidden={!isOpen}
                >
                  <div
                    ref={(el) => {
                      innerRefs.current[panel.id] = el;
                    }}
                    className="mm-footer-panel-inner pb-6 md:pb-10 pt-1"
                  >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end md:gap-6">
                      <div className="md:col-span-8 space-y-3">
                        <h3 className="text-base md:text-lg font-medium text-white">
                          {panel.headline}
                        </h3>
                        <p className="text-sm leading-relaxed text-white/70 max-w-xl">
                          {panel.copy}
                        </p>
                      </div>
                      <div className="md:col-span-4 md:flex md:justify-end">
                        {panel.external ? (
                          <a
                            href={panel.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-mm-brass hover:text-white transition-colors py-2"
                          >
                            {panel.ctaLabel}
                            <ChevronRight className="size-4" strokeWidth={1.5} />
                          </a>
                        ) : (
                          <Link
                            href={panel.href}
                            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-mm-brass hover:text-white transition-colors py-2"
                          >
                            {panel.ctaLabel}
                            <ChevronRight className="size-4" strokeWidth={1.5} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 md:mt-14" style={{ paddingInline: "var(--row-pad-x)" }}>
          <FooterIdentity compact />
          <FooterCopyright compact />
        </div>
      </div>
    </footer>
  );
}

export function Footer() {
  const pathname = usePathname();
  const isAbout = pathname === "/about" || pathname === "/about/";

  return isAbout ? <AboutFooter /> : <SiteFooter />;
}
