import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import GandhinagarPageClient from "@/components/landing/GandhinagarPageClient";
import { breadcrumbJsonLd, faqJsonLd, ORG_ID, organizationJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";
import { GANDHINAGAR_CRUMBS, gandhinagarFaq } from "@/data/gandhinagar";

export const metadata = pageMetadata({
  title: "Web Development & Digital Marketing Company in Gandhinagar | Growoora",
  description:
    "Growoora is a web development, app development and digital marketing company in Gandhinagar, Gujarat. Websites, apps, SEO, Google & Meta ads and Instagram marketing.",
  path: "/gandhinagar",
  keywords: [
    "web development company in Gandhinagar",
    "website design Gandhinagar",
    "app development company Gandhinagar",
    "digital marketing agency Gandhinagar",
    "SEO company Gandhinagar",
    "social media marketing Gandhinagar",
    "IT company Gandhinagar",
    "web development company GIFT City",
    "web development company Ahmedabad",
  ],
});

export default function GandhinagarPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#F4F4F0]">
      <JsonLd
        nodes={[
          organizationJsonLd(),
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}/gandhinagar#page`,
            name: "Web Development, App Development & Digital Marketing Company in Gandhinagar",
            url: `${SITE_URL}/gandhinagar`,
            about: { "@id": ORG_ID },
            inLanguage: "en-IN",
          },
          faqJsonLd(gandhinagarFaq),
          breadcrumbJsonLd(GANDHINAGAR_CRUMBS),
        ]}
      />
      <Navbar />
      <main className="flex-1">
        <GandhinagarPageClient />
      </main>
      <Footer />
    </div>
  );
}
