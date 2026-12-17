import React from "react";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata = pageMetadata({
  title: "Contact Growoora, Gandhinagar | Get a Free Growth Plan",
  description:
    "Contact Growoora in Gandhinagar, Gujarat for your website, app, software, AI or marketing project. Share a short brief and we reply within 24 hours.",
  path: "/contact",
  keywords: ["contact Growoora", "free growth plan", "hire web developers"],
});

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
