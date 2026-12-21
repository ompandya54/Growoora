"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CYCLING_WORDS = [
  "Mobile Apps.",
  "Marketing.",
  "Websites.",
  "Software.",
  "SEO & Ads.",
];

// Real brands we've worked with. Listed twice so the strip is long enough to loop.
const REAL_CLIENTS = [
  { name: "PRINTIGO", shape: "ring" },
  { name: "ICONIC CLOTHS", shape: "square" },
  { name: "DAILY ICONIC", shape: "diamond" },
  { name: "AER DRONE FILMS", shape: "triangle" },
];
const PARTNER_LOGOS = [...REAL_CLIENTS, ...REAL_CLIENTS];

function PartnerGlyph({ shape }) {
  switch (shape) {
    case "diamond":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <path d="M10 1L19 10L10 19L1 10Z" />
        </svg>
      );
    case "square":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <rect x="2" y="2" width="7" height="7" rx="1.5" />
          <rect x="11" y="2" width="7" height="7" rx="1.5" />
          <rect x="2" y="11" width="7" height="7" rx="1.5" />
          <rect x="11" y="11" width="7" height="7" rx="1.5" opacity="0.45" />
        </svg>
      );
    case "triangle":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <path d="M10 2L18 17H2L10 2Z" />
        </svg>
      );
    case "ring":
    default:
      return (
        <svg
          viewBox="0 0 20 20"
          className="w-4 h-4 stroke-current fill-none shrink-0"
          strokeWidth="2.8"
        >
          <circle cx="10" cy="10" r="6.5" />
        </svg>
      );
  }
}

export default function HomeHeroSection({ ready = true }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(CYCLING_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  // Smooth typewriter cycling for App, Marketing, Websites, Software & Growth
  useEffect(() => {
    const currentWord = CYCLING_WORDS[wordIndex];
    let timeout;

    if (!isDeleting && charCount < currentWord.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 80);
    } else if (!isDeleting && charCount === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1350);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 42);
    } else if (isDeleting && charCount === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % CYCLING_WORDS.length);
      }, 150);
    }

    return () => clearTimeout(timeout);
  }, [wordIndex, charCount, isDeleting]);

  const typedWord = CYCLING_WORDS[wordIndex].slice(0, charCount);

  return (
    <section className="relative bg-[#F4F4F0] text-[#111111] overflow-hidden">
      {/* Above-the-fold Full-Bleed Alpine Journey Hero Stage */}
      <div
        id="hero-stage"
        className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#050C14] text-white"
      >
        {/* Optimized WebP Background Image */}
        <Image
          src="/hero.webp"
          alt="Climber giving a teammate a push up a snowy mountain ridge at dawn"
          fill
          priority
          sizes="100vw"
          className={`object-cover object-[45%_40%] sm:object-center transition-transform duration-1000 ease-out ${
            ready ? "scale-100" : "scale-105"
          }`}
        />

        {/* Lower-Left Editorial Lockup directly over Hero image */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28 lg:pb-[14vh]">
          <div
            className={`max-w-[560px] text-left transition-all duration-700 ${
              ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <h1 className="text-[clamp(1.85rem,3.65vw,3.2rem)] font-bold tracking-[-0.03em] leading-[1.12] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
              We can give a{" "}
              <span className="text-[#8FE63B]">push</span>{" "}
              in your journey
            </h1>

            <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-2 sm:gap-2.5 text-base sm:text-xl lg:text-[1.4rem] font-semibold text-white/85">
              <span>From</span>
              <span className="inline-flex items-center h-[1.48em] px-3 sm:px-3.5 rounded-xl bg-[#8FE63B] text-[#111111] font-bold shadow-[0_10px_28px_rgba(143,230,59,0.28)] leading-none whitespace-nowrap">
                <span>{typedWord}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-0 overflow-hidden select-none"
                >
                  {"\u200B"}
                </span>
                <span className="inline-block w-[2px] sm:w-[2.5px] h-[0.78em] bg-[#111111] ml-0.5 animate-pulse shrink-0" />
              </span>
              <span>to real growth.</span>
            </div>

            <div className="mt-5">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/80 hover:text-[#8FE63B] transition-colors"
              >
                <span>Explore our services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Scrolling Brand & Partner Logo Marquee */}
      <div className="w-full py-7 sm:py-9 border-b border-black/8 overflow-hidden bg-[#F4F4F0]">
        <div className="flex w-max animate-marquee items-center gap-12 sm:gap-16 px-6">
          {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex items-center gap-2.5 text-[#111111]/40 hover:text-[#111111]/85 transition-colors select-none shrink-0"
            >
              <PartnerGlyph shape={partner.shape} />
              <span className="text-xs sm:text-sm font-extrabold tracking-[0.18em] whitespace-nowrap">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
