"use client";

import React, { useState } from "react";
import { servicesFaq } from "@/data/services";
import { Plus, X } from "lucide-react";

export default function HomeFaqSplitSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 sm:py-24 bg-[#F4F4F0] text-[#111111]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Column (Matching Video 00:48 - 00:50) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03] text-[#111111]">
              Questions <br />
              founders ask.
            </h2>
            <p className="text-xs sm:text-sm text-[#555754] leading-relaxed max-w-xs">
              Still have a question? Send us a message on{" "}
              <a
                href="tel:+917016653952"
                className="underline font-semibold text-[#111111]"
              >
                +91 7016653952
              </a>{" "}
              or{" "}
              <a
                href="mailto:growoora.info@gmail.com"
                className="underline font-semibold text-[#111111]"
              >
                email us
              </a>
              .
            </p>
          </div>

          {/* Right Column: Numbered White FAQ Cards (01 - 10 from PDF) */}
          <div className="lg:col-span-8 space-y-3">
            {servicesFaq.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.number}
                  className="rounded-2xl bg-white border border-black/8 shadow-2xs overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono font-bold text-[#999994]">
                        {item.number}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-[#111111] tracking-tight">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#111111] text-white"
                          : "bg-[#F4F4F0] text-[#111111]"
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-2 sm:pl-14 text-xs sm:text-sm text-[#555754] leading-relaxed border-t border-black/5">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
