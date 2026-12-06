import type { Metadata } from "next";
import { GalleryPageClient } from "./GalleryPageClient";
import siteData from "@/data/site.json";

export const metadata: Metadata = {
  title: "Gallery",
  description: siteData.gallery.heroIntro,
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
