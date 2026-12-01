import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ServicesHubClient from "@/components/services/ServicesHubClient";

export const metadata = {
  title: "Services — Growoora | Software, Web, App, UI/UX, AI, Cloud & Marketing",
  description:
    "Explore Growoora's complete suite of digital services: Custom Software, SaaS, ERP/CRM, Web & E-commerce, Android/iOS/Flutter Apps, UI/UX Design, AI & ML, Cloud & DevOps, and Digital Marketing.",
};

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
