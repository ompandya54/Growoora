import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import PrintigoPageClient from "@/components/landing/PrintigoPageClient";
import { breadcrumbJsonLd, faqJsonLd, ORG_ID, pageMetadata, SITE_URL } from "@/lib/seo";
import { PRINTIGO_CRUMBS, PRINTIGO_PLAY_URL, printigoFaq, printigoFeatures } from "@/data/printigo";

export const metadata = pageMetadata({
  title: "Printigo: Offline POS Billing App for Shops & Cafés | Growoora",
  description:
    "Printigo turns your Android phone into a POS. Print GST bills on Bluetooth thermal printers, share bills on WhatsApp, track udhar and bill offline. Free 15-day trial.",
  path: "/printigo",
  keywords: [
    "Printigo",
    "POS billing app",
    "billing app for shop",
    "restaurant billing app",
    "cafe billing app",
    "GST billing app",
    "offline billing app",
    "bluetooth thermal printer billing app",
    "mobile POS app India",
    "khata app",
  ],
});

export default function PrintigoPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#F4F4F0]">
      <JsonLd
        nodes={[
          {
            "@type": "SoftwareApplication",
            "@id": `${SITE_URL}/printigo#app`,
            name: "Printigo",
            alternateName: "Printigo POS",
            description:
              "Offline-first mobile POS and Bluetooth thermal billing app for shops, cafés and restaurants on Android.",
            applicationCategory: "BusinessApplication",
            applicationSubCategory: "Point of Sale",
            operatingSystem: "Android",
            url: `${SITE_URL}/printigo`,
            installUrl: PRINTIGO_PLAY_URL,
            downloadUrl: PRINTIGO_PLAY_URL,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "INR",
              description: "Free download with a 15-day free trial",
            },
            featureList: printigoFeatures.map((f) => f.title),
            publisher: { "@id": ORG_ID },
            author: { "@id": ORG_ID },
          },
          faqJsonLd(printigoFaq),
          breadcrumbJsonLd(PRINTIGO_CRUMBS),
        ]}
      />
      <Navbar />
      <main className="flex-1">
        <PrintigoPageClient />
      </main>
      <Footer />
    </div>
  );
}
