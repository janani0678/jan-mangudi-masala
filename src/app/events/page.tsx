import type { Metadata } from "next";
import { EventsCurtainPage } from "@/components/events/EventsCurtainPage";
import siteData from "@/data/site.json";

export const metadata: Metadata = {
  title: "Events",
  description: siteData.home.eventsCalendar.intro,
};

export default function EventsPage() {
  const events = siteData.home.eventsCalendar.items;

  return (
    <EventsCurtainPage
      eyebrow={siteData.home.eventsCalendar.eyebrow}
      title={siteData.home.eventsCalendar.title}
      intro={siteData.home.eventsCalendar.intro}
      imageSrc={siteData.images.splitNight.src}
      imageAlt={siteData.images.splitNight.alt}
      events={events}
    />
  );
}
