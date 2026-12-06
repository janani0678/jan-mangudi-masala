"use client";

import Link from "next/link";
import {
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

export function Footer() {
  return (
    <footer className="relative bg-mm-dark text-mm-paper pt-20 pb-28 md:pb-14 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(181,137,61,0.13),transparent_58%)]"
      />
      <span className="mm-light-wash opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-[var(--gutter-x)]">
        {/* Heading Block */}
        <div className="mb-12 md:mb-16 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-mm-brass mb-3">
            {siteData.footer.heading}
          </p>
          <h2 className="font-display text-3xl md:text-5xl uppercase leading-[1.08] text-mm-paper">
            {siteData.footer.subheading}
          </h2>
        </div>

        {/* 4 Expandable Panels (First Open by Default, Matching Pier88 Script #21) */}
        <Accordion
          type="single"
          collapsible
          defaultValue={siteData.footer.panels[0].id}
          className="border-t border-white/25"
        >
          {siteData.footer.panels.map((panel) => {
            const Icon = PANEL_ICONS[panel.id];
            return (
            <AccordionItem key={panel.id} value={panel.id}>
              <AccordionTrigger className="font-display text-2xl md:text-4xl uppercase tracking-[0.03em] text-mm-paper hover:text-mm-brass">
                <span className="flex items-center gap-4 md:gap-5">
                  {Icon && (
                    <span className="inline-flex size-9 md:size-11 shrink-0 items-center justify-center rounded-full border border-[rgba(181,137,61,0.35)] text-mm-brass">
                      <Icon className="size-4 md:size-5" strokeWidth={1.4} />
                    </span>
                  )}
                  {panel.title}
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end pt-1">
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
        <div className="mt-16 flex flex-col gap-8 border-t border-white/15 pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="font-display text-2xl uppercase tracking-[0.16em] text-white"
            >
              {siteData.brand.name}
            </Link>
            <p className="mt-2 text-xs text-white/55">
              {siteData.brand.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-white/75">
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

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[11px] text-white/45">
          <p>© {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.</p>
          <p>Crafted by {siteData.brand.studio}</p>
        </div>
      </div>
    </footer>
  );
}
