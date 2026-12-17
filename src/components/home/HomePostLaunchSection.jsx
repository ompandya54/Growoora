"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Target, TrendingUp } from "lucide-react";

export default function HomePostLaunchSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#F4F4F0] text-[#111111]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered Editorial Statement (Matching Video 00:43 - 00:44) */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.18] text-[#111111]">
            Launching is just the beginning.{" "}
            <span className="text-[#666666] font-semibold">
              We stay with you after launch, keep your product fast, safe and
              up to date, and help you grow it with a strategy built for your
              business.
            </span>
          </h2>
        </div>

        {/* 2-Column Interactive Bento Cards (Matching Video 00:44 - 00:47) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Card: Post-Launch Care & Maintenance */}
          <div className="rounded-[28px] bg-white border border-black/8 shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-8 overflow-hidden">
            {/* Floating Mini Status Widget */}
            <div className="rounded-2xl bg-[#F4F4F0] border border-black/6 p-5 space-y-3">
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-gradient-to-r from-[#20A85A] to-[#8FE63B] text-[#111111]">
                <div className="flex items-center gap-2 text-xs font-mono font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>GROWOORA CARE</span>
                </div>
                <span className="text-[10px] font-mono font-bold uppercase">
                  ACTIVE
                </span>
              </div>

              <div className="space-y-2">
                {[
                  { label: "Deployment & SSL Active", status: "99.9% Uptime" },
                  { label: "Backups & Security Patches", status: "Automated" },
                  { label: "Performance & Bug Fixes", status: "Monitored" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-black/6 text-[11px] sm:text-xs"
                  >
                    <span className="flex items-center gap-2 font-semibold text-[#111111] min-w-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#20A85A] shrink-0" />
                      <span className="truncate">{row.label}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#666666] shrink-0">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#666666] block mb-1.5">
                CARE &amp; MAINTENANCE
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                We don&apos;t disappear <br />
                after launch.
              </h3>
              <p className="text-xs sm:text-sm text-[#555754] mt-2 leading-relaxed">
                Hosting, maintenance, monitoring, and ongoing improvements
                handled by the same team that built your product.
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {[
                  "Hosting",
                  "Maintenance",
                  "Support",
                  "Security",
                  "Monitoring",
                ].map((tag) => (
                  <Link
                    key={tag}
                    href="/services/cloud-devops"
                    className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-[#F4F4F0] hover:bg-[#111111] text-[#111111] hover:text-white transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card: Marketing Strategy Funnel */}
          <div className="rounded-[28px] bg-white border border-black/8 shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-8 overflow-hidden">
            {/* Inverted Luminous Yellow-Green Funnel Diagram (Matching 00:45 - 00:47) */}
            <div className="relative h-56 rounded-2xl bg-[#F4F4F0] border border-black/6 p-5 flex flex-col items-center justify-between overflow-hidden">
              {/* Top Input Channel Nodes */}
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 w-full">
                {["SEO", "Google Ads", "Meta Ads", "Content"].map((ch) => (
                  <span
                    key={ch}
                    className="px-2.5 py-1 rounded-full bg-white border border-black/10 text-[10px] font-mono font-bold text-[#111111] shadow-2xs"
                  >
                    {ch}
                  </span>
                ))}
              </div>

              {/* Luminous Gradient Funnel Cone */}
              <div
                className="w-4/5 flex-1 my-2 rounded-b-3xl opacity-85"
                style={{
                  clipPath: "polygon(0% 0%, 100% 0%, 60% 100%, 40% 100%)",
                  background:
                    "linear-gradient(180deg, rgba(143,230,59,0.65) 0%, rgba(32,168,90,0.85) 100%)",
                }}
              />

              {/* Bottom Conversion Target Node */}
              <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121313] text-white text-xs font-mono font-bold shadow-md">
                <Target className="w-3.5 h-3.5 text-[#8FE63B]" />
                <span>QUALIFIED LEADS &amp; ROI</span>
                <TrendingUp className="w-3.5 h-3.5 text-[#8FE63B]" />
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#666666] block mb-1.5">
                DIGITAL GROWTH
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                Marketing Strategy
              </h3>
              <p className="text-xs sm:text-sm text-[#555754] mt-2 leading-relaxed">
                A strategy built for your product, goals and budget, combining
                SEO, social media, Google Ads, Meta Ads and content. Reports on
                leads, sales and ROI, not just impressions.
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {[
                  "SEO",
                  "Google Ads",
                  "Meta Ads",
                  "Performance",
                  "Content",
                ].map((tag) => (
                  <Link
                    key={tag}
                    href="/services/digital-marketing"
                    className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-[#F4F4F0] hover:bg-[#8FE63B] text-[#111111] transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
