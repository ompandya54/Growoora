"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData } from "@/data/services";
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Globe,
  Layers,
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
  const [hoveredId, setHoveredId] = useState("02");

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#F4F4F0] text-[#111111] relative border-t border-black/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Stacked Interactive Service Lines (Matching Video 00:15 - 00:21) */}
        <div className="divide-y divide-black/10 border-b border-black/10">
          {servicesData.map((service) => {
            const isHovered = hoveredId === service.id;
            const meta = SERVICE_BADGE_ICONS[service.type] || {
              icon: Code2,
              label: service.id,
            };
            const IconComp = meta.icon;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
                className="group relative py-7 sm:py-9 transition-colors duration-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                  {/* Left: Large Display Service Title + Micro Subtitle */}
                  <div className="lg:col-span-5 flex items-center justify-between gap-4">
                    <div>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111] group-hover:translate-x-1 transition-transform inline-block"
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

                    {/* Floating Center Micro Visual Badge on Hover (00:16 - 00:19) */}
                    <div
                      className={`hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#121313] text-white shadow-xl border border-black/10 transition-all duration-300 shrink-0 ${
                        isHovered
                          ? "opacity-100 scale-100 rotate-[-3deg]"
                          : "opacity-0 scale-90 pointer-events-none"
                      }`}
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#F5D029] text-[#111111] flex items-center justify-center">
                        <IconComp className="w-4 h-4" />
                      </span>
                      <div className="pr-1">
                        <span className="text-[9px] font-mono text-[#F5D029] block leading-none">
                          {meta.label}
                        </span>
                        <span className="text-[11px] font-bold block mt-1 leading-none">
                          {service.subServices.length} Modules
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Concise Description + Sub-Service Pills + Plus/Link Circle */}
                  <div className="lg:col-span-7 flex items-center justify-between gap-5">
                    <div className="space-y-3 flex-1 min-w-0">
                      <p className="text-xs sm:text-sm text-[#4A4C48] leading-relaxed max-w-xl">
                        {service.subtitle}
                      </p>

                      {/* Capability Pills (Highlight in Yellow on Active Row!) */}
                      <div className="flex flex-wrap gap-1.5">
                        {service.subServices.map((sub, subIdx) => (
                          <Link
                            key={sub.code}
                            href={`/services/${service.slug}#${sub.slug}`}
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all ${
                              isHovered && subIdx < 2
                                ? "bg-[#F5D029] border-[#F5D029] text-[#111111] font-semibold"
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
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isHovered
                          ? "bg-[#111111] text-white rotate-90 scale-110"
                          : "bg-white border border-black/15 text-[#111111]"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Horizontal Quick Strip (Matching 00:20 - 00:21) */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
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
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#F5D029] text-white hover:text-[#111111] text-xs font-bold transition-all shadow-xs"
          >
            <span>Explore all 07 services &amp; 32 solutions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
