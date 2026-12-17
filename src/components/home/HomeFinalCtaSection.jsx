"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";

const CTA_VERBS = ["DESIGN IT.", "BUILD IT.", "LAUNCH IT."];

const STRIP_TILES = [
  {
    id: "tile-1",
    label: "UI / UX SYSTEMS",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "tile-2",
    label: "CLOUD & DEVOPS",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "tile-3",
    label: "GROWOORA STUDIO",
    isCenter: true,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "tile-4",
    label: "WEB PLATFORMS",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "tile-5",
    label: "MOBILE APPS",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=700&auto=format&fit=crop",
  },
];

export default function HomeFinalCtaSection() {
  const [verbIdx, setVerbIdx] = useState(0);
  const [charCount, setCharCount] = useState(CTA_VERBS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = CTA_VERBS[verbIdx];
    let timeout;

    if (!isDeleting && charCount < word.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 85);
    } else if (!isDeleting && charCount === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 45);
    } else if (isDeleting && charCount === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setVerbIdx((i) => (i + 1) % CTA_VERBS.length);
      }, 150);
    }

    return () => clearTimeout(timeout);
  }, [verbIdx, charCount, isDeleting]);

  const typedVerb = CTA_VERBS[verbIdx].slice(0, charCount);

  return (
    <section
      id="contact"
      className="pt-10 pb-16 sm:pb-24 bg-[#F4F4F0] text-[#111111]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
        {/* 1. Split Brand Divider (Matching Video 00:51) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-4 border-y border-black/10">
          <div className="flex items-baseline gap-3">
            <span className="text-4xl sm:text-5xl font-bold tracking-[-0.04em]">
              Growoora
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#666666]">
              START. DEVELOP. EVOLVE.
            </span>
          </div>

          <div className="hidden sm:block w-px h-10 bg-black/15" />

          <div className="flex items-baseline gap-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#666666]">
              WEB • APPS • AI • GROWTH
            </span>
            <span className="text-4xl sm:text-5xl font-bold tracking-[-0.04em]">
              Studio
            </span>
          </div>
        </div>

        {/* 2. Dark Obsidian Animated CTA Card (Matching Video 00:52 - 00:58) */}
        <div className="rounded-[30px] sm:rounded-[38px] bg-[#121313] text-white px-6 sm:px-14 py-16 sm:py-24 text-center shadow-2xl border border-white/10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono font-semibold text-white/85 mb-7">
            <span className="w-2 h-2 rounded-full bg-[#8FE63B] animate-pulse" />
            <span>Ready for new projects</span>
          </div>

          <h2 className="text-[1.75rem] sm:text-5xl lg:text-7xl font-extrabold tracking-[-0.035em] leading-[1.02] uppercase">
            <span className="block leading-[1.05]">HAVE AN IDEA?</span>
            <span className="mt-1 flex items-center justify-center gap-3 h-[1.12em]">
              <span className="leading-none">LET&apos;S</span>
              <span className="inline-flex items-center h-[1.05em] text-[#8FE63B] leading-none whitespace-nowrap">
                <span>{typedVerb}</span>
                <span aria-hidden="true" className="inline-block w-0 overflow-hidden select-none">{"\u200B"}</span>
                <span className="inline-block w-[3px] h-[0.78em] bg-[#8FE63B] ml-1 animate-pulse shrink-0" />
              </span>
            </span>
          </h2>

          <p className="max-w-md mx-auto text-xs sm:text-sm text-white/65 leading-relaxed mt-5">
            Tell us about your business. We&apos;ll reply within 24 hours with
            ideas you can use, whether or not you hire us.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:growoora.info@gmail.com?subject=Free%20Discovery%20Call%20-%20Growoora"
              className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2.5 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs sm:text-sm font-bold shadow-lg transition-all active:scale-95"
            >
              <span>Book a free call</span>
              <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href="tel:+917016653952"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#8FE63B]" />
              <span>+91 7016653952</span>
            </a>

            <a
              href="mailto:growoora.info@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/80 hover:text-[#8FE63B] transition-colors px-2"
            >
              <span>Send a message</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 3. Horizontal Visual Strip Below CTA (Matching Video 00:58 - 01:07) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 items-center">
          {STRIP_TILES.map((tile) => (
            <div
              key={tile.id}
              className={`group relative rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm ${
                tile.isCenter
                  ? "col-span-2 sm:col-span-1 h-44 sm:h-52"
                  : "h-36 sm:h-44"
              }`}
            >
              <Image
                src={tile.image}
                alt={tile.label}
                fill
                unoptimized
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className="absolute bottom-3 left-3 text-[9px] font-mono font-bold tracking-widest text-white uppercase">
                {tile.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
