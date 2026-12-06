import type { Metadata } from "next";
import { MenuPageClient } from "./MenuPageClient";
import siteData from "@/data/site.json";

export const metadata: Metadata = {
  title: "Menu",
  description: siteData.menu.heroIntro,
};

export default function MenuPage() {
  return <MenuPageClient />;
}
