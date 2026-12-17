import React from "react";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WorkPageClient from "@/components/work/WorkPageClient";

export const metadata = pageMetadata({
  title: "Our Work & Case Studies | Growoora",
  description:
    "Real projects by Growoora: the Printigo billing app on Google Play, the dailyiconic.com streetwear store, and Instagram marketing for Daily Iconic and Aer Drone Films.",
  path: "/work",
  keywords: ["portfolio", "case studies", "Printigo", "ICONIC CLOTHS"],
});

export default function WorkPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#F4F4F0]">
      <Navbar />
      <main className="flex-1">
        <WorkPageClient />
      </main>
      <Footer />
    </div>
  );
}
