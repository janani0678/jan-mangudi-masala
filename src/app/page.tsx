import { HeroSection } from "@/components/home/HeroSection";
import { BrandStatementSection } from "@/components/home/BrandStatementSection";
import { PlateJourneySection } from "@/components/home/PlateJourneySection";
import { AtmosphereBandSection } from "@/components/home/AtmosphereBandSection";
import { WaysToSpendDaySection } from "@/components/home/WaysToSpendDaySection";
import { FeatureRitualSection } from "@/components/home/FeatureRitualSection";
import { MasterpiecesCarouselSection } from "@/components/home/MasterpiecesCarouselSection";
import { MadeForGatheringSection } from "@/components/home/MadeForGatheringSection";
import { DayNightSplitSection } from "@/components/home/DayNightSplitSection";
import { EventsCalendarSection } from "@/components/home/EventsCalendarSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStatementSection />
      <PlateJourneySection />
      <AtmosphereBandSection />
      <WaysToSpendDaySection />
      <FeatureRitualSection />
      <MasterpiecesCarouselSection />
      <MadeForGatheringSection />
      <DayNightSplitSection />
      <EventsCalendarSection />

      <section className="relative w-full overflow-hidden bg-[#F4E4C6]">
        <div className="relative mx-auto w-full max-w-[1280px] px-[var(--gutter-x)] pb-[8svh] pt-[10svh]">
          <img
            src="/images/journey-05-spices.webp"
            alt="Chettinad spice mortar and kitchen hearth"
            className="h-[52svh] w-full rounded-md object-cover shadow-[0_18px_45px_rgba(20,11,8,0.18)]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[22svh]"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(59,35,20,0.6) 55%, #3B2314 100%)",
          }}
        />
      </section>
    </>
  );
}
