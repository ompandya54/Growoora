"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData, servicesOverview } from "@/data/services";
import ServicePillarShowcase from "./ServicePillarShowcase";
import {
  ApproachSectionBlock,
  FaqBlock,
  ServicesContactBlock,
  WhyGrowooraBlock,
} from "./ServicesExtras";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";

export default function ServicesHubClient() {
  const [selectedSlug, setSelectedSlug] = useState("all");

  const visibleServices =
    selectedSlug === "all"
      ? servicesData
      : servicesData.filter((s) => s.slug === selectedSlug);

  return (
    <div className="bg-[#F4F3ED] text-[#0F1D07] min-h-screen">
      {/* ============================================================== */}
      {/* 1. HERO SECTION (Matching Home Section 1: #F4F3ED + #A282E8)   */}
      {/* ============================================================== */}
      <section className="pt-28 sm:pt-36 pb-12 sm:pb-16">
        <div className="max-w-[1880px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white/70 shadow-xs text-[11px] font-mono font-bold tracking-widest uppercase text-[#0F1D07] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#8FE63B] animate-pulse" />
              <span>{servicesOverview.brand} {"//"} {servicesOverview.eyebrow}</span>
            </div>

            <h1 className="text-[clamp(2.65rem,7.2vw,7.4rem)] font-bold tracking-[-0.035em] leading-[0.9] text-[#0F1D07]">
              Turn Your Ideas Into
              <span className="block">
                <span className="font-serif italic font-normal text-[#20A85A]">
                  Digital Solutions
                </span>{" "}
                That
              </span>
              <span className="block">Move Business Forward.</span>
            </h1>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-[#52605D] leading-relaxed">
                {servicesOverview.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-5">
                <p className="font-serif italic text-xl sm:text-2xl text-[#0F1D07] lg:text-right leading-snug">
                  &ldquo;{servicesOverview.closingTagline}&rdquo;
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#catalog"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#111817] hover:bg-[#D8F96E] text-white hover:text-[#111817] font-semibold text-sm transition-all shadow-md"
                  >
                    <span>Explore 07 Pillars</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white hover:bg-[#EBE9E1] text-[#0F1D07] border border-[#111817]/15 font-semibold text-sm transition-all"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Signature Purple Showcase Block (Echoing Home Section 1 Stage 3) */}
          <div className="max-w-7xl mx-auto mt-12 sm:mt-16 rounded-[28px] sm:rounded-[38px] md:rounded-[44px] bg-[#A282E8] text-white p-7 sm:p-12 lg:p-14 shadow-2xl">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.08] max-w-4xl">
              From concept to creation, development to growth — structured
              digital capabilities engineered around your business.
            </h2>

            <div className="w-full pt-8 mt-8 border-t border-white/20 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <span className="text-3xl sm:text-4xl font-mono font-extrabold block">
                  07
                </span>
                <span className="text-xs sm:text-sm text-white/85 font-medium">
                  Core Service Pillars
                </span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-mono font-extrabold block">
                  32
                </span>
                <span className="text-xs sm:text-sm text-white/85 font-medium">
                  Specialized Solutions
                </span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-mono font-extrabold block">
                  07
                </span>
                <span className="text-xs sm:text-sm text-white/85 font-medium">
                  Step Delivery Approach
                </span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-mono font-extrabold block">
                  10
                </span>
                <span className="text-xs sm:text-sm text-white/85 font-medium">
                  Key Questions Answered
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. STICKY FLOATING CAPSULE NAVIGATION BAR                      */}
      {/* ============================================================== */}
      <div id="catalog" className="sticky top-20 z-30 py-3 pointer-events-none">
        <div className="max-w-[1880px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 flex justify-center">
          <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto max-w-full bg-white/90 backdrop-blur-md px-3 py-2 rounded-full border border-[#111817]/10 shadow-lg">
            <button
              type="button"
              onClick={() => setSelectedSlug("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedSlug === "all"
                  ? "bg-[#111817] text-white"
                  : "text-[#52605D] hover:text-[#0F1D07] hover:bg-[#F4F3ED]"
              }`}
            >
              All 07 Pillars
            </button>

            {servicesData.map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => setSelectedSlug(s.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedSlug === s.slug
                    ? "bg-[#D8F96E] text-[#111817] shadow-xs"
                    : "text-[#52605D] hover:text-[#0F1D07] hover:bg-[#F4F3ED]"
                }`}
              >
                {s.id}. {s.shortTitle}
              </button>
            ))}

            <span className="hidden md:inline-block w-px h-4 bg-[#111817]/15 mx-1" />

            <a
              href="#approach"
              className="hidden md:inline-block px-3 py-1.5 rounded-full text-xs font-mono font-semibold text-[#52605D] hover:text-[#0F1D07] whitespace-nowrap"
            >
              Approach
            </a>
            <a
              href="#why-growoora"
              className="hidden md:inline-block px-3 py-1.5 rounded-full text-xs font-mono font-semibold text-[#52605D] hover:text-[#0F1D07] whitespace-nowrap"
            >
              Why Growoora
            </a>
            <a
              href="#faq"
              className="hidden md:inline-block px-3 py-1.5 rounded-full text-xs font-mono font-semibold text-[#52605D] hover:text-[#0F1D07] whitespace-nowrap"
            >
              FAQ
            </a>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. SERVICES CATALOG SHOWCASE (01 TO 07)                        */}
      {/* ============================================================== */}
      <section className="py-8 sm:py-12">
        <div className="max-w-[1880px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 space-y-10 sm:space-y-14">
          {visibleServices.map((service, idx) => (
            <ServicePillarShowcase
              key={service.slug}
              service={service}
              variant="hub"
              index={idx}
            />
          ))}

          {selectedSlug !== "all" && (
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setSelectedSlug("all")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111817] text-white text-sm font-semibold hover:bg-[#D8F96E] hover:text-[#111817] transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Show All 07 Service Pillars</span>
              </button>
              <Link
                href={`/services/${selectedSlug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0F1D07] border border-[#111817]/15 text-sm font-semibold hover:bg-[#EBE9E1] transition-all"
              >
                <span>Open Standalone Pillar Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. OUR APPROACH, WHY CHOOSE GROWOORA, FAQ & CONTACT CTA        */}
      {/* ============================================================== */}
      <div className="max-w-[1880px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 space-y-10 sm:space-y-14 pt-8 pb-24 sm:pb-32">
        <ApproachSectionBlock />
        <WhyGrowooraBlock />
        <FaqBlock />
        <ServicesContactBlock />
      </div>
    </div>
  );
}
