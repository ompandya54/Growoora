"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import GrowooraLogo from "../common/GrowooraLogo";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Mail,
  Phone,
} from "lucide-react";

const SPECIALTIES = [
  "Creative Tech Studio.",
  "Product Builders.",
  "Growth Engineers.",
];

const TECH_ECOSYSTEM = [
  "Next.js",
  "React",
  "TypeScript",
  "Flutter",
  "Node.js",
  "Figma",
  "PostgreSQL",
  "AWS",
  "Docker",
  "OpenAI",
  "Google Ads",
  "Meta Ads",
];

export default function HomeStudioAboutSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((i) => (i + 1) % SPECIALTIES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="about"
      className="relative bg-[#F4F4F0] text-[#111111] pt-16 sm:pt-24 pb-16 overflow-hidden"
    >
      {/* Decorative Yellow Ribbon Flowing From Process Section Above (00:29 - 00:32) */}
      <svg
        viewBox="0 0 1200 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-0 left-0 w-full h-36 sm:h-48 pointer-events-none opacity-85"
        preserveAspectRatio="none"
      >
        <path
          d="M 180 0 C 120 110, 320 180, 560 110 C 780 45, 960 75, 1140 165"
          stroke="#8FE63B"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Studio Intro (Matching Video 00:29 - 00:33) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#555754]">
              <span className="w-2 h-2 rounded-full bg-[#20A85A] animate-pulse" />
              <span>Available for new projects</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.03] text-[#111111]">
              Hello, <br />
              We&apos;re{" "}
              <span className="relative inline-block">
                Growoora
                <span className="block text-xl sm:text-2xl font-serif italic font-normal text-[#073B3C] mt-1">
                  {SPECIALTIES[roleIdx]}
                </span>
              </span>
            </h2>

            <p className="text-base sm:text-lg font-bold text-[#111111]">
              More Than a Service Provider. A Partner in Your Digital Journey.
            </p>

            <p className="text-sm sm:text-base text-[#555754] leading-relaxed max-w-xl">
              6+ digital disciplines across software development, web &amp;
              mobile apps, UI/UX design, AI automation, cloud engineering, and
              digital marketing. You work directly with senior builders from the
              first call to launch day.
            </p>

            {/* Dual CTA Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-95"
              >
                <span>Book a free call</span>
                <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-black/5 text-[#111111] border border-black/10 text-xs sm:text-sm font-semibold shadow-2xs transition-all"
              >
                <span>More about Growoora</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Direct Contact Icons */}
            <div className="flex flex-wrap items-center gap-4 pt-3 text-xs font-mono text-[#555754]">
              <a
                href="https://growoora.info"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#111111] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>growoora.info</span>
              </a>
              <a
                href="mailto:growoora.info@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-[#111111] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>growoora.info@gmail.com</span>
              </a>
              <a
                href="tel:+917016653952"
                className="inline-flex items-center gap-1.5 hover:text-[#111111] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 7016653952</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Hanging Lanyard Studio Badge (00:29 - 00:34) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            {/* Hanging Strap & Metal Clip */}
            <div className="w-8 h-16 sm:h-20 bg-gradient-to-b from-[#1A1A1A] to-[#2C2C2C] rounded-b-md shadow-md relative flex items-end justify-center">
              <div className="w-10 h-3 bg-[#111111] rounded-sm -mb-1.5 border border-white/15" />
            </div>

            {/* Interactive Tilting Obsidian Studio Pass */}
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              }}
              className="w-[240px] sm:w-[290px] rounded-[24px] sm:rounded-[26px] bg-[#121313] text-white border border-white/15 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)] p-4 sm:p-5 transition-transform duration-200 ease-out cursor-pointer select-none"
            >
              {/* Punch Slot */}
              <div className="w-12 h-2 rounded-full bg-white/15 mx-auto mb-5" />

              {/* Inner Visual Stage */}
              <div className="relative h-56 rounded-2xl bg-gradient-to-br from-[#073B3C] via-[#121313] to-[#1E2414] border border-white/10 overflow-hidden flex flex-col items-center justify-center p-5 text-center">
                <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#8FE63B]/20 blur-2xl" />
                <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center p-3 mb-4">
                  <GrowooraLogo
                    className="w-full h-full"
                    showText={false}
                    strokeColor="#FFFFFF"
                  />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8FE63B]">
                  OFFICIAL STUDIO PASS
                </span>
                <h3 className="text-xl font-extrabold tracking-tight text-white mt-1">
                  GROWOORA
                </h3>
                <p className="text-[11px] text-white/70 mt-1">
                  Start. Develop. Evolve.
                </p>
              </div>

              {/* Card Bottom Footer */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/60">
                <span>ID // GRW-2026</span>
                <span className="text-[#8FE63B] font-bold">● VERIFIED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Monochrome Tech & Tools Icon Strip (Matching 00:33 - 00:35) */}
        <div className="mt-16 pt-10 border-t border-black/8">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {TECH_ECOSYSTEM.map((tech) => (
              <div
                key={tech}
                className="px-4 py-2.5 rounded-xl bg-white border border-black/8 shadow-2xs text-xs font-mono font-bold text-[#111111]/70 hover:text-[#111111] hover:border-[#8FE63B] transition-all"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
