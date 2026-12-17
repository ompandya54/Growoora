import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ProcessPageClient from "@/components/process/ProcessPageClient";

export const metadata = {
  title: "Our Process — Growoora",
  description:
    "From discovery to launch and beyond: walk through Growoora's six-phase process for building websites, apps, software and AI solutions.",
};

export default function ProcessPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#F4F4F0]">
      <Navbar />
      <main className="flex-1">
        <ProcessPageClient />
      </main>
      <Footer />
    </div>
  );
}
