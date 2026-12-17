import React from "react";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import AboutPageClient from "@/components/about/AboutPageClient";

export const metadata = pageMetadata({
  title: "About Growoora | IT & Digital Marketing Company, Gandhinagar",
  description:
    "Meet Growoora, an IT and digital marketing company in Gandhinagar, Gujarat that builds websites, apps, software and AI tools, then helps them grow.",
  path: "/about",
  keywords: ["about Growoora", "digital agency India"],
});

export default function AboutPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#F4F4F0]">
      <Navbar />
      <main className="flex-1">
        <AboutPageClient />
      </main>
      <Footer />
    </div>
  );
}
