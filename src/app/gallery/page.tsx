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
    heroScript?: string;
    heroImage?: string;
    walkLabel?: string;
    walkHeading?: string;
    walkHint?: string;
    archiveEyebrow?: string;
    archiveTitle?: string;
    categories?: GalleryCategory[];
    items?: GalleryItem[];
  };

  return (
    <CourtyardGallery
      heroEyebrow={gallery.heroEyebrow}
      heroTitle={gallery.heroTitle}
      heroScript={gallery.heroScript}
      heroImage={gallery.heroImage}
      walkLabel={gallery.walkLabel}
      walkHeading={gallery.walkHeading}
      walkHint={gallery.walkHint}
      archiveEyebrow={gallery.archiveEyebrow}
      archiveTitle={gallery.archiveTitle}
      categories={gallery.categories}
      items={gallery.items ?? []}
    />
  );
}
