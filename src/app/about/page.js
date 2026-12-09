import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import AboutPageClient from "@/components/about/AboutPageClient";

export const metadata = {
  title: "About Growoora — Building Digital Solutions. Creating Opportunities. Growing Together.",
  description:
    "Learn about Growoora: our story (Start. Develop. Evolve.), mission, vision, core values, 8 digital capabilities, 6-step approach, and the 10 industries we serve.",
};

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
