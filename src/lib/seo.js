// Shared SEO settings. Every page builds its metadata with pageMetadata() so each
// one gets its own canonical URL and its own link preview (Open Graph / Twitter).
// Next.js merges metadata shallowly, so a page that sets no openGraph would
// otherwise reuse the home page's preview text.

export const SITE_URL = "https://growoora.com";
export const SITE_NAME = "Growoora";

export const SITE_KEYWORDS = [
  "IT and digital marketing agency",
  "web development company",
  "SEO services",
  "PPC management",
  "social media marketing",
  "app development",
  "AI automation",
  "GEO / AI search optimization",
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
