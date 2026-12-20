"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Code2, Map, PenTool, RefreshCw, Rocket, Search } from "lucide-react";
import { aboutApproach } from "@/data/about";
import { growooraContact } from "@/data/services";
import Reveal from "@/components/common/Reveal";
import useMagnetic from "@/components/common/useMagnetic";

// three.js only runs in the browser.
const ProcessBallScene = dynamic(() => import("./ProcessBallScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="w-8 h-8 rounded-full border-2 border-[#FF4F9A] border-t-transparent animate-spin" />
    </div>
  ),
});

const STEP_ICONS = [Search, Map, PenTool, Code2, Rocket, RefreshCw];
const STEPS = aboutApproach.steps;
const KEYFRAMES = STEPS.length; // keyframe 0 = overview, 1-6 = the phases
// Scroll length of the pinned journey: one screen for the intro plus ~90% of a screen per phase.
const TRACK_VH = 100 + KEYFRAMES * 90;

/* ------------------------------------------------------------------ */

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
/* Pinned 3D journey                                                   */
/* ------------------------------------------------------------------ */

function Journey() {
  const trackRef = useRef(null);
  const barRef = useRef(null);
  // Shared with the 3D scene, which reads it every frame (no re-renders).
  const sceneState = useRef({ target: 0, s: 0, time: 0, reduced: false });
  const [step, setStep] = useState(0);

  useEffect(() => {
    sceneState.current.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const range = Math.max(rect.height - window.innerHeight, 1);
      const p = Math.min(Math.max(-rect.top / range, 0), 1);
      sceneState.current.target = p;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const next = Math.round(p * KEYFRAMES);
      setStep((cur) => (cur === next ? cur : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (k) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const range = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (k / KEYFRAMES) * range, behavior: "smooth" });
  };

  const current = step > 0 ? STEPS[step - 1] : null;
  const Icon = step > 0 ? STEP_ICONS[step - 1] : null;

  return (
    <section ref={trackRef} className="relative bg-[#FDE9F0] text-[#2B2530]" style={{ height: `${TRACK_VH}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <ProcessBallScene stateRef={sceneState} />

        {/* Soft vignettes so text stays readable over the 3D */}
        <div className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${step === 0 ? "max-lg:opacity-0" : ""} bg-[linear-gradient(90deg,rgba(253,233,240,0.92)_0%,rgba(253,233,240,0.55)_34%,transparent_56%)] max-lg:bg-[linear-gradient(0deg,rgba(253,233,240,0.95)_0%,rgba(253,233,240,0.6)_34%,transparent_58%)]`} />

        <div className="absolute inset-0 max-w-6xl mx-auto px-4 sm:px-6">
          {/* Intro (keyframe 0) */}
          <div
            className={`absolute left-4 right-4 sm:left-6 sm:right-6 top-28 sm:top-36 lg:top-1/2 lg:-translate-y-1/2 max-w-2xl transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
              step === 0 ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6 pointer-events-none lg:-translate-y-[60%]"
            }`}
          >
            <span className="contact-rise inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-[#FF4F9A]/25 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#E11D74] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#FF4F9A] animate-pulse" />
              {aboutApproach.eyebrow}
            </span>
            <h1 className="mt-6 text-[clamp(2.3rem,5.6vw,4.6rem)] font-extrabold tracking-[-0.045em] leading-[1.02]">
              <span className="block overflow-hidden pb-1">
                <span className="contact-word" style={{ animationDelay: "0.1s" }}>
                  A Clear Process
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="contact-word text-[#E11D74]" style={{ animationDelay: "0.22s" }}>
                  From Concept to Completion
                </span>
              </span>
            </h1>
            <div className="contact-rise mt-6 space-y-3 max-w-lg text-[15px] sm:text-base text-[#2B2530]/70 leading-relaxed" style={{ animationDelay: "0.45s" }}>
              {aboutApproach.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(1)}
              className="contact-rise mt-8 inline-flex items-center gap-3 text-left text-sm font-semibold text-[#2B2530]/80 hover:text-[#E11D74] transition-colors cursor-pointer"
              style={{ animationDelay: "0.65s" }}
            >
              <span className="w-10 h-10 rounded-full border border-[#2B2530]/20 bg-white/60 flex items-center justify-center">
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </span>
              Scroll and follow the ball through all six phases
            </button>
          </div>

          {/* Phase card (keyframes 1-6) */}
          {current && (
            <div
              key={step}
              className="absolute left-4 right-4 bottom-6 sm:left-6 sm:right-auto sm:bottom-10 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 sm:w-[min(440px,calc(100%-3rem))]"
            >
              <div className="rounded-[24px] bg-white/80 backdrop-blur-xl border border-[#2B2530]/8 p-5 sm:p-7 shadow-[0_30px_80px_rgba(225,29,116,0.14)]">
                <div className="about-swap flex items-center justify-between">
                  <span className="w-11 h-11 rounded-2xl bg-[#FF4F9A] text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#2B2530]/45">
                    Phase {current.number} / 0{STEPS.length}
                  </span>
                </div>
                <h2 className="about-swap mt-5 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.03em] leading-[1.08]" style={{ animationDelay: "60ms" }}>
                  {current.title}
                </h2>
                <p className="about-swap mt-3 text-[15px] font-semibold text-[#E11D74]" style={{ animationDelay: "120ms" }}>
                  {current.paragraphs[0]}
                </p>
                {current.paragraphs.slice(1).map((p) => (
                  <p key={p} className="about-swap mt-2 text-sm text-[#2B2530]/65 leading-relaxed" style={{ animationDelay: "180ms" }}>
                    {p}
                  </p>
                ))}
                <div className="about-swap mt-5 flex items-center gap-1.5" style={{ animationDelay: "240ms" }}>
                  {STEPS.map((s, i) => (
                    <span
                      key={s.number}
                      className={`h-1 rounded-full transition-all duration-500 ${
                        i + 1 === step ? "w-8 bg-[#FF4F9A]" : i + 1 < step ? "w-3 bg-[#FF4F9A]/45" : "w-3 bg-[#2B2530]/12"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Phase index (desktop) */}
          <nav
            aria-label="Process phases"
            className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-1"
          >
            {STEPS.map((s, i) => {
              const active = step === i + 1;
              return (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => goTo(i + 1)}
                  className={`group flex items-center justify-end gap-3 py-1.5 text-right cursor-pointer transition-colors ${
                    active ? "text-[#2B2530]" : "text-[#2B2530]/40 hover:text-[#2B2530]/80"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold transition-all duration-500 ${
                      active ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-mono font-bold border transition-all duration-500 ${
                      active
                        ? "bg-[#FF4F9A] border-[#FF4F9A] text-white scale-110"
                        : step > i + 1
                          ? "border-[#FF4F9A]/50 text-[#E11D74] bg-white/60"
                          : "border-[#2B2530]/20 bg-white/50"
                    }`}
                  >
                    {s.number}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Overall progress */}
        <div className="absolute left-0 right-0 bottom-0 h-1 bg-[#2B2530]/10">
          <div ref={barRef} className="h-full bg-[#FF4F9A] origin-left" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* After the journey                                                   */
/* ------------------------------------------------------------------ */

function AtAGlance() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
        <Reveal className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#111111]/55">
            <span className="w-1.5 h-1.5 rounded-full bg-[#20A85A]" />
            The process at a glance
          </span>
          <h2 className="text-[clamp(1.9rem,4.6vw,3.4rem)] font-extrabold tracking-[-0.035em] leading-[1.04]">
            Six phases. One clear path.
          </h2>
        </Reveal>

        <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {STEPS.map((s, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <Reveal as="li" key={s.number} delay={(i % 3) * 100}>
                <div className="group h-full rounded-[24px] bg-white border border-black/8 p-6 sm:p-7 transition-all duration-500 hover:bg-[#111111] hover:text-white hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(0,0,0,0.15)]">
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-2xl bg-[#8FE63B] text-[#111111] flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-3xl font-extrabold tracking-[-0.04em] text-[#111111]/10 group-hover:text-[#8FE63B] transition-colors duration-500">
                      {s.number}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-extrabold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm text-[#555754] group-hover:text-white/70 leading-relaxed transition-colors">
                    {s.paragraphs[s.paragraphs.length - 1]}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="relative rounded-[28px] sm:rounded-[40px] bg-[#121313] text-white p-6 sm:p-12 lg:p-16 border border-white/10 shadow-2xl overflow-hidden">
          <div className="pointer-events-none absolute -top-32 -right-32 w-[460px] h-[460px] rounded-full bg-[#8FE63B]/15 blur-[110px]" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#8FE63B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" />
                Phase 01 starts with a conversation
              </span>
              <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold tracking-[-0.04em] leading-[1.02]">
                Have an idea? Let&apos;s make it happen.
              </h2>
              <p className="text-sm sm:text-[15px] text-white/65 leading-relaxed max-w-xl">
                Tell us about your business and what you want to build. We&apos;ll start with Discover &amp; Understand
                and map the path from there.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <CtaPill href="/contact">Start your project</CtaPill>
              <a
                href={growooraContact.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-[#8FE63B] transition-colors"
              >
                or call {growooraContact.phone} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function ProcessPageClient() {
  return (
    <div className="bg-[#F4F4F0] text-[#111111]">
      <Journey />
      <AtAGlance />
      <FinalCta />
    </div>
  );
}
