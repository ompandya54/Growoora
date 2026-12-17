"use client";

import React from "react";
import {
  ArrowRight,
  Bluetooth,
  BookOpen,
  Cake,
  ChartColumn,
  Check,
  CloudUpload,
  Coffee,
  Package,
  Receipt,
  Send,
  ShoppingBasket,
  Store,
  Truck,
  UtensilsCrossed,
  WifiOff,
} from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { PrintigoVisual, TiltStage } from "@/components/work/WorkPageClient";
import { Breadcrumbs, CardGrid, CtaBand, CtaPill, Faq, GhostLink, SectionHead } from "./LandingKit";
import {
  PRINTIGO_CRUMBS,
  PRINTIGO_PLAY_URL,
  printigoAudiences,
  printigoFacts,
  printigoFaq,
  printigoFeatures,
  printigoSteps,
} from "@/data/printigo";

const FEATURE_ICONS = [Bluetooth, WifiOff, Receipt, Send, BookOpen, ChartColumn, Package, CloudUpload];
const AUDIENCE_ICONS = [Coffee, UtensilsCrossed, ShoppingBasket, Cake, Store, Truck];

function Hero() {
  return (
    <section className="pt-28 sm:pt-36 pb-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <Breadcrumbs items={PRINTIGO_CRUMBS} />
          <span className="contact-rise mt-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#111111]/70">
            <span className="w-2 h-2 rounded-full bg-[#20A85A] animate-pulse" />
            Live on Google Play
          </span>
          <h1 className="mt-5 text-[clamp(2.1rem,5vw,3.9rem)] font-extrabold tracking-[-0.045em] leading-[1.03]">
            <span className="contact-rise block" style={{ animationDelay: "0.1s" }}>
              Printigo: Offline POS Billing App
            </span>
            <span className="contact-rise block text-[#111111]/40" style={{ animationDelay: "0.2s" }}>
              for Shops, Cafés &amp; Restaurants
            </span>
          </h1>
          <p className="contact-rise mt-6 max-w-xl text-[15px] sm:text-base text-[#555754] leading-relaxed" style={{ animationDelay: "0.35s" }}>
            Turn your Android phone into a point of sale. Print GST-ready bills on any 58 mm or 80 mm Bluetooth
            thermal printer, share PDF bills on WhatsApp, track udhar, and keep billing even when the internet is down.
          </p>
          <div className="contact-rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.5s" }}>
            <CtaPill href={PRINTIGO_PLAY_URL}>Download on Google Play</CtaPill>
            <GhostLink href="/contact">
              Need a custom POS? Talk to us <ArrowRight className="w-4 h-4" />
            </GhostLink>
          </div>
          <ul className="contact-rise mt-8 flex flex-wrap gap-2" style={{ animationDelay: "0.6s" }}>
            {printigoFacts.map((f) => (
              <li key={f} className="inline-flex items-center gap-1.5 rounded-full bg-[#E9E9E2] px-3 py-1.5 text-xs font-bold text-[#111]/80">
                <Check className="w-3.5 h-3.5 text-[#20A85A]" strokeWidth={3} /> {f}
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="lg:col-span-6">
          <TiltStage>
            <PrintigoVisual />
          </TiltStage>
        </Reveal>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="py-16 sm:py-24 bg-[#111111] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#8FE63B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" /> How it works
          </span>
          <h2 className="text-[clamp(1.8rem,4.2vw,3rem)] font-extrabold tracking-[-0.035em] leading-[1.05]">
            Billing in three steps.
          </h2>
          <p className="text-white/65 leading-relaxed">
            All you need is an Android phone and a Bluetooth thermal printer. No computer, no cash register, no
            installation visit.
          </p>
        </Reveal>
        <ol className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {printigoSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6 sm:p-7">
              <span className="text-5xl font-extrabold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_#8FE63B]">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-xl font-extrabold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm text-white/65 leading-relaxed">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function PrintigoPageClient() {
  return (
    <div className="bg-[#F4F4F0] text-[#111111] overflow-x-clip">
      <Hero />

      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
          <SectionHead
            eyebrow="Features"
            title="Everything a counter needs. Nothing it doesn't."
            intro="Printigo is built by Growoora in Gandhinagar for the way Indian shops actually bill: fast, on a phone, with GST and UPI on every receipt."
          />
          <CardGrid items={printigoFeatures} icons={FEATURE_ICONS} />
        </div>
      </section>

      <Steps />

      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
          <SectionHead
            eyebrow="Who it's for"
            title="Made for small businesses that bill all day."
            intro="From a tea stall to a busy café, Printigo keeps the queue moving."
          />
          <CardGrid items={printigoAudiences} icons={AUDIENCE_ICONS} columns="lg:grid-cols-3" numbered={false} />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHead eyebrow="FAQ" title="Printigo questions, answered." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={printigoFaq} />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Free 15-day trial"
        title="Start billing from your phone today."
        text="Download Printigo from Google Play, pair your Bluetooth printer and print your first GST bill in minutes."
        primary={{ href: PRINTIGO_PLAY_URL, label: "Get Printigo on Google Play" }}
        secondary={{ href: "/contact", label: "Need a custom POS? Talk to us" }}
      />
    </div>
  );
}
