import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ServicePillarShowcase from "@/components/services/ServicePillarShowcase";
import { ServicesContactBlock } from "@/components/services/ServicesExtras";
import { servicesData } from "@/data/services";
import { breadcrumbJsonLd, ORG_ID, pageMetadata, SITE_URL } from "@/lib/seo";
import JsonLd from "@/components/common/JsonLd";

// Search-friendly page titles: what people type into Google for each service.
const LOCAL_TITLES = {
  "software-development": "Custom Software Development Company in Gandhinagar",
  "web-development": "Web Development Company in Gandhinagar",
  "app-development": "Mobile App Development Company in Gandhinagar",
  "ui-ux-design": "UI/UX Design Agency in Gandhinagar",
  "ai-machine-learning": "AI & Machine Learning Development in Gandhinagar",
  "cloud-devops": "Cloud & DevOps Services in Gandhinagar",
  "digital-marketing": "Digital Marketing Agency in Gandhinagar",
};
import { ArrowLeft, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found — Growoora",
    };
  }

  const local = LOCAL_TITLES[service.slug] || `${service.title} Services in Gandhinagar`;
  return pageMetadata({
    title: `${local} | Growoora`,
    description: service.subtitle,
    path: `/services/${service.slug}`,
    keywords: [
      `${service.title.toLowerCase()} company in Gandhinagar`,
      `${service.title.toLowerCase()} Gujarat`,
      `${service.title.toLowerCase()} services India`,
    ],
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const currentIndex = servicesData.findIndex((s) => s.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const service = servicesData[currentIndex];
  const prevService =
    servicesData[(currentIndex - 1 + servicesData.length) % servicesData.length];
  const nextService =
    servicesData[(currentIndex + 1) % servicesData.length];

  const local = LOCAL_TITLES[service.slug] || `${service.title} Services in Gandhinagar`;

  return (
    <div className="relative flex flex-col min-h-screen bg-[#F4F3ED] text-[#0F1D07]">
      <JsonLd
        nodes={[
          {
            "@type": "Service",
            "@id": `${SITE_URL}/services/${service.slug}#service`,
            name: local,
            serviceType: service.title,
            description: service.subtitle,
            url: `${SITE_URL}/services/${service.slug}`,
            provider: { "@id": ORG_ID },
            areaServed: [
              { "@type": "City", name: "Gandhinagar" },
              { "@type": "State", name: "Gujarat" },
              { "@type": "Country", name: "India" },
            ],
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-1 pt-24 sm:pt-36 pb-16 sm:pb-32">
        <div className="max-w-[1880px] mx-auto px-3.5 sm:px-6 md:px-10 lg:px-12 space-y-8 sm:space-y-14">
          {/* Top Breadcrumb + Quick Sub-Service Jump Strip */}
          <div className="max-w-7xl mx-auto space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 hover:bg-white border border-[#111817]/10 text-xs font-mono font-bold text-[#0F1D07] transition-all shadow-2xs w-fit"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All 07 Services</span>
              </Link>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                {servicesData.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-bold whitespace-nowrap shrink-0 transition-all ${
                      item.slug === service.slug
                        ? "bg-[#111817] text-white"
                        : "bg-white/75 hover:bg-white text-[#52605D] hover:text-[#0F1D07]"
                    }`}
                  >
                    {item.id}. {item.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            {/* Hero Display */}
            <div className="pt-1 sm:pt-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A282E8] text-white text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase mb-4 sm:mb-5">
                {service.categoryLabel}
              </span>
              <h1 className="text-[clamp(2rem,6.5vw,6.2rem)] font-bold tracking-[-0.035em] leading-[1.02] sm:leading-[0.92] text-[#0F1D07]">
                {service.serviceHeading}
              </h1>
              <p className="font-serif italic text-lg sm:text-3xl text-[#20A85A] mt-3 sm:mt-4 max-w-3xl">
                {service.headline}
              </p>
            </div>

            {/* Sub-Service Quick Anchor Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap pt-1 sm:pt-2">
              {service.subServices.map((sub) => (
                <a
                  key={sub.code}
                  href={`#${sub.slug}`}
                  className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white hover:bg-[#111817] text-[#0F1D07] hover:text-white border border-[#111817]/10 text-[11px] sm:text-xs font-mono font-bold transition-all shadow-2xs whitespace-nowrap shrink-0"
                >
                  <span className="text-[#20A85A]">{sub.code}</span>
                  <span>{sub.title}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Full Service Pillar Showcase (Expanded Mode) */}
          <ServicePillarShowcase service={service} variant="detail" index={0} />

          {/* Prev / Next Pillar Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <Link
              href={`/services/${prevService.slug}`}
              className="group rounded-[22px] sm:rounded-[28px] bg-[#EBE9E1] hover:bg-white p-5 sm:p-9 border border-[#111817]/5 hover:border-[#111817]/15 transition-all flex items-center justify-between gap-4"
            >
              <div>
                <span className="text-[11px] sm:text-xs font-mono font-bold text-[#52605D] uppercase tracking-widest">
                  ← Previous Pillar ({prevService.id})
                </span>
                <h3 className="text-xl sm:text-3xl font-bold text-[#0F1D07] mt-1 tracking-tight">
                  {prevService.title}
                </h3>
              </div>
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#111817]/10 flex items-center justify-center shrink-0 group-hover:-translate-x-1 transition-transform">
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group rounded-[22px] sm:rounded-[28px] bg-[#A282E8] hover:bg-[#9370e0] text-white p-5 sm:p-9 transition-all flex items-center justify-between gap-4 shadow-lg"
            >
              <div>
                <span className="text-[11px] sm:text-xs font-mono font-bold text-white/80 uppercase tracking-widest">
                  Next Pillar ({nextService.id}) →
                </span>
                <h3 className="text-xl sm:text-3xl font-bold text-white mt-1 tracking-tight">
                  {nextService.title}
                </h3>
              </div>
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#8FE63B] text-[#111817] flex items-center justify-center shrink-0 group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
            </Link>
          </div>

          {/* Direct Contact CTA */}
          <ServicesContactBlock />
        </div>
      </main>
      <Footer />
    </div>
  );
}
