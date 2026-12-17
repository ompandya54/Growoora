import "./globals.css";
import CustomCursor from "@/components/common/CustomCursor";

export const metadata = {
  title: "Growoora | IT & Digital Marketing Agency – Build, Rank, Grow",
  description:
    "Growoora builds websites, apps and AI tools, then markets them with SEO, ads and social media. One team for technology and growth. Get a free growth plan.",
  keywords: [
    "IT and digital marketing agency",
    "web development company",
    "SEO services",
    "PPC management",
    "social media marketing",
    "app development",
    "AI automation",
    "GEO / AI search optimization",
  ],
  authors: [{ name: "Growoora Team" }],
  openGraph: {
    title: "Growoora | IT & Digital Marketing Agency – Build, Rank, Grow",
    description: "We build your digital business. Then we grow it.",
    url: "https://growoora.com",
    siteName: "Growoora",
    locale: "en_US",
    type: "website",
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
