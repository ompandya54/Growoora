"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  LayoutGrid,
  Sparkles,
} from "lucide-react";

function SubServiceSpecification({ sub, categoryTitle }) {
  return (
    <div id={sub.slug} className="scroll-mt-32 space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4 sm:pb-5">
        <div>
          <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" />
            <span>
              {sub.code} {"//"} {categoryTitle}
            </span>
          </span>
          <h4 className="text-xl sm:text-3xl font-bold tracking-[-0.025em] text-white mt-1.5 sm:mt-2">
            {sub.title}
          </h4>
          <p className="font-serif italic text-base sm:text-xl text-[#8FE63B] mt-1">
            {sub.headline}
          </p>
        </div>
      </div>

      {/* Sub-service Editorial Copy */}
      <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-base text-white/80 leading-relaxed">
        {sub.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {/* Bullet / Numbered Lists */}
      {sub.listSections && sub.listSections.length > 0 && (
        <div
          className={`grid grid-cols-1 ${
            sub.listSections.length >= 2 ? "md:grid-cols-2" : ""
          } gap-4 sm:gap-5`}
        >
          {sub.listSections.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl bg-[#172227] border border-white/10 p-4 sm:p-5"
            >
              <h5 className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#8FE63B] mb-3">
                {section.title}
              </h5>
              {section.ordered ? (
                <ol className="space-y-2">
                  {section.items.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85"
                    >
                      <span className="font-mono font-bold text-[#8FE63B] shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-white/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Callout Card */}
      {sub.callout && (
        <div className="rounded-2xl bg-[#0C2E35] border border-white/15 p-4 sm:p-6">
          <h5 className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#8FE63B] mb-1.5 sm:mb-2">
            {sub.callout.title}
          </h5>
          <p className="text-xs sm:text-base text-white/90 leading-relaxed">
            {sub.callout.body}
          </p>
        </div>
      )}

      {/* Optional Note */}
      {sub.note && (
        <p className="text-xs sm:text-sm text-white/65 italic border-l-2 border-[#8FE63B]/60 pl-3.5 sm:pl-4">
          {sub.note}
        </p>
      )}

      {/* Closing Tagline + Action Pill */}
      <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
        <p className="text-xs sm:text-base font-semibold text-white">
          {sub.closingLine}
        </p>
        <a
          href="#contact"
          className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 px-5 py-2.5 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111817] font-bold text-xs sm:text-sm transition-all shadow-md shrink-0 active:scale-95"
        >
          <span>Discuss {sub.title}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

export default function ServicePillarShowcase({
  service,
  variant = "hub", // "hub" | "detail"
  index = 0,
}) {
  const [activeSubCode, setActiveSubCode] = useState(
    service.subServices[0]?.code || ""
  );
  const [showAllExpanded, setShowAllExpanded] = useState(variant === "detail");

  const activeSub =
    service.subServices.find((s) => s.code === activeSubCode) ||
    service.subServices[0];

  const isAltSurface = index % 2 === 1;

  return (
    <article
      id={service.slug}
      className={`scroll-mt-32 rounded-[24px] sm:rounded-[38px] md:rounded-[44px] p-4 sm:p-10 lg:p-14 transition-colors border ${
        isAltSurface
          ? "bg-white border-[#111817]/10 shadow-sm"
          : "bg-[#EBE9E1] border-[#111817]/5"
      }`}
    >
      {/* Top Pillar Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start pb-7 sm:pb-10 border-b border-[#111817]/10">
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#111817] text-white text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" />
              <span>{service.categoryLabel}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F4F3ED] border border-[#111817]/10 text-[10px] sm:text-[11px] font-mono font-bold text-[#52605D] uppercase">
              {service.subServices.length} Sub-Services
            </span>
          </div>

          <div>
            <p className="text-xs sm:text-base font-mono font-bold text-[#20A85A] uppercase tracking-wide mb-1.5 sm:mb-2">
              {service.serviceHeading}
            </p>
            <h2 className="text-2xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] sm:leading-[1.03] text-[#0F1D07]">
              {service.headline}
            </h2>
          </div>

          <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-base text-[#52605D] leading-relaxed max-w-2xl">
            {service.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
            <p className="font-serif italic text-base sm:text-xl text-[#0F1D07]">
              &ldquo;{service.closingLine}&rdquo;
            </p>
            {variant === "hub" && (
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-full bg-[#111817] hover:bg-[#8FE63B] text-white hover:text-[#111817] text-xs font-mono font-bold transition-all w-full sm:w-auto"
              >
                <span>Open Dedicated Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Right: What We Deliver & Secondary Benefits */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-3.5 sm:gap-4">
          <div className="rounded-[20px] sm:rounded-[24px] bg-[#0C2E35] text-white p-4 sm:p-7 shadow-lg border border-white/10">
            <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-white/10">
              <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#8FE63B]">
                What We Deliver
              </span>
              <Sparkles className="w-4 h-4 text-[#8FE63B]" />
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {service.whatWeDeliver.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs sm:text-sm text-white/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8FE63B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {service.secondaryList && service.secondaryList.length > 0 && (
            <div className="rounded-[20px] sm:rounded-[24px] bg-[#F4F3ED] border border-[#111817]/10 p-4 sm:p-6">
              <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#20A85A] block mb-2.5 sm:mb-3">
                {service.secondaryListTitle}
              </span>
              <ul className="space-y-1.5 sm:space-y-2">
                {service.secondaryList.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#0F1D07] font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#20A85A] mt-1.5 sm:mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Sub-Services Window Section */}
      <div className="pt-6 sm:pt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-5">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#20A85A] shrink-0" />
            <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#0F1D07]">
              Specialized {service.title} ({service.subServices.length})
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowAllExpanded((prev) => !prev)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#111817] text-[#0F1D07] hover:text-white border border-[#111817]/15 text-xs font-mono font-bold transition-all cursor-pointer shadow-2xs"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>
              {showAllExpanded
                ? "Switch to Interactive Tabs"
                : `Expand All ${service.subServices.length} Sub-Services`}
            </span>
          </button>
        </div>

        {/* PIQUE Dark Window Container */}
        <div className="rounded-[20px] sm:rounded-[32px] overflow-hidden bg-[#162026] text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] border border-white/15">
          {/* Top Chrome Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-3 sm:py-3.5 bg-[#10171B] border-b border-white/10 select-none gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-white/90 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" />
              <span>{service.id} {"//"} SPEC</span>
            </div>
            <div className="text-[11px] sm:text-sm font-bold tracking-[0.08em] text-white uppercase truncate px-2">
              {service.title}
            </div>
            <a
              href="#contact"
              className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-white/80 hover:text-[#8FE63B] transition-colors flex items-center gap-1.5 shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>INQUIRE</span>
            </a>
          </div>

          {!showAllExpanded ? (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Sub-service Selector: Clean 2-col Tap Grid on Mobile, Vertical Sidebar on Desktop */}
              <div className="lg:col-span-4 bg-[#10171B]/60 border-b lg:border-b-0 lg:border-r border-white/10 p-3 sm:p-6 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-2">
                {service.subServices.map((sub) => {
                  const isSelected = activeSub?.code === sub.code;
                  return (
                    <button
                      key={sub.code}
                      type="button"
                      onClick={() => setActiveSubCode(sub.code)}
                      className={`text-left px-3 sm:px-4 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer border ${
                        isSelected
                          ? "bg-[#8FE63B] text-[#111817] border-[#8FE63B] shadow-md"
                          : "bg-white/5 hover:bg-white/10 text-white border-white/10"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-mono font-bold block ${
                          isSelected ? "text-[#111817]/75" : "text-[#8FE63B]"
                        }`}
                      >
                        {sub.code}
                      </span>
                      <span className="text-[11px] sm:text-sm font-bold block mt-0.5 leading-snug">
                        {sub.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Sub-service Specification */}
              <div className="lg:col-span-8 p-4 sm:p-8 lg:p-10">
                {activeSub && (
                  <SubServiceSpecification
                    sub={activeSub}
                    categoryTitle={service.title}
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="p-4 sm:p-8 lg:p-10 divide-y divide-white/10 space-y-8 sm:space-y-10">
              {service.subServices.map((sub, sIdx) => (
                <div key={sub.code} className={sIdx > 0 ? "pt-8 sm:pt-10" : ""}>
                  <SubServiceSpecification
                    sub={sub}
                    categoryTitle={service.title}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="h-3 bg-[#0E161B] w-full" />
        </div>
      </div>
    </article>
  );
}
