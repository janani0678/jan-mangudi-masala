"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { SubpageHero } from "@/components/layout/SubpageHero";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import siteData from "@/data/site.json";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export function ContactPageClient() {
  const [step, setStep] = useState(1);
  const [channel, setChannel] = useState<"Email" | "Phone" | "WhatsApp">("WhatsApp");
  const [name, setName] = useState("");
  const [contactValue, setContactValue] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");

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
        eyebrow="Contact"
        title="Meet Us at the Courtyard"
        intro="For private feasts, group virundhus, and general enquiries, our hospitality team in Madurai is ready to assist."
        imageSrc={siteData.images.contactHero.src}
        imageAlt={siteData.images.contactHero.alt}
      />

      <section className="bg-mm-paper text-mm-ink py-[var(--section-py)]">
        <div className="mx-auto max-w-[1280px] px-[var(--gutter-x)] grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Essential Info & Opening Hours */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-mm-soft">
                Essential Info
              </p>
              <h2 className="font-display text-3xl uppercase text-mm-ink">
                {siteData.brand.name}
              </h2>
              <div className="space-y-3 text-sm text-mm-ink/85">
                <p className="flex items-start gap-3">
                  <MapPin className="size-4 shrink-0 mt-0.5 text-mm-accent" strokeWidth={1.5} />
                  <span>{siteData.brand.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-mm-accent" strokeWidth={1.5} />
                  <a href={siteData.brand.phoneHref} className="hover:underline">
                    {siteData.brand.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-mm-accent" strokeWidth={1.5} />
                  <a href={`mailto:${siteData.brand.email}`} className="hover:underline">
                    {siteData.brand.email}
                  </a>
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={siteData.brand.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-mm-accent hover:text-mm-ink transition-colors"
                >
                  Get Directions on Google Maps <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>

            <div className="border-t border-mm-ink/[12%] pt-6 space-y-2 text-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-mm-soft mb-3">
                Opening Hours
              </p>
              {siteData.brand.hours.map((h) => (
                <div key={h.day} className="flex justify-between">
                  <span>{h.day}</span>
                  <span className="tabular-nums text-mm-soft">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3-Step Sequential Contact Form (POSTs to Formspree) */}
          <div className="lg:col-span-7 rounded-card border border-mm-ink/[12%] bg-mm-sand/60 p-6 md:p-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-mm-soft mb-2">
              Contact Us • Step {status === "success" ? 3 : step} of 3
            </p>
            <h3 className="font-display text-3xl uppercase text-mm-ink mb-6">
              Send an Enquiry
            </h3>

            {status === "success" ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="size-10 text-mm-botanical mx-auto" strokeWidth={1.5} />
                <p className="font-display text-2xl uppercase">Message Sent</p>
                <p className="text-sm text-mm-soft">
                  We will reply via {channel} to {contactValue || name} shortly.
                </p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setStatus("idle");
                    setStep(1);
                  }}
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input type="hidden" name="preferredChannel" value={channel} />
                <input type="hidden" name="_subject" value="New enquiry — Mangudi Masala" />

                {status === "error" && (
                  <div className="flex items-start gap-3 rounded-form border border-mm-accent/40 bg-mm-accent/10 p-4 text-sm text-mm-accent">
                    <AlertCircle className="size-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <p>Something went wrong sending your message. Please try again, or reach us directly by phone or email.</p>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <Label>Preferred Contact Channel</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {(["Email", "Phone", "WhatsApp"] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setChannel(opt)}
                          className={`min-h-[48px] rounded-form border text-xs uppercase tracking-[0.14em] transition-colors ${
                            channel === opt
                              ? "border-mm-ink bg-mm-ink text-white"
                              : "border-mm-ink/20 bg-white text-mm-ink hover:border-mm-ink"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <Button type="button" onClick={() => setStep(2)} className="mt-4">
                      Next
                    </Button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="c-name">Your Name</Label>
                      <Input
                        id="c-name"
                        name="name"
                        required
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="c-val">Your {channel}</Label>
                      <Input
                        id="c-val"
                        name="contactValue"
                        required
                        type={channel === "Email" ? "email" : "tel"}
                        placeholder={channel === "Email" ? "you@example.com" : "+91 98XXX XXXXX"}
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                        Back
                      </Button>
                      <Button type="button" onClick={() => setStep(3)}>
                        Next
                      </Button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="c-msg">Your Message</Label>
                      <Textarea
                        id="c-msg"
                        name="message"
                        required
                        placeholder="Tell us about your gathering, timing, or question..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                        Back
                      </Button>
                      <Button type="submit" disabled={status === "loading"}>
                        {status === "loading" ? "Sending..." : "Send Message"}
                      </Button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
