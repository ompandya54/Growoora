import React from "react";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ServicesHubClient from "@/components/services/ServicesHubClient";

export const metadata = pageMetadata({
  title: "IT & Digital Marketing Services in Gandhinagar | Growoora",
  description:
    "Custom software, websites and e-commerce, Android, iOS and Flutter apps, UI/UX design, AI and machine learning, cloud and DevOps, and digital marketing from one team.",
  path: "/services",
  keywords: ["IT services", "digital marketing services"],
});

export default function ServicesPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#F4F3ED]">
      <Navbar />
      <main className="flex-1">
        <ServicesHubClient />
      </main>
      <Footer />
    </div>
  );
}
