import React from "react";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ProcessPageClient from "@/components/process/ProcessPageClient";

export const metadata = pageMetadata({
  title: "Our Process: From Idea to Launch and Growth | Growoora",
  description:
    "See how Growoora works in six phases: discover, strategy, design, development, testing and launch, then support and growth for websites, apps and AI.",
  path: "/process",
  keywords: ["web development process", "app development process"],
});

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
