"use client";

import WaterGlassEnquiry from "@/components/ui/waterglassenquiry";
import siteData from "@/data/site.json";

export function ContactPageClient() {
  return (
    <>
      <section className="bg-mm-paper text-mm-ink pt-32 pb-8 md:pb-10">
        <div className="mx-auto w-full max-w-[1280px] px-[var(--gutter-x)]">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mm-accent mb-3">
            Contact
          </p>
          <h1 className="font-display text-[clamp(38px,5.2vw,72px)] font-normal uppercase leading-[0.96] text-mm-ink">
            Meet Us at the Courtyard
          </h1>
          <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-mm-ink">
            For private feasts, group virundhus, and general enquiries, our hospitality team in Madurai is ready to assist.
          </p>
        </div>
      </section>

      <section className="bg-mm-paper text-mm-ink pt-2 md:pt-4 pb-0">
        <div className="px-3 py-2 md:px-6 md:py-0">
          <WaterGlassEnquiry
            brandName={siteData.brand.name}
            address={siteData.brand.address}
            phone={siteData.brand.phone}
            email={siteData.brand.email}
            mapsUrl={siteData.brand.mapsUrl}
            hours={siteData.brand.hours}
            backgroundSrc="/images/flowerpot.jpeg"
            className="w-full"
            onSubmitEnquiry={async ({ channel, name, contact, message }) => {
              try {
                const fd = new FormData();
                fd.append("preferredChannel", channel);
                fd.append("name", name);
                fd.append("contactValue", contact);
                fd.append("message", message);
                fd.append("_subject", "New enquiry - Mangudi Masala");
                await fetch(siteData.brand.formspreeEndpoint, {
                  method: "POST",
                  headers: { Accept: "application/json" },
                  body: fd,
                });
              } catch {
                /* submission handled silently in UI */
              }
            }}
          />
        </div>
      </section>
    </>
  );
}
