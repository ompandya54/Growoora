"use client";

import React, { useState } from "react";
import { testimonialsData } from "@/data/testimonials";
import { ArrowRight } from "lucide-react";

const CLIENT_INITIALS = {
  "01": "EV",
  "02": "MT",
  "03": "SC",
};

export default function HomeTestimonialsCard() {
  const [activeId, setActiveId] = useState(testimonialsData[0].id);

  const activeItem =
    testimonialsData.find((t) => t.id === activeId) || testimonialsData[0];

  return (
    <section className="py-12 sm:py-20 bg-[#F4F4F0] text-[#111111]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered Obsidian Rounded Testimonials Card (Matching Video 00:36 - 00:42) */}
        <div className="rounded-[24px] sm:rounded-[36px] bg-[#121313] text-white px-5 sm:px-14 py-12 sm:py-20 text-center shadow-2xl border border-white/10">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-white/60 mb-5 sm:mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" />
            <span>TESTIMONIALS</span>
          </div>

          <blockquote className="max-w-3xl mx-auto text-lg sm:text-3xl lg:text-[2.1rem] font-medium tracking-[-0.02em] leading-[1.35] text-white sm:min-h-[120px] flex items-center justify-center">
            &ldquo;{activeItem.quote}&rdquo;
          </blockquote>

          {/* Interactive Client Avatar Pill Switcher */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {testimonialsData.map((item) => {
              const isSelected = item.id === activeId;
              const initials = CLIENT_INITIALS[item.id] || "GR";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`inline-flex items-center gap-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-white text-[#111111] pl-1.5 pr-4 py-1.5 shadow-lg scale-105"
                      : "bg-white/10 hover:bg-white/20 text-white p-1.5"
                  }`}
                  aria-label={`Read testimonial from ${item.author}`}
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold ${
                      isSelected
                        ? "bg-[#121313] text-[#8FE63B]"
                        : "bg-white/15 text-white"
                    }`}
                  >
                    {initials}
                  </span>

                  {isSelected && (
                    <span className="text-left pr-1">
                      <span className="text-xs font-bold block leading-none">
                        {item.author}
                      </span>
                      <span className="text-[10px] text-[#666666] block mt-0.5 leading-none">
                        {item.company}
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-7">
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-[#8FE63B] transition-colors"
            >
              <span>View project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
