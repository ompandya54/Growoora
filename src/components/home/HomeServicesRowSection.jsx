"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData } from "@/data/services";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cloud,
  Code2,
  Globe,
  Layers,
  Minus,
  Plus,
  Smartphone,
  TrendingUp,
} from "lucide-react";

const SERVICE_BADGE_ICONS = {
  software: { icon: Code2, label: "SYS // 01" },
  web: { icon: Globe, label: "WEB // 02" },
  app: { icon: Smartphone, label: "APP // 03" },
  uiux: { icon: Layers, label: "UI/UX // 04" },
  ai: { icon: Bot, label: "AI/ML // 05" },
  cloud: { icon: Cloud, label: "CLOUD // 06" },
  marketing: { icon: TrendingUp, label: "GROWTH // 07" },
};

export default function HomeServicesRowSection() {
  const [activeId, setActiveId] = useState("01");

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#F4F4F0] text-[#111111] relative border-t border-black/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end pb-8 sm:pb-12 border-b border-black/10">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#666666] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#20A85A]" />
              <span>OUR SERVICES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.02] text-[#111111]">
              What we build,{" "}
              <span className="font-serif italic font-normal text-[#073B3C]">
                end to end.
              </span>
            </h2>
          </div>

          <div className="md:col-span-5 flex flex-col items-start md:items-end justify-between gap-3">
            <p className="text-xs sm:text-sm text-[#555754] leading-relaxed md:text-right max-w-sm">
              07 specialized disciplines — tap any service to explore its
              capabilities or open the full guide.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#8FE63B] text-[#111111] border border-black/10 text-xs font-bold transition-all shadow-2xs"
            >
              <span>All 07 pillars &amp; 32 solutions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MOBILE INTERACTIVE ACCORDION (Unified Clean White Card) (< lg) */}
        {/* ============================================================== */}
        <div className="lg:hidden space-y-2.5 pt-4 border-b border-black/10 pb-6">
          {servicesData.map((service) => {
            const isOpen = activeId === service.id;
            const meta = SERVICE_BADGE_ICONS[service.type] || {
              icon: Code2,
              label: service.id,
            };
            const IconComp = meta.icon;

            return (
              <div
                key={service.id}
                className={`rounded-[22px] transition-all duration-300 ${
                  isOpen
                    ? "bg-white border border-black/10 shadow-md p-4 sm:p-5"
                    : "bg-transparent border-b border-black/8 px-1 py-2 rounded-none"
                }`}
              >
                {/* Unified Header Row */}
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? "" : service.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 py-1.5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#8FE63B] text-[#111111]"
                          : "bg-white border border-black/10 text-[#111111]"
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-[#20A85A]">
                          {service.id}
                        </span>
                        <span className="text-[10px] font-mono text-[#666666]">
                          • {service.subServices.length} Modules
                        </span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-[#111111] truncate">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      isOpen
                        ? "bg-[#111111] text-white"
                        : "bg-white border border-black/12 text-[#111111]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                {/* Merged White Content Inside Same Card */}
                {isOpen && (
                  <div className="mt-3.5 pt-3.5 border-t border-black/8 space-y-4">
                    <p className="text-xs sm:text-sm text-[#4A4C48] leading-relaxed">
                      {service.subtitle}
                    </p>

                    {/* Clean Full-Text Sub-Service Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {service.subServices.map((sub, subIdx) => (
                        <Link
                          key={sub.code}
                          href={`/services/${service.slug}#${sub.slug}`}
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                            subIdx < 2
                              ? "bg-[#8FE63B]/25 border-[#8FE63B] text-[#111111]"
                              : "bg-[#F4F4F0] border-black/8 text-[#111111] hover:bg-[#8FE63B]"
                          }`}
                        >
                          <span className="font-mono text-[10px] text-[#20A85A] font-bold">
                            {sub.code}
                          </span>
                          <span>{sub.title}</span>
                        </Link>
                      ))}
                    </div>

                    <Link
                      href={`/services/${service.slug}`}
                      className="w-full inline-flex items-center justify-between px-4 py-3 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs font-bold transition-colors shadow-2xs"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ============================================================== */}
        {/* DESKTOP INTERACTIVE ROWS + FLOATING PREVIEW CARD (lg+)         */}
        {/* ============================================================== */}
        <div className="hidden lg:block divide-y divide-black/10 border-b border-black/10">
          {servicesData.map((service) => {
            const isHovered = activeId === service.id;
            const meta = SERVICE_BADGE_ICONS[service.type] || {
              icon: Code2,
              label: service.id,
            };
            const IconComp = meta.icon;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                className="group relative py-8 transition-colors duration-200"
              >
                <div className="grid grid-cols-12 gap-6 items-center">
                  {/* Left: Index + Large Display Service Title + Floating Preview Card */}
                  <div className="col-span-5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono font-bold text-[#20A85A] block mb-1">
                        {service.id} {"//"} {service.badge}
                      </span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-3xl xl:text-4xl font-bold tracking-[-0.03em] text-[#111111] group-hover:translate-x-1 transition-transform inline-block"
                      >
                        {service.title}
                      </Link>
                      <p className="text-[11px] font-mono text-[#666666] mt-1">
                        {service.subServices
                          .slice(0, 3)
                          .map((s) => s.title.replace(" Development", ""))
                          .join(" • ")}
                      </p>
                    </div>

                    {/* Floating Center Micro Visual Card on Active Row */}
                    <div
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#121313] text-white shadow-xl border border-black/10 transition-all duration-300 shrink-0 ${
                        isHovered
                          ? "opacity-100 scale-100 rotate-[-3deg]"
                          : "opacity-0 scale-90 pointer-events-none"
                      }`}
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#8FE63B] text-[#111111] flex items-center justify-center">
                        <IconComp className="w-4 h-4" />
                      </span>
                      <div className="pr-1">
                        <span className="text-[9px] font-mono text-[#8FE63B] block leading-none">
                          {meta.label}
                        </span>
                        <span className="text-[11px] font-bold block mt-1 leading-none">
                          {service.subServices.length} Modules
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Concise Description + Sub-Service Pills + Action Button */}
                  <div className="col-span-7 flex items-center justify-between gap-5">
                    <div className="space-y-3 flex-1 min-w-0">
                      <p className="text-sm text-[#4A4C48] leading-relaxed max-w-xl">
                        {service.subtitle}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {service.subServices.map((sub, subIdx) => (
                          <Link
                            key={sub.code}
                            href={`/services/${service.slug}#${sub.slug}`}
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all ${
                              isHovered && subIdx < 2
                                ? "bg-[#8FE63B] border-[#8FE63B] text-[#111111] font-semibold"
                                : "bg-white border-black/10 text-[#555754] hover:border-black/30 hover:text-[#111111]"
                            }`}
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`Explore ${service.title}`}
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isHovered
                          ? "bg-[#8FE63B] text-[#111111] scale-110 shadow-md"
                          : "bg-white border border-black/15 text-[#111111]"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Horizontal Quick Strip */}
        <div className="pt-7 sm:pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#666666]">
            {servicesData.map((s, idx) => (
              <React.Fragment key={s.id}>
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:text-[#111111] font-semibold transition-colors"
                >
                  {s.shortTitle}
                </Link>
                {idx < servicesData.length - 1 && (
                  <span className="text-black/25">•</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#111111] hover:bg-[#8FE63B] text-white hover:text-[#111111] text-xs font-bold transition-all shadow-xs"
          >
            <span>Explore all 07 services &amp; 32 solutions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
