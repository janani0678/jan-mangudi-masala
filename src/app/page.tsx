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
import { DayNightSwitcherSection } from "@/components/home/DayNightSwitcherSection";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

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
      <DayNightSwitcherSection />
      <ClosingCtaSection />
    </>
  );
}
