import React from "react";
import HomePageClient from "@/components/home/HomePageClient";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { growooraContact } from "@/data/services";

export const metadata = pageMetadata({
  title: "Growoora | IT & Digital Marketing Agency – Build, Rank, Grow",
  description:
    "Growoora builds websites, apps and AI tools, then markets them with SEO, ads and social media. One team for technology and growth. Get a free growth plan.",
  path: "/",
});

// Tells Google who Growoora is (name, site, contact, services).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/og-image.png`,
      description:
        "IT and digital marketing agency: website and app development, SEO and AI search optimization, Google and Meta ads, social media marketing and AI automation.",
      email: growooraContact.email,
      telephone: growooraContact.phone,
      knowsAbout: [
        "Web development",
        "Mobile app development",
        "SEO",
        "AI search optimization",
        "Google Ads",
        "Meta Ads",
        "Social media marketing",
        "AI automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HomePageClient />
    </>
  );
}
