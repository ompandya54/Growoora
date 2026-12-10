"use client";

import React, { useState } from "react";
import Link from "next/link";
import CanvasContainer from "../3d/CanvasContainer";
import {
  AboutHeroOrbScene,
  AboutMissionGlobeScene,
} from "../3d/About3DShowcase";
import {
  aboutApproach,
  aboutCta,
  aboutHero,
  coreValues,
  industriesWeServe,
  missionAndVision,
  ourStory,
  whatWeDo,
  whoWeAre,
  whyChooseAbout,
} from "@/data/about";
import { growooraContact } from "@/data/services";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Building2,
  Car,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Factory,
  Film,
  Gamepad2,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  LayoutGrid,
  Mail,
  Phone,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";

const PILLAR_ICONS = {
  "01": Code2,
  "02": Globe,
  "03": Smartphone,
  "04": Layers,
  "05": Bot,
  "06": Cloud,
  "07": Gamepad2,
  "08": TrendingUp,
};

const VALUE_ICONS = {
  "01": Sparkles,
  "02": ShieldCheck,
  "03": Compass,
  "04": Users,
  "05": Cpu,
  "06": TrendingUp,
};

const INDUSTRY_ICONS = {
  Healthcare: HeartPulse,
  Education: GraduationCap,
  "Real Estate": Building2,
  Manufacturing: Factory,
  "Retail & E-commerce": ShoppingBag,
  Finance: Briefcase,
  "Travel & Hospitality": Plane,
  "Logistics & Transportation": Truck,
  Automotive: Car,
  "Media & Entertainment": Film,
};

function Tilt3DCard({ children, className = "" }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(950px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
      }}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export default function AboutPageClient() {
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });
  const [activePillarNo, setActivePillarNo] = useState("01");
  const [showAllPillars, setShowAllPillars] = useState(false);
  const [missionMode, setMissionMode] = useState("mission");
  const [activeIndustry, setActiveIndustry] = useState(
    industriesWeServe.industries[0].name
  );

  const handleHeroPointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    setPointerPos({ x, y });
  };

  const activePillar =
    whatWeDo.pillars.find((p) => p.number === activePillarNo) ||
    whatWeDo.pillars[0];

  return (
    <div className="bg-[#F4F4F0] text-[#111111] min-h-screen overflow-hidden">
      {/* ============================================================== */}
      {/* 1. HERO SECTION WITH INTERACTIVE 3D WEBGL STAGE                */}
      {/* ============================================================== */}
      <section
        onMouseMove={handleHeroPointer}
        className="pt-24 sm:pt-36 pb-12 sm:pb-24 relative"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-[11px] font-mono font-bold uppercase tracking-widest shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#20A85A] animate-pulse" />
                <span>{aboutHero.eyebrow}</span>
              </div>

              <h1 className="text-[clamp(2.05rem,5.2vw,4.35rem)] font-bold tracking-[-0.035em] leading-[1.02] text-[#111111]">
                <span className="block">{aboutHero.titleLine1}</span>
                <span className="block">{aboutHero.titleLine2}</span>
                <span className="inline-block mt-1.5 px-3 sm:px-4 py-0.5 rounded-xl bg-[#8FE63B] text-[#111111]">
                  {aboutHero.titleHighlight}
                </span>
              </h1>

              <div className="space-y-3 text-sm sm:text-base text-[#555754] leading-relaxed">
                {aboutHero.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <p className="text-sm sm:text-base font-bold text-[#111111] pt-1">
                {aboutHero.closingLine}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-95"
                >
                  <span>Get in Touch</span>
                  <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-black/5 text-[#111111] border border-black/10 text-xs sm:text-sm font-semibold shadow-2xs transition-all"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive 3D WebGL Stage */}
            <div className="lg:col-span-5">
              <div className="relative h-[310px] sm:h-[470px] rounded-[26px] sm:rounded-[30px] bg-[#121313] border border-white/10 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(143,230,59,0.14),transparent_65%)] pointer-events-none" />

                {/* Top HUD */}
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-[#8FE63B]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B] animate-pulse" />
                    <span>3D STUDIO CORE</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-mono text-white/70">
                    START • DEVELOP • EVOLVE
                  </span>
                </div>

                {/* Live R3F 3D Canvas */}
                <div className="w-full h-full">
                  <CanvasContainer camera={{ position: [0, 0, 5.4], fov: 44 }}>
                    <AboutHeroOrbScene pointerPos={pointerPos} />
                  </CanvasContainer>
                </div>

                {/* Bottom Stage Legend */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-full bg-[#8FE63B] text-[#111111] text-[10px] font-mono font-bold">
                    01. START
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#8FE63B] text-[#111111] text-[10px] font-mono font-bold">
                    02. DEVELOP
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/15 text-white border border-white/15 text-[10px] font-mono font-bold">
                    03. EVOLVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. WHO WE ARE (OBSIDIAN ARCHITECTURAL SHOWCASE CARD)           */}
      {/* ============================================================== */}
      <section className="py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-[30px] sm:rounded-[38px] bg-[#121313] text-white p-7 sm:p-12 lg:p-14 shadow-2xl border border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#8FE63B] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" />
                  <span>{whoWeAre.eyebrow}</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06]">
                  {whoWeAre.headline}
                </h2>
              </div>
              <span className="text-xs font-mono text-white/55 uppercase tracking-widest">
                TECHNOLOGY • STRATEGY • GROWTH
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-8 text-sm sm:text-base text-white/80 leading-relaxed">
              {whoWeAre.paragraphs.map((p, idx) => (
                <p key={idx} className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.07]">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-serif italic text-lg sm:text-2xl text-[#8FE63B]">
                &ldquo;{whoWeAre.closingLine}&rdquo;
              </p>
              <a
                href="#our-story"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#111111] text-xs font-bold hover:bg-[#8FE63B] transition-colors shrink-0"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. OUR STORY — 3D TILT CARDS (01. START, 02. DEVELOP, 03. EVOLVE) */}
      {/* ============================================================== */}
      <section id="our-story" className="py-16 sm:py-24 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#555754] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                <span>{ourStory.eyebrow}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
                {ourStory.headline}
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-2.5 text-sm sm:text-base text-[#555754] leading-relaxed">
              {ourStory.introParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* 3 Interactive 3D Perspective Stage Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ourStory.stages.map((stage, idx) => {
              const isMiddle = idx === 1;
              return (
                <Tilt3DCard
                  key={stage.number}
                  className={`rounded-[28px] p-7 sm:p-8 border shadow-lg flex flex-col justify-between gap-6 ${
                    isMiddle
                      ? "bg-[#121313] text-white border-white/10 shadow-2xl"
                      : "bg-white text-[#111111] border-black/8"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                          isMiddle
                            ? "bg-[#8FE63B] text-[#111111]"
                            : "bg-[#F4F4F0] text-[#111111]"
                        }`}
                      >
                        {stage.number}. {stage.name.toUpperCase()}
                      </span>
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          idx === 0
                            ? "bg-[#8FE63B]"
                            : idx === 1
                            ? "bg-[#8FE63B]"
                            : "bg-[#20A85A]"
                        }`}
                      />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">
                        {stage.number}. {stage.name}
                      </h3>
                      <p
                        className={`text-xs font-mono font-bold uppercase tracking-wider mt-1 ${
                          isMiddle ? "text-[#8FE63B]" : "text-[#20A85A]"
                        }`}
                      >
                        {stage.subtitle}
                      </p>
                    </div>

                    <div
                      className={`space-y-2.5 text-xs sm:text-sm leading-relaxed ${
                        isMiddle ? "text-white/75" : "text-[#555754]"
                      }`}
                    >
                      {stage.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`pt-4 border-t text-[10px] font-mono uppercase tracking-widest ${
                      isMiddle
                        ? "border-white/10 text-white/50"
                        : "border-black/8 text-[#666666]"
                    }`}
                  >
                    STAGE {stage.number} OF 03
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>

          {/* Philosophy Banner */}
          <div className="rounded-[24px] bg-[#8FE63B] text-[#111111] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {ourStory.tagline}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[#111111]/80 mt-1">
                {ourStory.taglineSubtext}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-black/85 transition-colors shrink-0"
            >
              <span>See All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. WHAT WE DO — ALL 8 DISCIPLINES (INCL. 07. GAME DEVELOPMENT) */}
      {/* ============================================================== */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#555754] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                <span>{whatWeDo.eyebrow}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
                {whatWeDo.headline}
              </h2>
            </div>

            <div className="max-w-md space-y-2 text-xs sm:text-sm text-[#555754] leading-relaxed">
              {whatWeDo.introParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {whatWeDo.pillars.map((pillar) => {
                const isSelected = activePillarNo === pillar.number;
                return (
                  <button
                    key={pillar.number}
                    type="button"
                    onClick={() => {
                      setActivePillarNo(pillar.number);
                      setShowAllPillars(false);
                    }}
                    className={`px-3.5 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      !showAllPillars && isSelected
                        ? "bg-[#111111] text-white shadow-sm"
                        : "bg-white hover:bg-[#8FE63B] text-[#111111] border border-black/10"
                    }`}
                  >
                    {pillar.number}. {pillar.title}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowAllPillars((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#111111] text-[#111111] hover:text-white border border-black/15 text-xs font-mono font-bold transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{showAllPillars ? "Interactive Tab View" : "View All 08 Cards"}</span>
            </button>
          </div>

          {!showAllPillars ? (
            <div className="rounded-[30px] bg-white border border-black/10 p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-2xl bg-[#8FE63B] text-[#111111] flex items-center justify-center">
                    {React.createElement(PILLAR_ICONS[activePillar.number] || Code2, {
                      className: "w-5 h-5",
                    })}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#666666] uppercase tracking-widest">
                    CAPABILITY // {activePillar.number}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight">
                  {activePillar.number}. {activePillar.title}
                </h3>

                <p className="text-sm sm:text-base text-[#555754] leading-relaxed">
                  {activePillar.description}
                </p>

                <p className="text-xs sm:text-sm font-semibold text-[#111111] pt-2">
                  {activePillar.closing}
                </p>

                <div className="pt-2">
                  {activePillar.slug ? (
                    <Link
                      href={`/services/${activePillar.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#8FE63B] text-white hover:text-[#111111] text-xs font-bold transition-colors"
                    >
                      <span>Explore {activePillar.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#8FE63B] text-white hover:text-[#111111] text-xs font-bold transition-colors"
                    >
                      <span>Discuss Game Development</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl bg-[#F4F4F0] border border-black/8 p-6">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#073B3C] block mb-4">
                  {activePillar.listTitle}
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activePillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#111111] bg-white px-3.5 py-2.5 rounded-xl border border-black/6"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#20A85A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {whatWeDo.pillars.map((pillar) => {
                const IconComp = PILLAR_ICONS[pillar.number] || Code2;
                return (
                  <div
                    key={pillar.number}
                    className="rounded-[28px] bg-white border border-black/10 p-6 sm:p-8 shadow-xs flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-[#073B3C]">
                          {pillar.number}
                        </span>
                        <span className="w-9 h-9 rounded-xl bg-[#F4F4F0] flex items-center justify-center text-[#111111]">
                          <IconComp className="w-4 h-4" />
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                        {pillar.number}. {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#555754] leading-relaxed">
                        {pillar.description}
                      </p>
                      <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#111111] pt-1">
                        {pillar.listTitle}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {pillar.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-1.5 text-xs text-[#111111]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#20A85A] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-xs text-[#555754] pt-3 border-t border-black/8">
                      {pillar.closing}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. OUR MISSION & VISION WITH LIVE 3D CONNECTED GLOBE           */}
      {/* ============================================================== */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-[32px] sm:rounded-[40px] bg-[#073B3C] text-white p-7 sm:p-12 lg:p-14 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Mission & Vision Interactive Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex p-1 rounded-full bg-[#052B2C] border border-white/15">
                  <button
                    type="button"
                    onClick={() => setMissionMode("mission")}
                    className={`px-5 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      missionMode === "mission"
                        ? "bg-[#8FE63B] text-[#111111]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    Our Mission
                  </button>
                  <button
                    type="button"
                    onClick={() => setMissionMode("vision")}
                    className={`px-5 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      missionMode === "vision"
                        ? "bg-[#8FE63B] text-[#111111]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    Our Vision
                  </button>
                </div>

                {/* Active Panel */}
                {missionMode === "mission" ? (
                  <div className="space-y-4">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#8FE63B] block">
                      {missionAndVision.mission.eyebrow}
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06]">
                      {missionAndVision.mission.headline}
                    </h2>
                    <div className="space-y-3 text-sm sm:text-base text-white/80 leading-relaxed">
                      {missionAndVision.mission.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#8FE63B] block">
                      {missionAndVision.vision.eyebrow}
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06]">
                      {missionAndVision.vision.headline}
                    </h2>
                    <div className="space-y-3 text-sm sm:text-base text-white/80 leading-relaxed">
                      {missionAndVision.vision.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Live 3D Globe Stage */}
              <div className="lg:col-span-5">
                <div className="relative h-[270px] sm:h-[400px] rounded-[24px] sm:rounded-[28px] bg-[#052B2C] border border-white/15 overflow-hidden shadow-inner">
                  <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/70">
                      GLOBAL DIGITAL NETWORK
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        missionMode === "mission"
                          ? "bg-[#8FE63B] text-[#111111]"
                          : "bg-[#8FE63B] text-[#111111]"
                      }`}
                    >
                      {missionMode === "mission" ? "MISSION MODE" : "VISION MODE"}
                    </span>
                  </div>

                  <CanvasContainer camera={{ position: [0, 0, 4.6], fov: 42 }}>
                    <AboutMissionGlobeScene mode={missionMode} />
                  </CanvasContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. OUR CORE VALUES (6 3D TILT PRINCIPLE CARDS)                 */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#555754] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                <span>{coreValues.eyebrow}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
                {coreValues.headline}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base text-[#555754] leading-relaxed">
              {coreValues.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreValues.values.map((val) => {
              const IconComp = VALUE_ICONS[val.number] || Sparkles;
              return (
                <Tilt3DCard
                  key={val.number}
                  className="rounded-[24px] bg-white border border-black/8 p-6 sm:p-7 shadow-xs hover:shadow-xl transition-shadow flex flex-col justify-between gap-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-2xl bg-[#8FE63B] text-[#111111] flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-bold text-[#999994]">
                      {val.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555754] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. OUR APPROACH (6 PHASES FROM CONCEPT TO COMPLETION)          */}
      {/* ============================================================== */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#555754] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                <span>{aboutApproach.eyebrow}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
                {aboutApproach.headline}
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-2 text-sm sm:text-base text-[#555754] leading-relaxed">
              {aboutApproach.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {aboutApproach.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-[24px] bg-[#121313] text-white border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#8FE63B] text-[#111111] text-xs font-mono font-bold">
                    PHASE {step.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#8FE63B]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight mb-2.5">
                    {step.number}. {step.title}
                  </h3>
                  <div className="space-y-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                    {step.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 8. INDUSTRIES WE SERVE (ALL 10 SECTORS INTERACTIVE MATRIX)     */}
      {/* ============================================================== */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-[32px] bg-white border border-black/10 p-7 sm:p-12 shadow-sm space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 border-b border-black/8">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#073B3C] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#20A85A]" />
                  <span>{industriesWeServe.eyebrow}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.05]">
                  {industriesWeServe.headline}
                </h2>
              </div>
              <div className="lg:col-span-6 space-y-2 text-xs sm:text-sm text-[#555754] leading-relaxed">
                {industriesWeServe.introParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {industriesWeServe.industries.map((ind) => {
                const IconComp = INDUSTRY_ICONS[ind.name] || Globe;
                const isSelected = activeIndustry === ind.name;
                return (
                  <div
                    key={ind.name}
                    onMouseEnter={() => setActiveIndustry(ind.name)}
                    onClick={() => setActiveIndustry(ind.name)}
                    className={`rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      isSelected
                        ? "bg-[#121313] text-white border-[#121313] shadow-lg -translate-y-0.5"
                        : "bg-[#F4F4F0] hover:bg-[#EAEAE4] text-[#111111] border-black/6"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          isSelected
                            ? "bg-[#8FE63B] text-[#111111]"
                            : "bg-white text-[#111111]"
                        }`}
                      >
                        <IconComp className="w-4 h-4" />
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold tracking-tight">
                        {ind.name}
                      </h3>
                      <p
                        className={`text-[11px] leading-relaxed mt-1.5 ${
                          isSelected ? "text-white/75" : "text-[#555754]"
                        }`}
                      >
                        {ind.solutions}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 9. WHY CHOOSE GROWOORA? & FINAL CTA                            */}
      {/* ============================================================== */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Why Choose Growoora */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#555754] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                  <span>{whyChooseAbout.eyebrow}</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
                  {whyChooseAbout.headline}
                </h2>
              </div>
              <p className="lg:col-span-6 text-sm sm:text-base text-[#555754] leading-relaxed">
                {whyChooseAbout.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {whyChooseAbout.items.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl bg-white border border-black/8 p-6 space-y-2.5 shadow-2xs"
                >
                  <span className="text-xs font-mono font-bold text-[#20A85A]">
                    {item.number}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555754] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Final Get in Touch Obsidian Card (Page 11) */}
          <div
            id="contact"
            className="scroll-mt-24 rounded-[32px] sm:rounded-[40px] bg-[#121313] text-white p-8 sm:p-14 shadow-2xl border border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono font-bold uppercase tracking-widest text-[#8FE63B]">
                  {aboutCta.eyebrow}
                </span>

                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
                  {aboutCta.headline}
                </h2>

                <div className="space-y-3 text-sm sm:text-base text-white/75 leading-relaxed">
                  {aboutCta.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <p className="font-serif italic text-xl sm:text-2xl text-[#8FE63B]">
                  {aboutCta.tagline}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-[26px] bg-white/[0.06] border border-white/12 p-6 sm:p-8 space-y-4">
                <h3 className="text-lg font-bold tracking-tight">
                  {aboutCta.subCta}
                </h3>

                <a
                  href={`mailto:${growooraContact.email}`}
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#121313] border border-white/10 hover:border-[#8FE63B] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#8FE63B]" />
                    <span className="text-xs sm:text-sm font-bold">
                      {growooraContact.email}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/60" />
                </a>

                <a
                  href={growooraContact.phoneHref}
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#121313] border border-white/10 hover:border-[#8FE63B] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#8FE63B]" />
                    <span className="text-xs sm:text-sm font-bold font-mono">
                      {growooraContact.phone}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/60" />
                </a>

                <a
                  href={`mailto:${growooraContact.email}?subject=Start%20a%20Project%20-%20Growoora`}
                  className="w-full inline-flex items-center justify-between px-5 py-3.5 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs sm:text-sm font-bold transition-all shadow-md"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
