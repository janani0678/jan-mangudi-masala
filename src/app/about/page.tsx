import type { Metadata } from "next";
import { AboutPageClient } from "./AboutPageClient";
import siteData from "@/data/site.json";

export const metadata: Metadata = {
  title: "About",
  description: siteData.about.heroIntro,
};

export default function AboutPage() {
  return <AboutPageClient />;
}
