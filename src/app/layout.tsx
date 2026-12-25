import type { Metadata } from "next";
import { Cormorant_Garamond, Pinyon_Script, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import siteData from "@/data/site.json";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteData.brand.name} — ${siteData.brand.tagline}`,
    template: `%s — ${siteData.brand.name}`,
  },
  description: siteData.brand.description,
  openGraph: {
    title: `${siteData.brand.name} — ${siteData.brand.tagline}`,
    description: siteData.brand.description,
    type: "website",
    locale: "en_IN",
    siteName: siteData.brand.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteData.brand.name,
    description: siteData.brand.description,
    servesCuisine: siteData.brand.cuisine,
    telephone: siteData.brand.phone,
    email: siteData.brand.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteData.brand.address,
      addressLocality: "Madurai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    priceRange: "₹₹₹",
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${pinyon.variable} ${jakarta.variable}`}
    >
      <body className="bg-mm-paper text-mm-ink font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <LenisProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileStickyBar />
        </LenisProvider>
      </body>
    </html>
  );
}
