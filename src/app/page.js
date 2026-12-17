import React from "react";
import HomePageClient from "@/components/home/HomePageClient";
import JsonLd from "@/components/common/JsonLd";
import { servicesFaq } from "@/data/services";
import { faqJsonLd, ORG_ID, organizationJsonLd, pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Growoora | Web, App & Digital Marketing Company in Gandhinagar",
  description:
    "Growoora is a web, app and digital marketing company in Gandhinagar, Gujarat. We build websites, apps and AI tools, then grow them with SEO, ads and social media.",
  path: "/",
  keywords: [
    "best web development company in Gandhinagar",
    "website design company Gandhinagar",
    "digital marketing company Gujarat",
    "IT company in Gandhinagar",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        nodes={[
          organizationJsonLd(),
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: SITE_URL,
            inLanguage: "en-IN",
            publisher: { "@id": ORG_ID },
          },
          // Matches the FAQ shown on the home page.
          faqJsonLd(servicesFaq),
        ]}
      />
      <HomePageClient />
    </>
  );
}
