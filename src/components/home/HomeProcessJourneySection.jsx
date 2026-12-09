"use client";

import React, { useEffect, useRef } from "react";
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
    desc: "We understand your business, goals, target audience, and build a practical execution roadmap.",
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
    desc: "Smooth production deployment followed by maintenance, updates, and compounding optimization.",
    icon: Rocket,
    posClass: "md:bottom-[6%] md:left-[14%]",
  },
];

export default function HomeProcessJourneySection() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !pathRef.current) return;

    const path = pathRef.current;
    const length = path.getTotalLength();

    const ctx = gsap.context(() => {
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
    }, sectionRef);

    return () => ctx.revert();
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
          <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#F5D029]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5D029]" />
            <span>OUR PROCESS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.03]">
            From idea to launch, <br />
            step by step.
          </h2>

          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            Our structured 7-stage approach keeps business requirements, design,
            and technical execution connected from day one.
          </p>

          <Link
            href="/services#approach"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-[#F5D029] transition-colors pt-1"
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
              stroke="#F5D029"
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
                <div className="w-12 h-12 rounded-2xl bg-[#F5D029] text-[#111111] flex items-center justify-center shrink-0 shadow-[0_12px_30px_rgba(245,208,41,0.35)] group-hover:scale-110 transition-transform">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="bg-[#052B2C]/90 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 shadow-xl">
                  <span className="text-[10px] font-mono font-bold text-[#F5D029] block">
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

        {/* Mobile Clean Vertical Journey List */}
        <div className="md:hidden mt-10 space-y-4">
          {JOURNEY_NODES.map((node) => {
            const IconComp = node.icon;
            return (
              <div
                key={node.id}
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#052B2C] border border-white/15"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F5D029] text-[#111111] flex items-center justify-center shrink-0">
                  <IconComp className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#F5D029]">
                    STEP {node.id}
                  </span>
                  <h3 className="text-base font-bold text-white">{node.title}</h3>
                  <p className="text-xs text-white/75 mt-1 leading-relaxed">
                    {node.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
