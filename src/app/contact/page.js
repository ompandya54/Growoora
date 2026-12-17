import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata = {
  title: "Contact Growoora — Tell Us What You're Building",
  description:
    "Start a project with Growoora. Share a short brief about your website, app, software, AI or growth project and we'll reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#F4F4F0]">
      <Navbar />
      <main className="flex-1">
        <ContactPageClient />
      </main>
      <Footer />
    </div>
  );
}
