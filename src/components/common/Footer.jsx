"use client";

import React from "react";
import Link from "next/link";
import GrowooraLogo from "./GrowooraLogo";
import { SOCIAL_PROFILES } from "@/lib/seo";
import { ArrowUp, ArrowUpRight } from "lucide-react";

// 5x7 dot-matrix bitmap font for lowercase "growoora" (Matching Video 01:07 - 01:10)
const DOT_LETTERS = {
  g: [
    "01110",
    "10001",
    "10001",
    "01111",
    "00001",
    "10001",
    "01110",
  ],
  r: [
    "00000",
    "10110",
    "11001",
    "10000",
    "10000",
    "10000",
    "10000",
  ],
  o: [
    "00000",
    "01110",
    "10001",
    "10001",
    "10001",
    "10001",
    "01110",
  ],
  w: [
    "00000",
    "10001",
    "10001",
    "10101",
    "10101",
    "11011",
    "10001",
  ],
  a: [
    "00000",
    "01110",
    "00001",
    "01111",
    "10001",
    "10011",
    "01101",
  ],
};

function DotMatrixWordmark() {
  const word = "growoora".split("");

  return (
    <div
      aria-label="growoora"
      className="relative w-full pt-8 pb-4 select-none overflow-hidden group"
    >
      {/* Ambient Emerald/Lime Glow Behind Dot Matrix */}
      <div className="pointer-events-none absolute left-1/3 top-1/2 -translate-y-1/2 w-64 h-40 rounded-full bg-[#8FE63B]/20 blur-[70px] opacity-60 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="grid grid-cols-8 gap-1.5 sm:gap-4 lg:gap-6 items-end w-full">
        {word.map((char, charIdx) => {
          const matrix = DOT_LETTERS[char];
          return (
            <div key={`${char}-${charIdx}`} className="grid grid-cols-5 gap-[1.5px] sm:gap-1">
              {matrix.flatMap((row, rIdx) =>
                row.split("").map((cell, cIdx) => (
                  <span
                    key={`${rIdx}-${cIdx}`}
                    className={`aspect-square rounded-[2px] sm:rounded-[3px] transition-colors duration-500 ${
                      cell === "1"
                        ? charIdx === 2 || charIdx === 3
                          ? "bg-white/90 group-hover:bg-[#8FE63B]"
                          : "bg-white/85 group-hover:bg-white"
                        : "bg-transparent"
                    }`}
                  />
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0D0E0E] text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top 4-Column Editorial Grid (Matching Video 01:07 - 01:10) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand Tag */}
          <div className="lg:col-span-4 space-y-3">
            <GrowooraLogo
              className="w-8 h-8"
              showText={false}
              strokeColor="#FFFFFF"
            />
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-white">
              GROWOORA — DIGITAL PRODUCT STUDIO
            </p>
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/45">
              IDEA • DESIGN • BUILD • LAUNCH
            </p>
          </div>

          {/* Col 2: Menu */}
          <div className="lg:col-span-2 flex flex-col gap-2.5 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1">
              MENU
            </span>
            <Link href="/" className="text-white/80 hover:text-[#8FE63B] transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-white/80 hover:text-[#8FE63B] transition-colors">
              Services
            </Link>
            <Link href="/work" className="text-white/80 hover:text-[#8FE63B] transition-colors">
              Work
            </Link>
            <Link href="/process" className="text-white/80 hover:text-[#8FE63B] transition-colors">
              Process
            </Link>
            <Link href="/about" className="text-white/80 hover:text-[#8FE63B] transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-white/80 hover:text-[#8FE63B] transition-colors">
              Contact
            </Link>
          </div>

          {/* Col 3: Connect */}
          <div className="lg:col-span-2 flex flex-col gap-2.5 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1">
              CONNECT
            </span>
            <Link href="/printigo" className="text-white/80 hover:text-[#8FE63B] transition-colors">
              Printigo POS App
            </Link>
            <Link href="/gandhinagar" className="text-white/80 hover:text-[#8FE63B] transition-colors">
              Growoora Gandhinagar
            </Link>
            <a
              href={SOCIAL_PROFILES.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-[#8FE63B] transition-colors"
            >
              Instagram ↗
            </a>
            <a
              href={SOCIAL_PROFILES.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-[#8FE63B] transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href="tel:+917016653952"
              className="text-white/80 hover:text-[#8FE63B] transition-colors"
            >
              Phone ↗
            </a>
          </div>

          {/* Col 4: Direct Contact + Yellow Pill CTA */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-3">
            <a
              href="mailto:growoora.info@gmail.com"
              className="text-sm sm:text-base font-bold text-[#8FE63B] hover:underline"
            >
              growoora.info@gmail.com
            </a>
            <a
              href="tel:+917016653952"
              className="text-xs font-mono text-white/75 hover:text-white transition-colors"
            >
              +91 7016653952
            </a>
            <span className="text-xs text-white/55">Gandhinagar, Gujarat, India</span>
            <Link
              href="/contact"
              className="mt-1 group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs font-bold transition-all"
            >
              <span>Book a free call</span>
              <span className="w-6 h-6 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Middle Utility Bar */}
        <div className="py-5 flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono uppercase tracking-widest text-white/45 border-b border-white/10">
          <Link href="/printigo/privacy-policy" className="hover:text-white transition-colors">
            PRIVACY POLICY • TERMS
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-[#8FE63B] transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

        {/* Massive Dot-Matrix Pixel Wordmark */}
        <DotMatrixWordmark />
      </div>
    </footer>
  );
}
