// Shared SEO settings. Every page builds its metadata with pageMetadata() so each
// one gets its own canonical URL and its own link preview (Open Graph / Twitter).
// Next.js merges metadata shallowly, so a page that sets no openGraph would
// otherwise reuse the home page's preview text.

// The live site redirects growoora.com -> www.growoora.com (Vercel), so the
// www host is the one canonical links, the sitemap and structured data must use.
export const SITE_URL = "https://www.growoora.com";
export const SITE_NAME = "Growoora";

// One consistent description of the business, reused in structured data and
// llms.txt. Search engines and AI assistants match these details across the web.
export const BUSINESS = {
  name: SITE_NAME,
  legalName: "Growoora",
  description:
    "Growoora is an IT and digital marketing company based in Gandhinagar, Gujarat, India. We build websites, mobile apps, custom software and AI tools, then grow them with SEO, Google and Meta ads and social media marketing. We also make Printigo, an offline-first POS billing app for Android.",
  email: "growoora.info@gmail.com",
  phone: "+91 7016653952",
  city: "Gandhinagar",
  region: "Gujarat",
  regionCode: "GJ",
  country: "IN",
  areaServed: ["Gandhinagar", "Ahmedabad", "Gujarat", "India"],
};

// Official profiles. Used by the footer and by the Organization `sameAs`, which
// tells Google these accounts belong to the same business as this site.
// Add the Google Business Profile, Facebook, Play Store developer page etc.
// here as they are created.
export const SOCIAL_PROFILES = {
  instagram: "https://www.instagram.com/growoora/",
  linkedin: "https://www.linkedin.com/in/growoora-info/",
};

export const SITE_KEYWORDS = [
  "Growoora",
  "IT and digital marketing agency",
  "web development company in Gandhinagar",
  "digital marketing agency in Gandhinagar",
  "app development company in Gandhinagar",
  "SEO services Gandhinagar",
  "social media marketing",
  "AI automation",
];

// Link-preview image (1200×630) in /public, used on every page.
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Growoora: IT and digital marketing agency. We build your digital business, then we grow it.",
};

export function pageMetadata({ title, description, path, keywords = [] }) {
  return {
    title,
    description,
    keywords: [...keywords, ...SITE_KEYWORDS],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Structured data (JSON-LD) builders                                  */
/* ------------------------------------------------------------------ */

export const ORG_ID = `${SITE_URL}/#organization`;

export function organizationJsonLd() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    description: BUSINESS.description,
    sameAs: Object.values(SOCIAL_PROFILES),
    email: BUSINESS.email,
    telephone: BUSINESS.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    areaServed: BUSINESS.areaServed.map((name) => ({ "@type": "Place", name })),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: BUSINESS.email,
      telephone: BUSINESS.phone,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Gujarati"],
    },
    knowsAbout: [
      "Website development",
      "Mobile app development",
      "Custom software development",
      "SEO",
      "Generative engine optimization",
      "Google Ads",
      "Meta Ads",
      "Social media marketing",
      "AI automation",
      "POS billing software",
    ],
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqJsonLd(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

// Serialise a JSON-LD graph safely for a <script> tag (escapes "<").
export function jsonLdString(nodes) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}
