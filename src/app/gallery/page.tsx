import type { Metadata } from "next";
import siteData from "@/data/site.json";
import {
  CourtyardGallery,
  type GalleryCategory,
  type GalleryItem,
} from "@/components/gallery/CourtyardGallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: siteData.gallery.heroIntro,
};

export default function GalleryPage() {
  const gallery = siteData.gallery as unknown as {
    heroEyebrow?: string;
    heroTitle?: string;
    heroIntro?: string;
    heroImage?: string;
    kolamBgImage?: string;
    categories?: GalleryCategory[];
    items?: GalleryItem[];
  };

  return (
    <CourtyardGallery
      heroEyebrow={gallery.heroEyebrow}
      heroTitle={gallery.heroTitle}
      heroIntro={gallery.heroIntro}
      heroImage={gallery.heroImage ?? "/images/gallery/courtyard-hero.jpg"}
      kolamBgImage={gallery.kolamBgImage ?? "/images/gallery/kambi-kolam.png"}
      categories={gallery.categories}
      items={gallery.items ?? []}
    />
  );
}