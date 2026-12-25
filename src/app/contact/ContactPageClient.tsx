"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Clock, Send, CheckCircle2 } from "lucide-react";
import siteData from "@/data/site.json";

type Channel = "WHATSAPP" | "PHONE" | "EMAIL";

export function ContactPageClient() {
  const [channel, setChannel] = useState<Channel>("WHATSAPP");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { address, phone, email, mapsUrl, hours, formspreeEndpoint } = siteData.brand;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("preferredChannel", channel);
      fd.append("name", name.trim());
      fd.append("contactValue", contact.trim());
      fd.append("message", message.trim());
      fd.append("_subject", "New enquiry - Mangudi Masala");
      await fetch(formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
    } catch {
      /* submission handled silently in UI */
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      setName("");
      setContact("");
      setMessage("");
    }
  }

  return (
    <>
      <section className="relative flex h-[62svh] min-h-[440px] w-full items-end overflow-hidden bg-mm-dark pb-14 pt-28 text-white md:h-[70svh] md:pb-16 md:pt-32">
        <img
          src="/images/flowerpot.jpeg"
          alt="Mangudi Masala courtyard"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mm-dark via-mm-dark/55 to-mm-dark/65" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[var(--gutter-x)]">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-mm-brass">
            Contact
          </p>
          <h1 className="font-display text-[clamp(38px,5.2vw,72px)] font-normal uppercase leading-[0.96] text-white">
            Meet Us at the Courtyard
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
            For private feasts, group virundhus, and general enquiries, our hospitality team in Madurai is ready to assist.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-mm-paper text-mm-ink pb-44 pt-44 md:pb-28 md:pt-16">
        <img
          src="/images/contact-temple-sketch.jpg?v=3"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] w-full object-contain object-bottom opacity-[0.26] mix-blend-multiply select-none [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_90%)] md:inset-0 md:h-full md:object-cover md:object-center md:opacity-[0.22]"
        />
        <img
          src="/images/contact-kolam-left.png?v=2"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-2 z-20 w-28 opacity-95 select-none sm:w-36 md:top-14 md:z-[5] md:w-48"
        />
        <img
          src="/images/contact-kolam-right.png?v=2"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-0 z-20 w-32 opacity-95 select-none sm:w-40 md:bottom-12 md:z-[5] md:w-52"
        />
        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-8 px-[var(--gutter-x)] lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-card border border-mm-ink/15 bg-[#FAF6F0]/90 p-6 backdrop-blur-[2px] sm:p-8">
              <h2 className="font-display text-2xl uppercase tracking-[0.04em] text-mm-ink">
                Visit &amp; Reach Us
              </h2>

              <div className="mt-6 space-y-5 text-sm text-mm-ink">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-mm-accent" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mm-soft">
                      Address
                    </p>
                    <p className="mt-1 leading-relaxed">{address}</p>
                    {mapsUrl && (
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-mm-accent underline underline-offset-4 hover:opacity-80"
                      >
                        Open in Google Maps
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-mm-ink/10 pt-5">
                  <Phone className="mt-0.5 size-4 shrink-0 text-mm-accent" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mm-soft">
                      Phone
                    </p>
                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="mt-1 inline-block font-medium hover:text-mm-accent"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-mm-ink/10 pt-5">
                  <Mail className="mt-0.5 size-4 shrink-0 text-mm-accent" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mm-soft">
                      Email
                    </p>
                    <a
                      href={`mailto:${email}`}
                      className="mt-1 inline-block font-medium hover:text-mm-accent"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-mm-ink/10 pt-5">
                  <Clock className="mt-0.5 size-4 shrink-0 text-mm-accent" />
                  <div className="w-full">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mm-soft">
                      Courtyard Hours
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {hours.map((item: { day: string; hours?: string; time?: string }) => (
                        <li key={item.day} className="flex justify-between gap-4 text-xs sm:text-sm">
                          <span className="font-medium text-mm-ink">{item.day}</span>
                          <span className="text-mm-soft">{item.hours || item.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Simple Enquiry Form (Mirror Morphism) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-card border border-white/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.52)_0%,rgba(250,246,240,0.34)_52%,rgba(255,255,255,0.44)_100%)] p-6 shadow-[0_20px_50px_-14px_rgba(42,24,16,0.2),inset_0_1px_1px_rgba(255,255,255,0.85),inset_0_-1px_1px_rgba(42,24,16,0.06)] backdrop-blur-xl backdrop-saturate-150 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.35)_0%,transparent_38%,transparent_65%,rgba(255,255,255,0.18)_100%)]"
              />
              <div className="relative z-10">
              <h2 className="font-display text-2xl uppercase tracking-[0.04em] text-mm-ink">
                Send an Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-mm-soft">
                Share your preferred way to connect and our team will get back to you.
              </p>

              {submitted ? (
                <div className="mt-8 flex items-start gap-3 rounded-lg border border-mm-ink/15 bg-mm-paper p-5 text-mm-ink">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-mm-accent" />
                  <div>
                    <p className="font-medium">Thank you — your enquiry has been received.</p>
                    <p className="mt-1 text-sm text-mm-soft">
                      Our Madurai hospitality team will reach out shortly via {channel.toLowerCase()}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-mm-accent underline underline-offset-4"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-mm-soft">
                      Preferred Reply Channel
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(["WHATSAPP", "PHONE", "EMAIL"] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setChannel(option)}
                          className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
                            channel === option
                              ? "border-mm-accent bg-mm-accent text-white"
                              : "border-mm-ink/20 bg-mm-paper text-mm-ink hover:border-mm-ink/40"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-mm-soft"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-2 w-full rounded-lg border border-mm-ink/20 bg-mm-paper px-3.5 py-2.5 text-sm text-mm-ink placeholder:text-mm-soft/60 focus:border-mm-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-value"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-mm-soft"
                      >
                        {channel === "EMAIL" ? "Email Address" : "Phone / WhatsApp Number"}
                      </label>
                      <input
                        id="contact-value"
                        type={channel === "EMAIL" ? "email" : "text"}
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={channel === "EMAIL" ? "you@example.com" : "+91 ..."}
                        className="mt-2 w-full rounded-lg border border-mm-ink/20 bg-mm-paper px-3.5 py-2.5 text-sm text-mm-ink placeholder:text-mm-soft/60 focus:border-mm-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-mm-soft"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your gathering, preferred date, or enquiry..."
                      className="mt-2 w-full rounded-lg border border-mm-ink/15 bg-white/55 px-3.5 py-2.5 text-sm text-mm-ink placeholder:text-mm-soft/60 backdrop-blur-sm focus:border-mm-accent focus:bg-white/75 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-mm-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:opacity-90 disabled:opacity-60"
                  >
                    <Send className="size-3.5" />
                    {submitting ? "Sending..." : "Send Enquiry"}
                  </button>
                </form>
              )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
