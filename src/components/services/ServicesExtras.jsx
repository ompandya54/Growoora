"use client";

import React, { useState } from "react";
import {
  growooraContact,
  ourApproach,
  servicesFaq,
  whyChooseGrowoora,
} from "@/data/services";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  Globe,
  Mail,
  Map as MapIcon,
  Minus,
  Palette,
  Phone,
  Plus,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const approachMeta = {
  "01": { tag: "DISCOVERY", Icon: Compass },
  "02": { tag: "ROADMAP", Icon: MapIcon },
  "03": { tag: "ARCHITECTURE", Icon: Palette },
  "04": { tag: "ENGINEERING", Icon: Code2 },
  "05": { tag: "QUALITY & QA", Icon: ShieldCheck },
  "06": { tag: "DEPLOYMENT", Icon: Rocket },
  "07": { tag: "EVOLUTION", Icon: TrendingUp },
};

export function ApproachSectionBlock() {
  const [activeStep, setActiveStep] = useState("01");

  return (
    <section
      id="approach"
      className="scroll-mt-28 rounded-[28px] sm:rounded-[38px] md:rounded-[44px] bg-[#A282E8] text-white p-6 sm:p-10 lg:p-14 shadow-xl overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/25">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
              {ourApproach.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.03]">
              {ourApproach.headline}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-md">
            {ourApproach.intro}
          </p>
        </div>

        {/* Connected Pipeline Step Strip */}
        <div className="flex items-center gap-2 overflow-x-auto py-5 border-b border-white/20">
          {ourApproach.steps.map((step, idx) => {
            const isSelected = activeStep === step.number;
            return (
              <React.Fragment key={step.number}>
                <button
                  type="button"
                  onClick={() => setActiveStep(step.number)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-[#F4F3ED] text-[#0F1D07] shadow-md"
                      : "bg-white/15 hover:bg-white/25 text-white border border-white/20"
                  }`}
                >
                  <span className={isSelected ? "text-[#7B59CE]" : "text-white/80"}>
                    {step.number}
                  </span>
                  <span>{step.title}</span>
                </button>
                {idx < ourApproach.steps.length - 1 && (
                  <span className="text-white/50 text-xs font-mono shrink-0">→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* 7 Steps Architectural Grid + Evolution Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-8">
          {ourApproach.steps.map((step, idx) => {
            const isSelected = activeStep === step.number;
            const meta = approachMeta[step.number] || {
              tag: "PHASE",
              Icon: Sparkles,
            };
            const StepIcon = meta.Icon;
            const nextStep = ourApproach.steps[idx + 1];

            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveStep(step.number)}
                onClick={() => setActiveStep(step.number)}
                className={`rounded-[24px] p-6 transition-all duration-300 cursor-pointer border flex flex-col justify-between gap-5 ${
                  isSelected
                    ? "bg-[#F4F3ED] text-[#0F1D07] border-white shadow-[0_20px_45px_-12px_rgba(32,16,66,0.3)] -translate-y-1"
                    : "bg-white/16 hover:bg-white/24 text-white border-white/25 backdrop-blur-xs"
                }`}
              >
                <div className="space-y-4">
                  {/* Top Row: Number + Phase Badge + Icon */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xl font-mono font-extrabold ${
                          isSelected ? "text-[#7B59CE]" : "text-white"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                          isSelected
                            ? "bg-[#7B59CE]/12 text-[#7B59CE]"
                            : "bg-white/15 text-white/90"
                        }`}
                      >
                        {meta.tag}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isSelected
                          ? "bg-[#7B59CE] text-white"
                          : "bg-white/15 text-white"
                      }`}
                    >
                      <StepIcon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3
                      className={`text-xl font-bold tracking-tight mb-2 ${
                        isSelected ? "text-[#0F1D07]" : "text-white"
                      }`}
                    >
                      {step.number}. {step.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isSelected ? "text-[#52605D]" : "text-white/90"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Step Progression */}
                <div
                  className={`pt-3 border-t flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider ${
                    isSelected
                      ? "border-[#111817]/10 text-[#52605D]"
                      : "border-white/20 text-white/75"
                  }`}
                >
                  <span>STEP {step.number} / 07</span>
                  <span>
                    {nextStep ? `NEXT: ${nextStep.title}` : "ONGOING GROWTH"}
                  </span>
                </div>
              </div>
            );
          })}

          {/* 8th Grid Cell: Rich Editorial Summary Card */}
          <div className="rounded-[24px] p-6 bg-white text-[#0F1D07] border border-white shadow-xl flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#7B59CE] font-bold bg-[#7B59CE]/10 px-2.5 py-1 rounded-full">
                CONTINUOUS EVOLUTION
              </span>
              <p className="font-serif italic text-2xl text-[#0F1D07] leading-snug">
                Start. Develop. Evolve.
              </p>
              <ul className="space-y-1.5 pt-1">
                {[
                  "Clear scope & practical roadmap",
                  "Structured engineering & QA",
                  "Post-launch optimization",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs text-[#52605D] font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#20A85A] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className="w-full bg-[#111817] hover:bg-[#7B59CE] text-white font-bold text-xs px-4 py-3 rounded-full flex items-center justify-between transition-colors shadow-sm"
            >
              <span>Start Step 01</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyGrowooraBlock() {
  return (
    <section
      id="why-growoora"
      className="scroll-mt-36 rounded-[28px] sm:rounded-[38px] md:rounded-[44px] bg-[#162026] text-white p-6 sm:p-10 lg:p-16 shadow-2xl border border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-white/10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono font-bold uppercase tracking-widest text-[#D8F96E] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{whyChooseGrowoora.eyebrow}</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
              More Than a Service Provider.{" "}
              <span className="font-serif italic font-normal text-[#D8F96E]">
                A Partner in Your Digital Journey.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-2 text-sm sm:text-base text-white/75 leading-relaxed">
            {whyChooseGrowoora.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-10">
          {whyChooseGrowoora.pillars.map((item) => (
            <div
              key={item.number}
              className="rounded-[24px] bg-[#172227] hover:bg-[#0C2E35] border border-white/10 hover:border-[#D8F96E]/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono font-bold text-[#D8F96E] tracking-widest">
                  PILLAR {"//"} {item.number}
                </span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqBlock() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="scroll-mt-36 rounded-[28px] sm:rounded-[38px] md:rounded-[44px] bg-[#EBE9E1] p-6 sm:p-10 lg:p-16 border border-[#111817]/5"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#111817]/10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F1D07] text-[11px] font-mono font-bold uppercase tracking-widest mb-4 shadow-2xs">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0F1D07] leading-tight">
              Clarity before{" "}
              <span className="font-serif italic font-normal text-[#20A85A]">
                we build.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#52605D] max-w-sm">
            Answers to common questions about our software, web, mobile, UI/UX,
            AI, cloud, and digital marketing engagements.
          </p>
        </div>

        <div className="divide-y divide-[#111817]/10 pt-4">
          {servicesFaq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.number} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className={`w-full text-left rounded-[22px] p-5 sm:p-6 transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                    isOpen
                      ? "bg-[#162026] text-white shadow-lg"
                      : "bg-white/75 hover:bg-white text-[#0F1D07]"
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span
                      className={`text-sm font-mono font-bold shrink-0 ${
                        isOpen ? "text-[#D8F96E]" : "text-[#20A85A]"
                      }`}
                    >
                      {item.number}.
                    </span>
                    <span className="text-base sm:text-lg font-bold tracking-tight">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#D8F96E] text-[#111817]"
                        : "bg-[#F4F3ED] text-[#0F1D07]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 mt-3"
                      : "grid-rows-[0fr] opacity-0 overflow-hidden"
                  }`}
                >
                  <div className="overflow-hidden px-5 sm:px-6 pb-2">
                    <p className="text-sm sm:text-base text-[#52605D] leading-relaxed pl-8">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServicesContactBlock() {
  return (
    <section
      id="contact"
      className="scroll-mt-36 rounded-[28px] sm:rounded-[38px] md:rounded-[44px] bg-[#0C2E35] text-white p-6 sm:p-10 lg:p-16 shadow-2xl border border-white/15 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono font-bold uppercase tracking-widest text-[#D8F96E]">
            {growooraContact.eyebrow}
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.02]">
            {growooraContact.headline}
          </h2>

          <div className="space-y-3 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
            {growooraContact.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <p className="font-serif italic text-xl sm:text-2xl text-[#D8F96E] pt-2">
            {growooraContact.tagline}
          </p>
        </div>

        {/* Right Floating Direct Contact Card (Chaleit Style) */}
        <div className="lg:col-span-5">
          <div className="rounded-[26px] sm:rounded-[30px] bg-[#162026] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-sm font-bold tracking-tight text-white">
                {growooraContact.ctaIntro}
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8F96E] animate-pulse" />
            </div>

            <div className="space-y-3">
              <a
                href={growooraContact.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#172227] hover:bg-[#113B44] border border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#D8F96E]" />
                  <div>
                    <span className="text-[10px] font-mono uppercase text-white/50 block">
                      WEBSITE
                    </span>
                    <span className="text-sm font-bold text-white">
                      {growooraContact.website}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/60" />
              </a>

              <a
                href={`mailto:${growooraContact.email}`}
                className="flex items-center justify-between p-4 rounded-2xl bg-[#172227] hover:bg-[#113B44] border border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#D8F96E]" />
                  <div>
                    <span className="text-[10px] font-mono uppercase text-white/50 block">
                      EMAIL
                    </span>
                    <span className="text-sm font-bold text-white">
                      {growooraContact.email}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/60" />
              </a>

              <a
                href={growooraContact.phoneHref}
                className="flex items-center justify-between p-4 rounded-2xl bg-[#172227] hover:bg-[#113B44] border border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#D8F96E]" />
                  <div>
                    <span className="text-[10px] font-mono uppercase text-white/50 block">
                      PHONE
                    </span>
                    <span className="text-sm font-bold text-white">
                      {growooraContact.phone}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/60" />
              </a>
            </div>

            <a
              href={`mailto:${growooraContact.email}?subject=Project%20Enquiry%20-%20Growoora`}
              className="w-full bg-[#D8F96E] hover:bg-[#cbf056] text-[#111817] font-bold text-sm px-5 py-3.5 rounded-full flex items-center justify-between transition-all shadow-md active:scale-95"
            >
              <span>Start Your Project With Growoora</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
