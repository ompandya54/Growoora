"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Code2,
  Lightbulb,
  Palette,
  Rocket,
  ShieldCheck,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const JOURNEY_NODES = [
  {
    id: "01",
    title: "Understand & Plan",
    desc: "We study your business, competitors and customers, then plan a roadmap with timelines, budget and KPIs.",
    icon: Lightbulb,
    posClass: "md:top-[8%] md:right-[10%]",
  },
  {
    id: "02",
    title: "UI/UX & Architecture",
    desc: "We design user flows, visual interfaces, and scalable software architecture before development.",
    icon: Palette,
    posClass: "md:top-[30%] md:left-[12%]",
  },
  {
    id: "03",
    title: "Build & Develop",
    desc: "Organized engineering across web, mobile, SaaS, AI integration, and cloud infrastructure.",
    icon: Code2,
    posClass: "md:top-[52%] md:right-[12%]",
  },
  {
    id: "04",
    title: "Test & Security",
    desc: "Rigorous functionality, usability, performance, and security validation before go-live.",
    icon: ShieldCheck,
    posClass: "md:top-[73%] md:right-[24%]",
  },
  {
    id: "05",
    title: "Launch & Improve",
    desc: "We launch, then test, improve and scale what works, with a simple monthly report on leads, sales and ROI.",
    icon: Rocket,
    posClass: "md:bottom-[6%] md:left-[14%]",
  },
];

export default function HomeProcessJourneySection() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const mobileLineRef = useRef(null);
  const mobileOrbRef = useRef(null);
  const [activeMobileStep, setActiveMobileStep] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (!pathRef.current) return;
      const path = pathRef.current;
      const length = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 0.8,
        },
      });
    });

    mm.add("(max-width: 767px)", () => {
      if (!mobileTrackRef.current) return;

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: mobileTrackRef.current,
              start: "top 68%",
              end: "bottom 62%",
              scrub: 0.5,
            },
          }
        );
      }

      if (mobileOrbRef.current) {
        gsap.fromTo(
          mobileOrbRef.current,
          { top: "0%" },
          {
            top: "calc(100% - 14px)",
            ease: "none",
            scrollTrigger: {
              trigger: mobileTrackRef.current,
              start: "top 68%",
              end: "bottom 62%",
              scrub: 0.5,
            },
          }
        );
      }

      const stepEls = gsap.utils.toArray(".mobile-process-step", mobileTrackRef.current);
      stepEls.forEach((stepEl, idx) => {
        gsap.fromTo(
          stepEl,
          { opacity: 0.35, y: 26, x: 10, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stepEl,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );

        ScrollTrigger.create({
          trigger: stepEl,
          start: "top 60%",
          end: "bottom 42%",
          onEnter: () => setActiveMobileStep(idx),
          onEnterBack: () => setActiveMobileStep(idx),
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#073B3C] text-white py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top-Left Editorial Header (Matching Video 00:21 - 00:23) */}
        <div className="max-w-md space-y-4">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#8FE63B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" />
            <span>OUR PROCESS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.03]">
            From idea to launch, <br />
            step by step.
          </h2>

          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            From first call to real growth: we study your business, plan the
            roadmap and KPIs, build and launch with weekly updates, then report
            every month on leads, sales and ROI.
          </p>

          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-[#8FE63B] transition-colors pt-1"
          >
            <span>See how we work</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Desktop Winding Curved Yellow Path + Floating Nodes (00:22 - 00:28) */}
        <div className="hidden md:block relative mt-8 h-[620px] xl:h-[740px] w-full">
          <svg
            viewBox="0 0 1000 760"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            {/* Subtle Guide Track */}
            <path
              d="M 850 60 C 660 60, 620 220, 320 240 C 160 250, 140 350, 290 360 C 440 370, 680 390, 820 440 C 900 470, 850 560, 700 580 C 520 605, 360 640, 210 710"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="4"
              strokeDasharray="8 10"
              strokeLinecap="round"
            />
            {/* Animated Drawing Yellow Path */}
            <path
              ref={pathRef}
              d="M 850 60 C 660 60, 620 220, 320 240 C 160 250, 140 350, 290 360 C 440 370, 680 390, 820 440 C 900 470, 850 560, 700 580 C 520 605, 360 640, 210 710"
              stroke="#8FE63B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>

          {/* Milestone Nodes Positioned Along the Curve */}
          {JOURNEY_NODES.map((node) => {
            const IconComp = node.icon;
            return (
              <div
                key={node.id}
                className={`absolute ${node.posClass} max-w-[260px] flex items-start gap-3.5 group`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#8FE63B] text-[#111111] flex items-center justify-center shrink-0 shadow-[0_12px_30px_rgba(143,230,59,0.35)] group-hover:scale-110 transition-transform">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="bg-[#052B2C]/90 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 shadow-xl">
                  <span className="text-[10px] font-mono font-bold text-[#8FE63B] block">
                    STEP {node.id}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-0.5">
                    {node.title}
                  </h3>
                  <p className="text-[11px] text-white/75 leading-relaxed mt-1">
                    {node.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Kinetic Scroll-Driven Timeline */}
        <div className="md:hidden mt-8">
          {/* Live Stage Progress Bar */}
          <div className="flex items-center justify-between gap-3 mb-5 px-3.5 py-2.5 rounded-2xl bg-[#052B2C]/90 border border-white/10">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/70">
              Stage{" "}
              <span className="text-[#8FE63B]">
                0{activeMobileStep + 1}
              </span>{" "}
              / 0{JOURNEY_NODES.length}
            </span>
            <div className="flex items-center gap-1.5 flex-1 max-w-[150px]">
              {JOURNEY_NODES.map((node, idx) => (
                <button
                  key={node.id}
                  type="button"
                  aria-label={`Jump to step ${node.id}`}
                  onClick={() => setActiveMobileStep(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeMobileStep
                      ? "flex-1 bg-[#8FE63B] shadow-[0_0_10px_rgba(143,230,59,0.7)]"
                      : idx < activeMobileStep
                      ? "w-4 bg-[#8FE63B]/60"
                      : "w-3 bg-white/15"
                  }`}
                />
              ))}
            </div>
          </div>

          <div ref={mobileTrackRef} className="relative pl-12 space-y-5">
            {/* Continuous Background Track */}
            <div className="pointer-events-none absolute left-[21px] top-6 bottom-6 w-[3px] rounded-full bg-white/12 overflow-hidden">
              {/* Scrubbed Glowing Progress Beam */}
              <div
                ref={mobileLineRef}
                className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#8FE63B] via-[#8FE63B] to-[#20A85A] shadow-[0_0_14px_rgba(143,230,59,0.75)]"
              />
            </div>

            {/* Traveling Glowing Orb */}
            <div
              ref={mobileOrbRef}
              className="pointer-events-none absolute left-[15.5px] top-0 w-3.5 h-3.5 rounded-full bg-[#8FE63B] shadow-[0_0_18px_rgba(143,230,59,0.95)] ring-4 ring-[#8FE63B]/25 z-20"
            />

            {JOURNEY_NODES.map((node, idx) => {
              const IconComp = node.icon;
              const isActive = idx === activeMobileStep;
              const isPassed = idx < activeMobileStep;

              return (
                <div
                  key={node.id}
                  onClick={() => setActiveMobileStep(idx)}
                  className="mobile-process-step relative cursor-pointer"
                >
                  {/* Node Icon Anchored on the Rail */}
                  <div
                    className={`absolute -left-12 top-3.5 w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-500 z-10 ${
                      isActive
                        ? "bg-[#8FE63B] text-[#111111] scale-110 shadow-[0_0_24px_rgba(143,230,59,0.55)] ring-4 ring-[#8FE63B]/20"
                        : isPassed
                        ? "bg-[#8FE63B]/90 text-[#111111]"
                        : "bg-[#052B2C] text-[#8FE63B] border border-white/20"
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>

                  {/* Card Content */}
                  <div
                    className={`rounded-2xl p-4 border transition-all duration-500 ${
                      isActive
                        ? "bg-[#0A4A4B] border-[#8FE63B]/65 shadow-[0_14px_34px_rgba(143,230,59,0.16)] -translate-y-0.5"
                        : "bg-[#052B2C]/90 border-white/12"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[10px] font-mono font-bold tracking-widest ${
                          isActive ? "text-[#8FE63B]" : "text-[#8FE63B]/80"
                        }`}
                      >
                        STEP {node.id}
                      </span>
                      <span
                        className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border transition-colors ${
                          isActive
                            ? "bg-[#8FE63B] text-[#111111] border-[#8FE63B] font-bold"
                            : isPassed
                            ? "bg-[#8FE63B]/15 text-[#8FE63B] border-[#8FE63B]/30"
                            : "bg-white/5 text-white/45 border-white/10"
                        }`}
                      >
                        {isActive ? "In Focus" : isPassed ? "Done" : "Next"}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white leading-snug">
                      {node.title}
                    </h3>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed transition-colors duration-300 ${
                        isActive ? "text-white/90" : "text-white/65"
                      }`}
                    >
                      {node.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
