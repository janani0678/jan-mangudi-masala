"use client";

import { useState } from "react";
import { MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { SubpageHero } from "@/components/layout/SubpageHero";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import siteData from "@/data/site.json";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export function ReservationsPageClient() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "19:30",
    guests: "4",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(siteData.brand.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <SubpageHero
        eyebrow="Reservations"
        title="Your Table Awaits"
        intro="Reserve your table for morning tiffin, long banana-leaf virundhu lunches, or lantern-lit dinners at Mangudi Masala."
        imageSrc={siteData.images.reservationsHero.src}
        imageAlt={siteData.images.reservationsHero.alt}
      />

      <section className="bg-mm-paper text-mm-ink py-[var(--section-py)]">
        <div className="mx-auto max-w-[1140px] px-[var(--gutter-x)] grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Dining Notes + Direct WhatsApp */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-mm-soft mb-2">
                Instant Booking
              </p>
              <h2 className="font-display text-3xl uppercase text-mm-ink">
                Plan Your Visit
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mm-soft">
                For same-day seating or private courtyard gatherings of 10 or more guests, message our dining desk directly on WhatsApp.
              </p>
            </div>

            <a
              href={siteData.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-mm-botanical px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-mm-ink"
            >
              <MessageCircle className="size-4" strokeWidth={1.5} />
              Book via WhatsApp
            </a>

            <div className="border-t border-mm-ink/[12%] pt-6 space-y-2 text-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-mm-soft mb-3">
                Opening Hours
              </p>
              {siteData.brand.hours.map((h) => (
                <div key={h.day} className="flex justify-between text-mm-ink/85">
                  <span>{h.day}</span>
                  <span className="tabular-nums text-mm-soft">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Reservation Form (POSTs to Formspree) */}
          <div className="lg:col-span-7 rounded-card border border-mm-ink/[12%] bg-mm-sand/60 p-6 md:p-10">
            {status === "success" ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="size-10 text-mm-botanical mx-auto" strokeWidth={1.5} />
                <h3 className="font-display text-3xl uppercase text-mm-ink">
                  Request Received
                </h3>
                <p className="text-sm text-mm-soft max-w-md mx-auto">
                  Thank you, {form.name}. Our Madurai courtyard host will confirm your table for {form.guests} guests on {form.date || "your selected date"} at {form.time} shortly.
                </p>
                <Button variant="secondary" onClick={() => setStatus("idle")}>
                  Make Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {status === "error" && (
                  <div className="flex items-start gap-3 rounded-form border border-mm-accent/40 bg-mm-accent/10 p-4 text-sm text-mm-accent">
                    <AlertCircle className="size-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <p>
                      Something went wrong sending your request. Please try again, or book directly via WhatsApp above.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="res-name">Full Name</Label>
                    <Input
                      id="res-name"
                      name="name"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="res-phone">Phone / WhatsApp</Label>
                    <Input
                      id="res-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <Label htmlFor="res-date">Date</Label>
                    <Input
                      id="res-date"
                      name="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="res-time">Time</Label>
                    <Input
                      id="res-time"
                      name="time"
                      type="time"
                      required
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="res-guests">Guests</Label>
                    <Input
                      id="res-guests"
                      name="guests"
                      type="number"
                      min={1}
                      max={24}
                      required
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="res-notes">Dietary & Seating Notes</Label>
                  <Textarea
                    id="res-notes"
                    name="notes"
                    placeholder="Courtyard verandah seating, banana-leaf virundhu pre-order, allergies, or celebrations..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  className="w-full"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Sending..." : "Confirm Reservation Request"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
