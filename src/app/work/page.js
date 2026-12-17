import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WorkPageClient from "@/components/work/WorkPageClient";

export const metadata = {
  title: "Our Work — Growoora",
  description:
    "Real projects by Growoora: Instagram marketing for Daily Iconic and Aer Drone Films, the dailyiconic.com streetwear store, the Printigo billing app on Google Play, and AI product marketing.",
};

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
