"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData, servicesOverview } from "@/data/services";
import CanvasContainer from "../3d/CanvasContainer";
import Service3DVisual from "../3d/Service3DVisual";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  Layers,
  Sparkles,
} from "lucide-react";

export default function ServicesSection() {
  const [activeId, setActiveId] = useState("01");
  const [expandedId, setExpandedId] = useState("01");
  const [stageTab, setStageTab] = useState("overview"); // "overview" | "3d" | "deliverables"

  const activeService =
    servicesData.find((s) => s.id === activeId) || servicesData[0];

  const handleRowClick = (id) => {
    setActiveId(id);
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-[#F4F3ED] relative overflow-hidden border-t border-[#111817]/10"
    >
      <div className="max-w-[1880px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative z-10">
        {/* ============================================================ */}
        {/* 1. EDITORIAL HEADER (First-2-Sections Theme: #F4F3ED + #0F1D07) */}
        {/* ============================================================ */}
        <div className="max-w-7xl mx-auto mb-12 sm:mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white/70 shadow-xs text-[11px] font-mono font-bold tracking-widest uppercase text-[#0F1D07] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#8FE63B] animate-pulse" />
                <span>GROWOORA {"//"} OUR SERVICES</span>
              </div>

              <h2 className="text-[clamp(2.4rem,5.5vw,5.4rem)] font-bold tracking-[-0.035em] leading-[0.94] text-[#0F1D07]">
                Turn Your Ideas Into{" "}
                <span className="font-serif italic font-normal text-[#20A85A]">
                  Digital Solutions
                </span>{" "}
                That Move Business Forward.
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-4 max-w-md">
              <p className="text-sm sm:text-base text-[#52605D] leading-relaxed">
                {servicesOverview.closingTagline}
              </p>
              <Link
                href="/services"
                data-cursor="EXPLORE ALL"
                className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#111817] hover:bg-[#D8F96E] text-white hover:text-[#111817] font-semibold text-sm transition-all duration-300 shadow-md active:scale-95"
              >
                <span>Explore Full Services Hub</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Signature Purple Overview Strip (Echoing HeroShowreelSection Stage 3) */}
          <div className="mt-10 rounded-[28px] sm:rounded-[36px] bg-[#A282E8] text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <p className="text-lg sm:text-2xl lg:text-[1.7rem] font-bold tracking-[-0.025em] leading-[1.2] max-w-3xl">
                Software development, web and mobile applications, UI/UX design,
                artificial intelligence, cloud engineering and digital marketing —
                built around your goals at every stage.
              </p>
              <div className="flex flex-wrap gap-2 lg:justify-end shrink-0">
                {servicesData.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setActiveId(s.id);
                      setExpandedId(s.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeId === s.id
                        ? "bg-[#D8F96E] text-[#111817] shadow-sm"
                        : "bg-white/15 hover:bg-white/25 text-white border border-white/20"
                    }`}
                  >
                    {s.id}. {s.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. SPLIT ARCHITECTURAL SHOWCASE (PIQUE Window + 01-07 Rows)  */}
        {/* ============================================================ */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Floating Window Card (PIQUE #162026 Theme) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[28px] sm:rounded-[34px] overflow-hidden bg-[#162026] text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] border border-white/15 isolate">
              {/* Top Chrome Bar (Matching FeaturedWorkSection PIQUE Frame) */}
              <div className="flex items-center justify-between px-6 py-3.5 bg-[#10171B] border-b border-white/10 select-none">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-mono font-bold tracking-widest text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D8F96E]" />
                  <span>PILLAR {"//"} {activeService.id}</span>
                </div>

                <div className="text-xs font-mono font-bold tracking-[0.14em] text-white/75 uppercase">
                  GROWOORA
                </div>

                <div className="text-[11px] font-mono font-bold tracking-widest text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{activeService.subServices.length} MODULES</span>
                </div>
              </div>

              {/* View Mode Switcher */}
              <div className="px-6 pt-5">
                <div className="flex items-center gap-1 p-1 rounded-full bg-[#10171B] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setStageTab("overview")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      stageTab === "overview"
                        ? "bg-[#D8F96E] text-[#111817] shadow-sm"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>MODULES</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStageTab("3d")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      stageTab === "3d"
                        ? "bg-[#D8F96E] text-[#111817] shadow-sm"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>3D VIEW</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStageTab("deliverables")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      stageTab === "deliverables"
                        ? "bg-[#D8F96E] text-[#111817] shadow-sm"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>DELIVERY</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Stage Content */}
              <div className="p-6">
                {stageTab === "overview" && (
                  <div className="space-y-4">
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                        {activeService.serviceHeading}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-serif text-white leading-[1.15] mt-1.5">
                        {activeService.headline}
                      </h3>
                    </div>

                    <p className="text-sm text-white/75 leading-relaxed">
                      {activeService.subtitle}
                    </p>

                    {/* Sub-services interactive list */}
                    <div className="pt-2 space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block">
                        INCLUDED SUB-SERVICES
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeService.subServices.map((sub) => (
                          <Link
                            key={sub.code}
                            href={`/services/${activeService.slug}#${sub.slug}`}
                            className="group/sub flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#172227] hover:bg-[#0C2E35] border border-white/10 hover:border-[#D8F96E]/50 transition-all"
                          >
                            <div className="min-w-0">
                              <span className="text-[10px] font-mono text-[#D8F96E] block">
                                {sub.code}
                              </span>
                              <span className="text-xs font-semibold text-white truncate block">
                                {sub.title}
                              </span>
                            </div>
                            <ArrowUpRight className="w-3.5 h-3.5 text-white/50 group-hover/sub:text-[#D8F96E] shrink-0 transition-colors" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {stageTab === "3d" && (
                  <div className="h-[310px] w-full relative rounded-2xl bg-[#0C2E35] border border-white/10 overflow-hidden">
                    <div className="absolute top-3 left-3 text-[10px] font-mono uppercase text-[#D8F96E] bg-black/40 px-2.5 py-1 rounded-full border border-white/10 z-10">
                      INTERACTIVE 3D {"//"} {activeService.id}
                    </div>
                    <CanvasContainer camera={{ position: [0, 0, 4.3], fov: 40 }}>
                      <Service3DVisual
                        type={activeService.type}
                        isHovered={true}
                      />
                    </CanvasContainer>
                  </div>
                )}

                {stageTab === "deliverables" && (
                  <div className="rounded-2xl bg-[#172227] border border-white/10 p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#D8F96E] font-bold">
                        WHAT WE DELIVER
                      </span>
                      <span className="text-[11px] font-mono text-white/60">
                        {activeService.whatWeDeliver.length} ITEMS
                      </span>
                    </div>
                    <ul className="grid grid-cols-1 gap-2 max-h-[250px] overflow-y-auto pr-1">
                      {activeService.whatWeDeliver.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#D8F96E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Bottom Action Strip (Chaleit Lime CTA Style) */}
                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <Link
                    href={`/services/${activeService.slug}`}
                    className="flex-1 bg-[#D8F96E] hover:bg-[#cbf056] text-[#111817] font-bold text-xs sm:text-sm px-5 py-3 rounded-full flex items-center justify-between transition-all shadow-md active:scale-95"
                  >
                    <span>Explore {activeService.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#contact"
                    className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-medium text-center transition-all"
                  >
                    Start Project
                  </a>
                </div>
              </div>

              <div className="h-3 bg-[#0E161B] w-full" />
            </div>
          </div>

          {/* Right Column: All 7 Service Pillars (Sculptural #EBE9E1 / #FFFFFF Cards) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {servicesData.map((service) => {
              const isActive = activeId === service.id;
              const isExpanded = expandedId === service.id;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onClick={() => handleRowClick(service.id)}
                  data-cursor="EXPLORE"
                  className={`group rounded-[26px] sm:rounded-[32px] p-6 sm:p-8 transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? "bg-white border-[#0F1D07]/20 shadow-xl"
                      : "bg-[#EBE9E1]/80 hover:bg-white border-transparent hover:border-[#0F1D07]/10"
                  }`}
                >
                  {/* Row Header */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`text-lg sm:text-2xl font-mono font-bold transition-colors ${
                          isActive
                            ? "text-[#20A85A]"
                            : "text-[#52605D]/60 group-hover:text-[#0F1D07]"
                        }`}
                      >
                        {service.id}
                      </span>

                      <div className="min-w-0">
                        <h3 className="text-xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1D07] truncate">
                          {service.title}
                        </h3>
                        <p className="text-xs font-mono text-[#52605D] mt-0.5 truncate">
                          {service.subServices.length} specialized services •{" "}
                          {service.badge}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <Link
                        href={`/services/${service.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${service.title} page`}
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? "bg-[#D8F96E] text-[#111817] scale-105 shadow-md"
                            : "bg-white border border-[#111817]/10 text-[#0F1D07] group-hover:bg-[#111817] group-hover:text-white"
                        }`}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  <div
                    className={`grid transition-all duration-500 ease-in-out ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100 mt-6 pt-6 border-t border-[#111817]/10"
                        : "grid-rows-[0fr] opacity-0 overflow-hidden"
                    }`}
                  >
                    <div className="overflow-hidden space-y-5">
                      <p className="font-serif italic text-lg sm:text-xl text-[#0F1D07]">
                        &ldquo;{service.headline}&rdquo;
                      </p>

                      <p className="text-sm sm:text-base text-[#52605D] leading-relaxed">
                        {service.paragraphs[1] || service.subtitle}
                      </p>

                      {/* Sub-Service Pills */}
                      <div className="flex flex-wrap gap-2">
                        {service.subServices.map((sub) => (
                          <Link
                            key={sub.code}
                            href={`/services/${service.slug}#${sub.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1.5 rounded-full bg-[#F4F3ED] hover:bg-[#111817] text-[#0F1D07] hover:text-white border border-[#111817]/10 transition-colors"
                          >
                            <span className="text-[#20A85A] font-bold">
                              {sub.code}
                            </span>
                            <span>{sub.title}</span>
                          </Link>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <span className="text-xs font-semibold text-[#0F1D07]">
                          {service.closingLine}
                        </span>
                        <Link
                          href={`/services/${service.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#20A85A] hover:text-[#0F1D07] transition-colors"
                        >
                          <span>Full {service.shortTitle} Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
