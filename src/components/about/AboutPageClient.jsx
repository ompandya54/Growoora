"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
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
import Reveal from "@/components/common/Reveal";
import useMagnetic from "@/components/common/useMagnetic";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Building2,
  Car,
  Check,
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
  Mail,
  Phone,
  Plane,
  Plus,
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

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Eyebrow({ children, dark = false }) {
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

function SectionHead({ eyebrow, title, intro, dark = false }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
      <Reveal className="lg:col-span-7 space-y-4">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2 className="text-[clamp(1.9rem,4.6vw,3.4rem)] font-extrabold tracking-[-0.035em] leading-[1.04]">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal
          delay={120}
          // lg:pt-9 skips the eyebrow so the first line sits level with the headline.
          className={`lg:col-span-5 lg:pt-9 space-y-3 text-sm sm:text-[15px] leading-relaxed ${
            dark ? "text-white/65" : "text-[#555754]"
          }`}
        >
          {(Array.isArray(intro) ? intro : [intro]).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      )}
    </div>
  );
}

function CtaPill({ href, children }) {
  const btnRef = useRef(null);
  const labelRef = useRef(null);
  const magnetic = useMagnetic([
    { ref: btnRef, x: 0.3, y: 0.4 },
    { ref: labelRef, x: 0.1, y: 0.12 },
  ]);
  return (
    <Link
      ref={btnRef}
      href={href}
      {...magnetic}
      className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-sm font-bold shadow-[0_10px_30px_rgba(143,230,59,0.35)] transition-[background-color,scale] active:scale-95"
    >
      <span ref={labelRef} className="inline-block">
        {children}
      </span>
      <span className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

function JourneyCard() {
  const stages = ourStory.stages;
  // Points along the growth curve, in the SVG's 0-400 x 0-260 space.
  const points = [
    { x: 46, y: 214 },
    { x: 190, y: 150 },
    { x: 350, y: 46 },
  ];

  return (
    <div className="relative rounded-[28px] bg-[#121313] text-white border border-white/10 shadow-2xl overflow-hidden p-5 sm:p-7">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(143,230,59,0.18),transparent_55%)] pointer-events-none" />

      <div className="relative flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-[0.18em]">
        <span className="text-[#8FE63B]">The Growoora journey</span>
        <span className="text-white/40">Idea → Growth</span>
      </div>

      <svg viewBox="0 0 400 260" className="relative w-full h-auto mt-4" aria-hidden="true">
        {[65, 130, 195].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
        ))}
        <path
          d="M10 236 C 90 226, 130 176, 190 150 S 300 96, 390 20 L 390 260 L 10 260 Z"
          fill="url(#journeyFill)"
          className="contact-pop"
          style={{ animationDelay: "1.1s", animationDuration: "0.8s" }}
        />
        <path
          d="M10 236 C 90 226, 130 176, 190 150 S 300 96, 390 20"
          fill="none"
          stroke="#8FE63B"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
          className="contact-draw"
          style={{ animationDelay: "0.4s", animationDuration: "1.4s" }}
        />
        <defs>
          <linearGradient id="journeyFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#8FE63B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8FE63B" stopOpacity="0" />
          </linearGradient>
        </defs>
        {points.map((p, i) => (
          <g key={i} className="contact-pop" style={{ animationDelay: `${0.7 + i * 0.35}s` }}>
            <circle cx={p.x} cy={p.y} r="13" fill="#8FE63B" opacity="0.18" />
            <circle cx={p.x} cy={p.y} r="6" fill="#8FE63B" stroke="#121313" strokeWidth="3" />
          </g>
        ))}
      </svg>

      <ol className="relative mt-4 grid grid-cols-3 gap-2 sm:gap-3">
        {stages.map((s, i) => (
          <li
            key={s.number}
            className="contact-rise rounded-2xl bg-white/[0.05] border border-white/10 p-3 sm:p-3.5"
            style={{ animationDelay: `${0.8 + i * 0.15}s` }}
          >
            <span className="block text-[10px] font-mono font-bold text-[#8FE63B]">{s.number}</span>
            <span className="block text-sm sm:text-base font-extrabold tracking-tight mt-0.5">{s.name}</span>
            <span className="hidden sm:block text-[11px] text-white/50 leading-snug mt-1">{s.subtitle}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Hero() {
  const words1 = aboutHero.titleLine1.split(" ");
  const words2 = aboutHero.titleLine2.split(" ");

  return (
    <section className="relative pt-28 sm:pt-36 lg:pt-36 pb-16 sm:pb-24">
      <div className="pointer-events-none absolute -top-32 -right-40 w-[560px] h-[560px] rounded-full bg-[#8FE63B]/20 blur-[120px]" />

      {/* One unit: copy on the left, journey card centred beside it. */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <div
            className="contact-rise inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em]"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#20A85A] animate-pulse" />
            {aboutHero.eyebrow}
          </div>

          <h1 className="mt-6 text-[clamp(2rem,3.7vw,3.4rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-[#111111]">
            <span className="block overflow-hidden pb-1 lg:whitespace-nowrap">
              {words1.map((w, i) => (
                <React.Fragment key={w}>
                  <span className="contact-word" style={{ animationDelay: `${0.1 + i * 0.07}s` }}>
                    {w}
                  </span>{" "}
                </React.Fragment>
              ))}
            </span>
            <span className="block overflow-hidden pb-1 lg:whitespace-nowrap">
              {words2.map((w, i) => (
                <React.Fragment key={w}>
                  <span className="contact-word" style={{ animationDelay: `${0.3 + i * 0.07}s` }}>
                    {w}
                  </span>{" "}
                </React.Fragment>
              ))}
            </span>
            <span className="relative inline-block mt-1.5 ml-2 sm:ml-2.5">
              <span
                aria-hidden="true"
                className="about-highlight absolute -inset-x-2 sm:-inset-x-2.5 inset-y-0.5 rounded-xl bg-[#8FE63B]"
              />
              <span className="relative contact-rise inline-block" style={{ animationDelay: "0.55s" }}>
                {aboutHero.titleHighlight}
              </span>
            </span>
          </h1>

          <div className="mt-7 space-y-4 max-w-xl text-[15px] sm:text-base text-[#555754] leading-relaxed">
            {aboutHero.paragraphs.slice(0, 2).map((p, i) => (
              <p key={i} className="contact-rise" style={{ animationDelay: `${0.7 + i * 0.1}s` }}>
                {p}
              </p>
            ))}
          </div>

          <div
            className="contact-rise mt-8 flex flex-col sm:flex-row sm:items-center gap-3"
            style={{ animationDelay: "0.95s" }}
          >
            <CtaPill href="/contact">Get in Touch</CtaPill>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-black/5 border border-black/10 text-sm font-semibold transition-colors"
            >
              Explore Our Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 contact-rise" style={{ animationDelay: "0.6s" }}>
          <JourneyCard />
        </div>
      </div>
    </section>
  );
}

/* Remaining hero paragraphs + closing line, as a calm editorial band. */
function IntroBand() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="border-t border-black/10 pt-14 sm:pt-20 pb-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <p className="text-[clamp(1.5rem,3.2vw,2.4rem)] font-bold tracking-[-0.03em] leading-[1.18] text-[#111111]">
            {aboutHero.closingLine.split(";")[0]};
            <span className="text-[#20A85A]">{aboutHero.closingLine.split(";")[1]}</span>
          </p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-5 space-y-4 text-[15px] text-[#555754] leading-relaxed">
          {aboutHero.paragraphs.slice(2).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Who we are                                                       */
/* ------------------------------------------------------------------ */

function WhoWeAre() {
  const [lead, ...rest] = whoWeAre.paragraphs;
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-[28px] sm:rounded-[40px] bg-[#121313] text-white p-6 sm:p-12 lg:p-16 border border-white/10 shadow-2xl overflow-hidden relative">
          <div className="pointer-events-none absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-[#8FE63B]/10 blur-[100px]" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <Reveal className="lg:col-span-5 space-y-5">
              <Eyebrow dark>{whoWeAre.eyebrow}</Eyebrow>
              <h2 className="text-[clamp(1.9rem,4.4vw,3.25rem)] font-extrabold tracking-[-0.035em] leading-[1.05]">
                {whoWeAre.headline}
              </h2>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed">{lead}</p>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {rest.map((p, i) => (
                <Reveal
                  key={i}
                  delay={i * 80}
                  className={`rounded-2xl bg-white/[0.04] border border-white/[0.08] p-5 text-sm text-white/70 leading-relaxed ${
                    i === rest.length - 1 && rest.length % 2 === 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="block text-[10px] font-mono font-bold text-[#8FE63B] mb-2">0{i + 1}</span>
                  {p}
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="relative mt-10 sm:mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-xl sm:text-2xl lg:text-[28px] font-bold tracking-[-0.02em] leading-snug max-w-3xl">
              <span className="text-[#8FE63B]">&ldquo;</span>
              {whoWeAre.closingLine}
              <span className="text-[#8FE63B]">&rdquo;</span>
            </p>
            <a
              href="#our-story"
              className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-white text-[#111111] text-sm font-bold hover:bg-[#8FE63B] transition-colors shrink-0"
            >
              Read Our Story <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Our story                                                        */
/* ------------------------------------------------------------------ */

// Green fills the story panel from the bottom up as it scrolls through the screen.
function useScrollFill(panelRef, fillRef) {
  useEffect(() => {
    const panel = panelRef.current;
    const fill = fillRef.current;
    if (!panel || !fill) return;
    const setLevel = (p) => fill.style.setProperty("--fill", p.toFixed(4));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLevel(1);
      return;
    }

    // Where the scroll says the level should be. The water line is placed on
    // screen: it starts just below the lowest visible edge of the panel (the bottom
    // of the screen, if the panel runs past it) and rises to the panel's top over
    // about 90% of the panel's own height of scrolling, starting when the panel's
    // top is 95% down the screen. So the wave stays in view while it rises,
    // even when the panel is taller than the screen.
    const target = () => {
      const rect = panel.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(rect.height * 0.9, vh * 0.6);
      const raw = Math.min(Math.max((vh * 0.95 - rect.top) / span, 0), 1);
      // Ease in: the water lingers low at first, then climbs faster.
      const t = Math.pow(raw, 1.5);
      // Start 60px below the visible edge so the wave crest rises into view.
      const start = Math.min(rect.bottom, vh) + 60;
      const waterLine = start + (rect.top - start) * t;
      const p = (rect.bottom - waterLine) / rect.height;
      return Math.min(Math.max(p, 0), 1);
    };

    // The level glides toward the target instead of jumping with every scroll
    // step, so it feels like liquid catching up rather than a bar on rails.
    let level = target();
    let frame = 0;
    setLevel(level);
    const tick = () => {
      const goal = target();
      level += (goal - level) * 0.09;
      if (Math.abs(goal - level) < 0.0005) level = goal;
      setLevel(level);
      frame = level === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [panelRef, fillRef]);
}

// Two looping wave crests (drawn twice side by side so they can scroll seamlessly).
const WAVE_PATH =
  "M0 20 C 100 4, 200 4, 300 20 S 500 36, 600 20 S 800 4, 900 20 S 1100 36, 1200 20 V 40 H 0 Z";

function OurStory() {
  const panelRef = useRef(null);
  const fillRef = useRef(null);
  useScrollFill(panelRef, fillRef);

  return (
    <section id="our-story" className="py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
        <SectionHead eyebrow={ourStory.eyebrow} title={ourStory.headline} intro={ourStory.introParagraphs} />

        {/* One panel: three stages on top, tagline at the bottom, green rising behind them. */}
        <div
          ref={panelRef}
          className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#E9E9E2] border border-black/8 p-3 sm:p-6 lg:p-8"
        >
          {/* Rising green with a moving wave on top. --fill (0-1) is set by useScrollFill.
              The body is 40px taller than the panel so the wave can rise fully out of view. */}
          <div ref={fillRef} aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none" style={{ "--fill": 0 }}>
            <div
              className="absolute inset-x-0 top-0 h-[calc(100%+40px)] will-change-transform"
              style={{ transform: "translateY(calc((1 - var(--fill)) * 100% - var(--fill) * 40px))" }}
            >
              <svg
                viewBox="0 0 1200 40"
                preserveAspectRatio="none"
                className="story-wave story-wave-back absolute -top-[38px] left-0 h-10 w-[200%] text-[#8FE63B]/45"
              >
                <path d={WAVE_PATH} fill="currentColor" />
              </svg>
              <svg
                viewBox="0 0 1200 40"
                preserveAspectRatio="none"
                className="story-wave absolute -top-[30px] left-0 h-8 w-[200%] text-[#8FE63B]"
              >
                <path d={WAVE_PATH} fill="currentColor" />
              </svg>
              <div className="absolute inset-0 bg-[#8FE63B]" />
            </div>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
            {/* Line joining the stage badges (tablet and up) */}
            <div className="hidden md:block absolute top-[34px] left-[16%] right-[16%] border-t-2 border-dashed border-[#111111]/20" />

            {ourStory.stages.map((stage, i) => (
              <Reveal key={stage.number} delay={i * 140} className="relative flex flex-col">
                <div className="flex md:justify-center mb-4 sm:mb-5 pl-3 md:pl-0 pt-3 md:pt-0">
                  <span className="relative z-10 w-[68px] h-[68px] rounded-full bg-[#111111] text-[#8FE63B] flex flex-col items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
                    <span className="text-[10px] font-mono font-bold leading-none">{stage.number}</span>
                    <span className="text-[13px] font-extrabold text-white leading-tight mt-0.5">{stage.name}</span>
                  </span>
                </div>
                <div className="flex-1 rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-7 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(0,0,0,0.12)]">
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    {stage.name}
                    <span className="text-[#111111]/35"> — {stage.subtitle}</span>
                  </h3>
                  <div className="mt-4 space-y-3 text-sm text-[#555754] leading-relaxed">
                    <p className="font-semibold text-[#111111]">{stage.paragraphs[0]}</p>
                    {stage.paragraphs.slice(1).map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="relative px-3 sm:px-4 pt-8 sm:pt-12 pb-3 sm:pb-2 flex flex-col md:flex-row md:items-end justify-between gap-6 text-[#111111]">
            <div>
              <p className="text-2xl sm:text-3xl lg:text-[2.6rem] font-extrabold tracking-[-0.035em] leading-[1.08] max-w-3xl">
                {ourStory.tagline}
              </p>
              <p className="text-sm font-medium text-[#111111]/70 mt-3">{ourStory.taglineSubtext}</p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-[#111111] text-white text-sm font-bold hover:bg-black/80 transition-colors shrink-0"
            >
              See All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. What we do                                                       */
/* ------------------------------------------------------------------ */

// Each block of the detail panel rises in a little after the one above it.
const swapIn = (step) => ({ className: "about-swap", style: { animationDelay: `${step * 60}ms` } });

// `compact` drops the icon + title header: in the mobile accordion the row above already shows them.
function PillarDetail({ pillar, compact = false }) {
  const Icon = PILLAR_ICONS[pillar.number] || Code2;
  const head = swapIn(0);
  const title = swapIn(1);
  const desc = swapIn(compact ? 0 : 2);
  const list = swapIn(compact ? 1 : 3);
  const closing = swapIn(compact ? 3 : 5);
  const cta = swapIn(compact ? 4 : 6);
  return (
    <div className="space-y-5">
      {!compact && (
        <div className={`flex items-center gap-3 ${head.className}`} style={head.style}>
          <span className="w-12 h-12 rounded-2xl bg-[#8FE63B] text-[#111111] flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </span>
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#111111]/45">
            Capability {pillar.number} / 08
          </span>
        </div>
      )}
      {!compact && (
        <h3 className={`text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] ${title.className}`} style={title.style}>
          {pillar.title}
        </h3>
      )}
      <p className={`text-sm sm:text-[15px] text-[#555754] leading-relaxed ${desc.className}`} style={desc.style}>
        {pillar.description}
      </p>

      <div>
        <p
          className={`text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#111111]/45 mb-3 ${list.className}`}
          style={list.style}
        >
          {pillar.listTitle}
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {pillar.items.map((item, i) => (
            <li
              key={item}
              className="about-swap flex items-start gap-2.5 rounded-xl bg-[#F4F4F0] px-3.5 py-2.5 text-[13px] font-semibold text-[#111111]"
              style={{ animationDelay: `${(compact ? 120 : 220) + i * 40}ms` }}
            >
              <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#20A85A]" strokeWidth={3} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {pillar.closing && (
        <p
          className={`text-sm font-semibold text-[#111111] border-l-2 border-[#8FE63B] pl-4 ${closing.className}`}
          style={closing.style}
        >
          {pillar.closing}
        </p>
      )}

      <div className={cta.className} style={cta.style}>
        <Link
          href={pillar.slug ? `/services/${pillar.slug}` : "/contact"}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#111111] hover:bg-[#8FE63B] text-white hover:text-[#111111] text-sm font-bold transition-colors"
        >
          {pillar.slug ? `Explore ${pillar.title}` : `Discuss ${pillar.title}`}
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

// Animates its height to match its content, so the panel grows/shrinks smoothly
// when a service with more or fewer items is picked.
function SmoothHeight({ children }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const observer = new ResizeObserver(() => {
      outer.style.height = `${inner.offsetHeight}px`;
    });
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={outerRef} className="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]">
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

// One row of the services index. `variant="on"` is the white-on-black look used
// inside the sliding highlight; "off" is the normal row.
function PillarRow({ pillar, variant }) {
  const Icon = PILLAR_ICONS[pillar.number] || Code2;
  const on = variant === "on";
  return (
    <>
      <span className={`text-[11px] font-mono font-bold w-6 ${on ? "text-[#8FE63B]" : "text-[#111111]/40"}`}>
        {pillar.number}
      </span>
      <span
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
          on ? "bg-[#8FE63B] text-[#111111]" : "bg-[#F4F4F0] text-[#111111] group-hover:bg-white"
        }`}
      >
        <Icon className="w-4 h-4" />
      </span>
      <span className="flex-1 text-[15px] font-bold tracking-tight">{pillar.title}</span>
    </>
  );
}

function WhatWeDo() {
  // null = all collapsed on mobile; the desktop panel then shows the first one.
  const [activeNo, setActiveNo] = useState("01");
  const active = whatWeDo.pillars.find((p) => p.number === activeNo) || whatWeDo.pillars[0];
  const listRef = useRef(null);
  const overlayRef = useRef(null);
  const overlayReady = useRef(false);

  // Desktop: a black copy of the list, styled as "active", is clipped to the
  // active row. Moving the clip slides the highlight, and any row it passes
  // over is shown white-on-black instead of disappearing.
  useLayoutEffect(() => {
    const list = listRef.current;
    const overlay = overlayRef.current;
    if (!list || !overlay) return;
    const place = () => {
      const btn = list.querySelector(`[data-pillar="${active.number}"]`);
      if (!btn) return;
      const top = btn.offsetTop;
      const bottom = list.offsetHeight - top - btn.offsetHeight;
      overlay.style.clipPath = `inset(${top}px 0px ${bottom}px 0px)`;
    };
    if (!overlayReady.current) {
      overlay.style.transition = "none";
      place();
      requestAnimationFrame(() => {
        overlay.style.transition = "";
        overlayReady.current = true;
      });
    } else {
      place();
    }
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active.number]);

  return (
    <section className="py-16 sm:py-24 bg-white border-y border-black/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
        <SectionHead eyebrow={whatWeDo.eyebrow} title={whatWeDo.headline} intro={whatWeDo.introParagraphs} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Index list (accordion on mobile) */}
          <Reveal className="lg:col-span-5 rounded-[24px] border border-black/10 overflow-hidden bg-white">
            <div ref={listRef} className="relative divide-y divide-black/10">
              {whatWeDo.pillars.map((pillar) => {
                const isActive = activeNo === pillar.number;
                return (
                  <div key={pillar.number}>
                    <button
                      type="button"
                      data-pillar={pillar.number}
                      aria-expanded={isActive}
                      onClick={() => {
                        // Tapping the open row again collapses it, but only in the mobile accordion.
                        const isMobile = window.matchMedia("(max-width: 1023px)").matches;
                        setActiveNo((cur) => (cur === pillar.number && isMobile ? null : pillar.number));
                      }}
                      className={`group w-full flex items-center gap-4 px-4 sm:px-5 py-4 text-left transition-colors duration-300 cursor-pointer text-[#111111] hover:bg-[#F4F4F0] ${
                        isActive ? "max-lg:bg-[#111111] max-lg:text-white max-lg:hover:bg-[#111111]" : ""
                      }`}
                    >
                      {/* Mobile shows the active look directly; desktop uses the sliding overlay */}
                      <span className={`contents ${isActive ? "max-lg:hidden" : ""}`}>
                        <PillarRow pillar={pillar} variant="off" />
                      </span>
                      {isActive && (
                        <span className="contents lg:hidden">
                          <PillarRow pillar={pillar} variant="on" />
                        </span>
                      )}
                      <Plus
                        className={`w-4 h-4 shrink-0 transition-transform duration-300 lg:hidden ${isActive ? "rotate-45" : ""}`}
                      />
                    </button>
                    {/* Mobile / tablet: details open right under the row */}
                    {isActive && (
                      <div className="lg:hidden px-4 sm:px-6 py-6 bg-white">
                        <PillarDetail pillar={pillar} compact />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Desktop sliding highlight (see the layout effect above) */}
              <div
                ref={overlayRef}
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 bg-[#111111] text-white divide-y divide-white/10 pointer-events-none transition-[clip-path] duration-500 ease-[cubic-bezier(0.65,0,0.25,1)]"
              >
                {whatWeDo.pillars.map((pillar) => (
                  <div key={pillar.number} className="flex items-center gap-4 px-4 sm:px-5 py-4">
                    <PillarRow pillar={pillar} variant="on" />
                    <ArrowRight className="w-4 h-4 shrink-0 text-[#8FE63B]" />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Desktop: details panel; content re-animates and the height eases on each change */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
            <div className="rounded-[28px] bg-white border border-black/10 shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
              <SmoothHeight>
                <div className="p-8 xl:p-10">
                  <PillarDetail key={active.number} pillar={active} />
                </div>
              </SmoothHeight>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Mission & vision                                                 */
/* ------------------------------------------------------------------ */

function MissionVision() {
  const blocks = [missionAndVision.mission, missionAndVision.vision];
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-[28px] sm:rounded-[40px] bg-[#073B3C] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal
              key={b.eyebrow}
              delay={i * 140}
              className={`relative p-6 sm:p-12 lg:p-14 space-y-5 ${
                i === 1 ? "bg-[#052B2C] border-t lg:border-t-0 lg:border-l border-white/10" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <Eyebrow dark>{b.eyebrow}</Eyebrow>
                <span className="text-5xl sm:text-6xl font-extrabold text-white/[0.06] leading-none select-none">
                  0{i + 1}
                </span>
              </div>
              <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold tracking-[-0.035em] leading-[1.06]">
                {b.headline}
              </h2>
              <div className="space-y-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                <p className="text-white/95 font-medium">{b.paragraphs[0]}</p>
                {b.paragraphs.slice(1).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Core values                                                      */
/* ------------------------------------------------------------------ */

function CoreValues() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
        <SectionHead eyebrow={coreValues.eyebrow} title={coreValues.headline} intro={coreValues.intro} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {coreValues.values.map((v, i) => {
            const Icon = VALUE_ICONS[v.number] || Sparkles;
            return (
              <Reveal key={v.number} delay={(i % 3) * 100}>
                <div className="group h-full rounded-[24px] bg-white border border-black/8 p-6 sm:p-7 transition-all duration-500 hover:bg-[#111111] hover:text-white hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(0,0,0,0.15)]">
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-2xl bg-[#8FE63B] text-[#111111] flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-mono font-bold text-[#111111]/35 group-hover:text-[#8FE63B] transition-colors">
                      {v.number}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl sm:text-2xl font-extrabold tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-sm text-[#555754] group-hover:text-white/70 leading-relaxed transition-colors">
                    {v.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Approach                                                         */
/* ------------------------------------------------------------------ */

function Approach() {
  return (
    <section className="py-16 sm:py-24 bg-[#121313] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
        <SectionHead dark eyebrow={aboutApproach.eyebrow} title={aboutApproach.headline} intro={aboutApproach.intro} />

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px rounded-[24px] overflow-hidden bg-white/10 border border-white/10">
          {aboutApproach.steps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={(i % 3) * 100} className="group bg-[#121313] p-6 sm:p-8 transition-colors duration-500 hover:bg-[#181a1a]">
              <div className="flex items-baseline justify-between">
                <span className="text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(143,230,59,0.6)] group-hover:text-[#8FE63B] transition-colors duration-500">
                  {step.number}
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-white/35">
                  Phase {i + 1} / 6
                </span>
              </div>
              <h3 className="mt-6 text-lg sm:text-xl font-extrabold tracking-tight">{step.title}</h3>
              <div className="mt-3 space-y-2 text-sm text-white/60 leading-relaxed">
                <p className="text-white/90 font-medium">{step.paragraphs[0]}</p>
                {step.paragraphs.slice(1).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Industries                                                       */
/* ------------------------------------------------------------------ */

function Industries() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
        <SectionHead
          eyebrow={industriesWeServe.eyebrow}
          title={industriesWeServe.headline}
          intro={industriesWeServe.introParagraphs}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
          {industriesWeServe.industries.map((ind, i) => {
            const Icon = INDUSTRY_ICONS[ind.name] || Globe;
            return (
              <Reveal key={ind.name} delay={(i % 5) * 70}>
                <div className="group h-full rounded-2xl bg-white border border-black/8 p-5 transition-all duration-500 hover:bg-[#111111] hover:text-white hover:-translate-y-1">
                  <span className="w-10 h-10 rounded-xl bg-[#F4F4F0] text-[#111111] flex items-center justify-center transition-colors duration-500 group-hover:bg-[#8FE63B]">
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <h3 className="mt-5 text-[15px] font-extrabold tracking-tight">{ind.name}</h3>
                  <p className="mt-1.5 text-[13px] text-[#555754] group-hover:text-white/65 leading-relaxed transition-colors">
                    {ind.solutions}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Why choose + CTA                                                 */
/* ------------------------------------------------------------------ */

function WhyChoose() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-black/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
        <SectionHead eyebrow={whyChooseAbout.eyebrow} title={whyChooseAbout.headline} intro={whyChooseAbout.intro} />

        <div>
          <Reveal>
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#111111]/45 mb-4">
              Here is what we aim to bring to every project
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-black/10">
            {whyChooseAbout.items.map((item, i) => (
              <Reveal
                key={item.number}
                delay={(i % 3) * 100}
                className="group py-7 border-b border-black/10"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1 w-7 h-7 rounded-full bg-[#F4F4F0] text-[#111111] flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#8FE63B]">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-[#555754] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="relative rounded-[28px] sm:rounded-[40px] bg-[#121313] text-white p-6 sm:p-12 lg:p-16 border border-white/10 shadow-2xl overflow-hidden">
          <div className="pointer-events-none absolute -top-32 -right-32 w-[460px] h-[460px] rounded-full bg-[#8FE63B]/15 blur-[110px]" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-6">
              <Eyebrow dark>{aboutCta.eyebrow}</Eyebrow>
              <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold tracking-[-0.04em] leading-[1.02]">
                {aboutCta.headline}
              </h2>
              <div className="space-y-3 text-sm sm:text-[15px] text-white/65 leading-relaxed max-w-xl">
                {aboutCta.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="text-lg sm:text-xl font-bold text-[#8FE63B] tracking-tight">{aboutCta.tagline}</p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="text-xl sm:text-2xl font-extrabold tracking-tight mb-5">{aboutCta.subCta}</p>
              <CtaPill href="/contact">Get in Touch</CtaPill>
              <div className="pt-4 grid grid-cols-1 gap-2">
                <a
                  href={`mailto:${growooraContact.email}`}
                  className="group flex items-center gap-3 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-3.5 hover:border-[#8FE63B]/60 transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-[#8FE63B] shrink-0" />
                  <span className="text-sm font-semibold truncate">{growooraContact.email}</span>
                  <ArrowUpRight className="w-4 h-4 ml-auto text-white/40 shrink-0 transition-transform group-hover:rotate-45" />
                </a>
                <a
                  href={growooraContact.phoneHref}
                  className="group flex items-center gap-3 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-3.5 hover:border-[#8FE63B]/60 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8FE63B] shrink-0" />
                  <span className="text-sm font-semibold font-mono">{growooraContact.phone}</span>
                  <ArrowUpRight className="w-4 h-4 ml-auto text-white/40 shrink-0 transition-transform group-hover:rotate-45" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function AboutPageClient() {
  return (
    // overflow-x-clip (not overflow-hidden) so the sticky panel in "What we do" works.
    <div className="bg-[#F4F4F0] text-[#111111] min-h-screen overflow-x-clip">
      <Hero />
      <IntroBand />
      <WhoWeAre />
      <OurStory />
      <WhatWeDo />
      <MissionVision />
      <CoreValues />
      <Approach />
      <Industries />
      <WhyChoose />
      <FinalCta />
    </div>
  );
}
