"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import siteData from "@/data/site.json";

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-mm-ink/15 bg-mm-paper/95 backdrop-blur-md px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href={siteData.brand.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-mm-ink/30 text-xs font-medium uppercase tracking-[0.14em] text-mm-ink active:scale-[0.98]"
        >
          <Phone className="size-3.5" strokeWidth={1.5} />
          Call
        </a>
        <Link
          href="/reservations"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-mm-accent text-xs font-medium uppercase tracking-[0.14em] text-white active:scale-[0.98]"
        >
          <CalendarCheck className="size-3.5" strokeWidth={1.5} />
          Reserve
        </Link>
      </div>
    </div>
  );
}
