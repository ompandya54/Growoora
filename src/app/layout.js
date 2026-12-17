import "./globals.css";
import CustomCursor from "@/components/common/CustomCursor";
import { SITE_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: "Growoora | IT & Digital Marketing Agency – Build, Rank, Grow",
  description:
    "Growoora builds websites, apps and AI tools, then markets them with SEO, ads and social media. One team for technology and growth.",
  keywords: SITE_KEYWORDS,
  authors: [{ name: "Growoora Team" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  // Search Console / Bing Webmaster verification. Set these env vars on Vercel
  // (or verify through DNS instead); empty values render nothing.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body 
        className="min-h-full flex flex-col font-sans bg-[#F4F4F0] text-[#111111] selection:bg-[#8FE63B] selection:text-[#111111]"
        suppressHydrationWarning
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
