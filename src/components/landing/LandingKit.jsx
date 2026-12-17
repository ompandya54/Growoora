"use client";

/**
 * Building blocks for the SEO landing pages (/printigo, /gandhinagar). Same look as the rest of the site: cream page, black cards, lime accents.
 */

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Plus } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import useMagnetic from "@/components/common/useMagnetic";

export function Eyebrow({ children, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] ${
        dark ? "text-[#8FE63B]" : "text-[#111111]/55"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dark ? "bg-[#8FE63B]" : "bg-[#20A85A]"}`} />
      {children}
    </span>
  );
}

function isExternal(href) {
  return href.startsWith("http");
}

export function CtaPill({ href, children }) {
  const btnRef = useRef(null);
  const labelRef = useRef(null);
  const magnetic = useMagnetic([
    { ref: btnRef, x: 0.3, y: 0.4 },
    { ref: labelRef, x: 0.1, y: 0.12 },
  ]);
  const className =
    "group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-sm font-bold shadow-[0_10px_30px_rgba(143,230,59,0.35)] transition-[background-color,scale] active:scale-95";
  const inner = (
    <>
      <span ref={labelRef} className="inline-block">
        {children}
      </span>
      <span className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </>
  );
  return isExternal(href) ? (
    <a ref={btnRef} href={href} target="_blank" rel="noopener noreferrer" {...magnetic} className={className}>
      {inner}
    </a>
  ) : (
    <Link ref={btnRef} href={href} {...magnetic} className={className}>
      {inner}
    </Link>
  );
}

export function GhostLink({ href, children, dark = false }) {
  const className = `inline-flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-semibold transition-colors ${
    dark ? "border-white/20 text-white hover:bg-white/10" : "border-black/10 bg-white text-[#111111] hover:bg-black/5"
  }`;
  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

// Visible breadcrumb trail (matches the BreadcrumbList structured data).
export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-[#555754]">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.path} className="inline-flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="w-3 h-3 text-[#111]/30" />}
            {i < items.length - 1 ? (
              <Link href={item.path} className="hover:text-[#111111] transition-colors">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-[#111111]">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHead({ eyebrow, title, intro, center = false }) {
  return (
    <Reveal className={`max-w-3xl space-y-4 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-[clamp(1.8rem,4.2vw,3rem)] font-extrabold tracking-[-0.035em] leading-[1.05]">{title}</h2>
      {intro && <p className="text-[15px] sm:text-base text-[#555754] leading-relaxed">{intro}</p>}
    </Reveal>
  );
}

// Numbered card grid used for features, services and reasons.
export function CardGrid({ items, icons = [], columns = "lg:grid-cols-4", numbered = true }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${columns} gap-4`}>
      {items.map((item, i) => {
        const Icon = icons[i];
        const body = (
          <div className="group h-full rounded-[22px] bg-white border border-black/8 p-6 transition-all duration-500 hover:bg-[#111111] hover:text-white hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(0,0,0,0.15)]">
            <div className="flex items-center justify-between">
              {Icon ? (
                <span className="w-10 h-10 rounded-xl bg-[#8FE63B] text-[#111111] flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-8deg]">
                  <Icon className="w-5 h-5" />
                </span>
              ) : (
                <span className="w-2.5 h-2.5 rounded-full bg-[#8FE63B]" />
              )}
              {numbered && (
                <span className="text-xs font-mono font-bold text-[#111]/30 group-hover:text-[#8FE63B] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
            </div>
            <h3 className="mt-5 text-lg font-extrabold tracking-tight leading-snug">{item.title}</h3>
            <p className="mt-2 text-sm text-[#555754] group-hover:text-white/70 leading-relaxed transition-colors">{item.text}</p>
            {item.href && (
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#20A85A] group-hover:text-[#8FE63B]">
                Learn more <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            )}
          </div>
        );
        return (
          <Reveal key={item.title} delay={(i % 4) * 80}>
            {item.href ? (
              <Link href={item.href} className="block h-full">
                {body}
              </Link>
            ) : (
              body
            )}
          </Reveal>
        );
      })}
    </div>
  );
}

// FAQ accordion. Uses <details>, so every answer is in the page HTML for search
// engines and AI assistants, and it works without JavaScript.
export function Faq({ items }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details
          key={item.question}
          open={i === 0}
          className="group rounded-2xl bg-white border border-black/8 open:shadow-[0_14px_40px_-20px_rgba(0,0,0,0.25)] transition-shadow"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 sm:px-6 py-4 sm:py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-sm sm:text-base font-bold tracking-tight">{item.question}</h3>
            <span className="w-7 h-7 shrink-0 rounded-full bg-[#F4F4F0] flex items-center justify-center transition-all duration-300 group-open:rotate-45 group-open:bg-[#8FE63B]">
              <Plus className="w-3.5 h-3.5" />
            </span>
          </summary>
          <p className="px-5 sm:px-6 pb-5 -mt-1 text-sm sm:text-[15px] text-[#555754] leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ eyebrow, title, text, primary, secondary }) {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="relative rounded-[28px] sm:rounded-[40px] bg-[#121313] text-white p-6 sm:p-12 lg:p-16 border border-white/10 shadow-2xl overflow-hidden">
          <div className="pointer-events-none absolute -top-32 -right-32 w-[460px] h-[460px] rounded-full bg-[#8FE63B]/15 blur-[110px]" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-8 space-y-5">
              <Eyebrow dark>{eyebrow}</Eyebrow>
              <h2 className="text-[clamp(2rem,5vw,3.6rem)] font-extrabold tracking-[-0.04em] leading-[1.03]">{title}</h2>
              <p className="text-sm sm:text-[15px] text-white/65 leading-relaxed max-w-xl">{text}</p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <CtaPill href={primary.href}>{primary.label}</CtaPill>
              {secondary && (
                <GhostLink href={secondary.href} dark>
                  {secondary.label}
                </GhostLink>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
