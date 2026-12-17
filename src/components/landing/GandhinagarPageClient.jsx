"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, CodeXml, Globe, MapPin, Megaphone, PenTool, Search, Smartphone, Users } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { Breadcrumbs, CardGrid, CtaBand, CtaPill, Faq, GhostLink, SectionHead } from "./LandingKit";
import { GANDHINAGAR_CRUMBS, gandhinagarAreas, gandhinagarFaq, gandhinagarReasons, gandhinagarServices } from "@/data/gandhinagar";
import { workCases } from "@/data/work";

const SERVICE_ICONS = [Globe, Smartphone, CodeXml, Search, Megaphone, Users, PenTool, Bot];

function Hero() {
  return (
    <section className="pt-28 sm:pt-36 pb-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <div className="lg:col-span-8">
          <Breadcrumbs items={GANDHINAGAR_CRUMBS} />
          <span className="contact-rise mt-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#111111]/70">
            <MapPin className="w-3.5 h-3.5 text-[#20A85A]" />
            Gandhinagar, Gujarat, India
          </span>
          <h1 className="contact-rise mt-5 text-[clamp(2rem,4.8vw,3.8rem)] font-extrabold tracking-[-0.045em] leading-[1.04]" style={{ animationDelay: "0.1s" }}>
            Web Development, App Development &amp; Digital Marketing Company in{" "}
            <span className="relative isolate inline-block px-1.5">
              <span className="about-highlight absolute inset-x-0 top-[0.14em] bottom-[0.06em] -z-10 rounded-lg bg-[#8FE63B]" />
              Gandhinagar
            </span>
          </h1>
          <p className="contact-rise mt-6 max-w-2xl text-[15px] sm:text-base text-[#555754] leading-relaxed" style={{ animationDelay: "0.3s" }}>
            Growoora is an IT and digital marketing company in Gandhinagar, Gujarat. We build websites, e-commerce
            stores, Android and iOS apps, custom software and AI tools, and we market them with SEO, Google Ads, Meta Ads
            and Instagram marketing, all from one local team.
          </p>
          <div className="contact-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.45s" }}>
            <CtaPill href="/contact">Get a free growth plan</CtaPill>
            <GhostLink href="tel:+917016653952">Call +91 7016653952</GhostLink>
          </div>
        </div>
        <Reveal className="lg:col-span-4">
          <div className="rounded-[24px] bg-[#111111] text-white p-6">
            <div className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#8FE63B]">Areas we serve</div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {gandhinagarAreas.map((a) => (
                <li key={a} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/85">
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-white/10 space-y-1.5 text-sm">
              <a href="tel:+917016653952" className="block font-bold hover:text-[#8FE63B]">+91 7016653952</a>
              <a href="mailto:growoora.info@gmail.com" className="block text-white/70 hover:text-[#8FE63B]">growoora.info@gmail.com</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LocalWork() {
  const cases = workCases.filter((c) => c.id !== "ai-marketing");
  return (
    <section className="py-16 sm:py-24 bg-[#111111] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#8FE63B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" /> Work from Gandhinagar
            </span>
            <h2 className="text-[clamp(1.8rem,4.2vw,3rem)] font-extrabold tracking-[-0.035em] leading-[1.05]">
              Live projects, not mockups.
            </h2>
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-bold text-white/80 hover:text-[#8FE63B]">
            See all our work <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cases.map((c, i) => (
            <Reveal key={c.id} delay={i * 80}>
              <Link
                href={`/work#case-${c.id}`}
                className="group block h-full rounded-[22px] border border-white/10 bg-white/[0.04] p-6 hover:bg-white/[0.08] transition-colors"
              >
                <div className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#8FE63B]">{c.brand}</div>
                <h3 className="mt-3 text-lg font-extrabold leading-snug">{c.title}</h3>
                <p className="mt-2 text-xs text-white/55">{c.kind}</p>
                <ArrowUpRight className="mt-5 w-5 h-5 text-white/40 group-hover:text-[#8FE63B] transition-colors" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function GandhinagarPageClient() {
  return (
    <div className="bg-[#F4F4F0] text-[#111111] overflow-x-clip">
      <Hero />

      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
          <SectionHead
            eyebrow="Services in Gandhinagar"
            title="Everything to build, launch and grow online."
            intro="Pick one service or combine them into a full growth plan. Every service is handled by the same Growoora team."
          />
          <CardGrid items={gandhinagarServices} icons={SERVICE_ICONS} />
        </div>
      </section>

      <LocalWork />

      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
          <SectionHead
            eyebrow="Why Growoora"
            title="Why Gandhinagar businesses choose Growoora."
          />
          <CardGrid items={gandhinagarReasons} columns="lg:grid-cols-4" numbered={false} />
          <Reveal className="text-sm text-[#555754]">
            Curious how a project runs from first call to launch?{" "}
            <Link href="/process" className="font-bold text-[#111111] underline underline-offset-4 hover:text-[#20A85A]">
              See our six-step process
            </Link>
            .
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHead eyebrow="FAQ" title="Questions from Gandhinagar businesses." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={gandhinagarFaq} />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Gandhinagar · Gujarat · India"
        title="Let's build something that grows."
        text="Tell us about your business. We'll reply within 24 hours with ideas you can use, whether or not you hire us."
        primary={{ href: "/contact", label: "Get your free growth plan" }}
        secondary={{ href: "/work", label: "See our work" }}
      />
    </div>
  );
}
