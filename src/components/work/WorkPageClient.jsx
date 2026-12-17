"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bluetooth,
  Bookmark,
  Check,
  Heart,
  Lock,
  MessageCircle,
  Play,
  Printer,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  User,
  WifiOff,
} from "lucide-react";
import { WORK_FILTERS, workCases, workProof } from "@/data/work";
import Reveal from "@/components/common/Reveal";
import useMagnetic from "@/components/common/useMagnetic";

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

// A simple t-shirt silhouette, used across the streetwear mock-ups.
function Tee({ fill = "#f4f4f0", print, className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M31 9 L42 4 Q50 11 58 4 L69 9 L89 23 L79 38 L70 32 L70 93 L30 93 L30 32 L21 38 L11 23 Z"
        fill={fill}
      />
      <path d="M42 4 Q50 11 58 4" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
      {print}
    </svg>
  );
}

function Phone({ children, screen = "bg-white", className = "" }) {
  return (
    <div
      className={`relative w-[190px] sm:w-[222px] aspect-[9/19] rounded-[34px] bg-[#0a0a0a] p-[6px] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.75),inset_0_0_0_1px_rgba(255,255,255,0.14)] ${className}`}
    >
      <div className={`relative h-full w-full rounded-[28px] overflow-hidden ${screen}`}>
        <div className="absolute top-[7px] left-1/2 -translate-x-1/2 w-[62px] h-[17px] rounded-full bg-black z-30" />
        {children}
      </div>
    </div>
  );
}

function Chip({ icon: Icon, children, className = "", delay = "0s" }) {
  return (
    <div
      className={`work-anim work-float absolute z-20 inline-flex items-center gap-1.5 rounded-full bg-white/95 text-[#111111] text-[10px] sm:text-[11px] font-bold pl-1.5 pr-3 py-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.35)] whitespace-nowrap ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="w-5 h-5 rounded-full bg-[#8FE63B] flex items-center justify-center">
        <Icon className="w-3 h-3" />
      </span>
      {children}
    </div>
  );
}

/**
 * Dark stage for each mock-up. On desktop it tilts toward the cursor with a
 * soft lime glare, which gives the flat mock-ups real depth.
 */
export function TiltStage({ children }) {
  const ref = useRef(null);
  const glare = useRef(null);
  const enabled = useRef(false);

  useEffect(() => {
    enabled.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const onMove = (e) => {
    if (!enabled.current || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1400px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
    glare.current.style.opacity = "1";
    glare.current.style.background = `radial-gradient(520px circle at ${((x + 0.5) * 100).toFixed(1)}% ${((y + 0.5) * 100).toFixed(1)}%, rgba(143,230,59,0.16), transparent 45%)`;
  };
  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(1400px) rotateX(0deg) rotateY(0deg)";
    glare.current.style.opacity = "0";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#111211] border border-white/5 min-h-[470px] sm:min-h-[580px] flex items-center justify-center p-4 sm:p-10 transition-transform duration-500 ease-out will-change-transform shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="pointer-events-none absolute -z-10 w-[420px] h-[420px] rounded-full bg-[#8FE63B]/15 blur-[100px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div ref={glare} className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300" />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 01 Printigo: phone POS + thermal printer                            */
/* ------------------------------------------------------------------ */

const BILL = [
  { name: "Masala Chai", qty: 2, amt: 40 },
  { name: "Veg Sandwich", qty: 1, amt: 80 },
  { name: "Cold Coffee", qty: 1, amt: 90 },
];

// A fixed QR-like pattern for the receipt (decorative only).
const QR = Array.from({ length: 81 }, (_, i) => {
  const x = i % 9;
  const y = Math.floor(i / 9);
  const finder = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
  return finder || ((x * 7 + y * 13 + x * y) % 3 === 0);
});

export function PrintigoVisual() {
  return (
    <div className="relative w-[292px] sm:w-[360px] h-[420px] sm:h-[490px]">
      <Phone className="absolute left-0 top-0" screen="bg-[#F6F7F4]">
        <div className="absolute inset-0 flex flex-col text-[#111111]">
          <div className="bg-[#111111] text-white pt-8 pb-3 px-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-extrabold tracking-tight">
                Printigo<span className="text-[#8FE63B]">.</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[8px] font-bold text-[#8FE63B]">
                <Bluetooth className="w-2.5 h-2.5" /> Connected
              </span>
            </div>
            <div className="mt-2 text-[9px] text-white/60 font-mono">BILL #1024 · TABLE 4</div>
          </div>
          <div className="flex-1 px-3.5 py-3 space-y-2">
            {BILL.map((b) => (
              <div key={b.name} className="flex items-center justify-between rounded-xl bg-white px-2.5 py-2 shadow-[0_1px_0_rgba(0,0,0,0.05)]">
                <div>
                  <div className="text-[10px] font-bold leading-tight">{b.name}</div>
                  <div className="text-[8px] text-[#555754]">Qty {b.qty}</div>
                </div>
                <div className="text-[10px] font-bold">₹{b.amt}</div>
              </div>
            ))}
            <div className="pt-1 space-y-1 text-[9px] text-[#555754]">
              <div className="flex justify-between"><span>Subtotal</span><span>₹210.00</span></div>
              <div className="flex justify-between"><span>GST 5%</span><span>₹10.50</span></div>
            </div>
          </div>
          <div className="px-3.5 pb-4">
            <div className="rounded-2xl bg-[#111111] text-white px-3 py-2.5 flex items-center justify-between">
              <span className="text-[9px] text-white/60">Total</span>
              <span className="text-[15px] font-extrabold">₹220.50</span>
            </div>
            <div className="mt-2 rounded-full bg-[#8FE63B] text-[#111111] text-[10px] font-extrabold py-2 flex items-center justify-center gap-1.5">
              <Printer className="w-3 h-3" /> Print &amp; Share
            </div>
          </div>
        </div>
      </Phone>

      {/* Thermal printer, receipt feeding out of the front slot */}
      <div className="absolute left-[150px] sm:left-[192px] top-[64px] w-[140px] sm:w-[164px]">
        <div className="relative z-10 h-[58px] rounded-[18px] bg-gradient-to-b from-[#2b2d2b] to-[#151615] shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)]">
          <span className="absolute left-3 top-3 w-1.5 h-1.5 rounded-full bg-[#8FE63B] shadow-[0_0_8px_#8FE63B]" />
          <span className="absolute right-3 top-2.5 text-[7px] font-mono text-white/40">ESC/POS · 58mm</span>
          <div className="absolute left-3 right-3 bottom-2 h-[5px] rounded-full bg-black" />
        </div>
        <div className="relative mx-auto w-[118px] sm:w-[138px] h-[300px] overflow-hidden -mt-1">
          <div className="work-anim work-print absolute inset-x-0 top-0 bg-white text-[#111111] font-mono px-2.5 pt-3 pb-4 shadow-[0_16px_30px_rgba(0,0,0,0.35)]">
            <div className="text-center text-[9px] font-bold">CHAI &amp; CO.</div>
            <div className="text-center text-[6.5px] text-black/50">GSTIN 24XXXXX0000X1Z5</div>
            <div className="my-1.5 border-t border-dashed border-black/30" />
            {BILL.map((b) => (
              <div key={b.name} className="flex justify-between text-[7px] leading-[1.6]">
                <span>{b.qty}× {b.name}</span>
                <span>{b.amt}.00</span>
              </div>
            ))}
            <div className="my-1.5 border-t border-dashed border-black/30" />
            <div className="flex justify-between text-[7px]"><span>GST 5%</span><span>10.50</span></div>
            <div className="flex justify-between text-[9px] font-bold mt-0.5"><span>TOTAL</span><span>₹220.50</span></div>
            <div className="mt-2 mx-auto w-[54px] grid grid-cols-9 gap-[1px]">
              {QR.map((on, i) => (
                <span key={i} className={`aspect-square ${on ? "bg-black" : "bg-transparent"}`} />
              ))}
            </div>
            <div className="mt-1 text-center text-[6.5px] text-black/60">Scan to pay via UPI</div>
            <div className="mt-1.5 text-center text-[7px]">Thank you, visit again!</div>
          </div>
        </div>
      </div>

      <Chip icon={Bluetooth} className="right-0 top-0" delay="0s">Printer connected</Chip>
      <Chip icon={WifiOff} className="left-0 sm:-left-10 top-[34%]" delay="-1.5s">Works offline</Chip>
      <Chip icon={Send} className="right-0 bottom-3" delay="-3s">PDF bill on WhatsApp</Chip>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 dailyiconic.com: browser mock of the store                       */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  { label: "Oversized Tees", fill: "#efefe9" },
  { label: "Graphic Tees", fill: "#8FE63B" },
  { label: "Essentials", fill: "#3b3d3b" },
  { label: "New Arrivals", fill: "#c9c6bd" },
];

function IconicWebVisual() {
  return (
    <div className="w-full max-w-[580px]">
      <div className="rounded-2xl overflow-hidden bg-[#1c1d1c] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-3 px-3.5 py-2.5 border-b border-white/5">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-black/40 py-1 text-[10px] sm:text-[11px] text-white/70 font-medium">
            <Lock className="w-2.5 h-2.5 text-[#8FE63B]" /> dailyiconic.com
          </div>
          <span className="w-10" />
        </div>

        <div className="relative h-[310px] sm:h-[380px] overflow-hidden bg-[#0b0b0b] text-white">
          <div className="work-anim work-scroll absolute inset-x-0 top-0">
            {/* Nav */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 text-[7px] sm:text-[9px] font-bold tracking-[0.18em]">
              <span className="text-[10px] sm:text-[12px] tracking-[0.12em] font-black">ICONIC CLOTHS</span>
              <span className="hidden sm:flex gap-4 text-white/60">
                <span className="text-white">HOME</span><span>SHOP</span><span>COLLECTIONS</span><span>CONTACT</span>
              </span>
              <span className="flex items-center gap-2 text-white/70">
                <User className="w-3 h-3" />
                <span className="relative">
                  <ShoppingBag className="w-3 h-3" />
                  <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-[#8FE63B] text-black text-[6px] flex items-center justify-center">0</span>
                </span>
              </span>
            </div>

            {/* Hero */}
            <div className="relative mx-3 sm:mx-5 rounded-xl overflow-hidden bg-[radial-gradient(circle_at_75%_45%,#2c3a26,#0f110f_60%)] h-[170px] sm:h-[210px] flex items-center">
              <div className="relative z-10 pl-4 sm:pl-7">
                <div className="text-[7px] sm:text-[8px] font-mono tracking-[0.2em] text-[#8FE63B]">MORE THAN JUST A T-SHIRT</div>
                <div className="mt-1.5 text-[24px] sm:text-[36px] font-black leading-[0.9] tracking-[-0.03em]">
                  STREETWEAR
                  <br />
                  REDEFINED
                </div>
                <div className="mt-3 inline-block bg-white text-black text-[7px] sm:text-[8px] font-black tracking-[0.18em] px-3 py-1.5 rounded-sm">
                  SHOP NOW
                </div>
              </div>
              <Tee
                fill="#e9e9e3"
                className="absolute right-2 sm:right-6 bottom-[-12px] w-[130px] sm:w-[180px] drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
                print={<text x="50" y="52" textAnchor="middle" fontSize="9" fontWeight="900" fill="#111">ICONIC</text>}
              />
            </div>

            {/* Categories */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 px-3 sm:px-5 mt-3 sm:mt-4">
              {CATEGORIES.map((c) => (
                <div key={c.label} className="rounded-lg bg-[#171817] p-1.5 sm:p-2">
                  <div className="aspect-square rounded-md bg-[#222422] flex items-center justify-center">
                    <Tee fill={c.fill} className="w-[70%]" />
                  </div>
                  <div className="mt-1.5 text-[6.5px] sm:text-[8px] font-bold tracking-wide">{c.label}</div>
                </div>
              ))}
            </div>

            {/* The Craft */}
            <div className="mx-3 sm:mx-5 mt-4 rounded-xl bg-[#151615] p-4 sm:p-5 grid grid-cols-2 gap-3 items-center">
              <div>
                <div className="text-[7px] sm:text-[8px] font-mono tracking-[0.2em] text-[#8FE63B]">THE CRAFT</div>
                <div className="mt-1 text-[13px] sm:text-[17px] font-black leading-tight">260 GSM heavyweight combed cotton</div>
                <div className="mt-2 text-[7px] sm:text-[8px] text-white/50">Ribbed cuffs · Built for the different</div>
              </div>
              <div className="aspect-[4/3] rounded-lg bg-[repeating-linear-gradient(45deg,#2a2c2a_0_2px,#1d1f1d_2px_5px)] relative">
                <span className="absolute left-3 top-3 text-[7px] font-bold bg-white text-black px-1.5 py-0.5 rounded-sm">260 GSM</span>
              </div>
            </div>

            {/* Trust strip */}
            <div className="mx-3 sm:mx-5 mt-3 mb-6 grid grid-cols-4 gap-2 text-center text-[6.5px] sm:text-[8px] font-bold text-white/60">
              {["Premium fabric", "Secure payments", "Easy returns", "Fast shipping across India"].map((t) => (
                <div key={t} className="rounded-md border border-white/10 py-2 px-1">{t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 Daily Iconic Instagram: profile grid                             */
/* ------------------------------------------------------------------ */

const FEED = [
  { bg: "#111111", tee: "#efefe9", label: "NEW DROP" },
  { bg: "#8FE63B", text: "SHADOWS", dark: true, heart: true },
  { bg: "linear-gradient(160deg,#2a2d2a,#0f100f)", reel: true, tee: "#8FE63B" },
  { bg: "#20A85A", tee: "#111111" },
  { bg: "#1a1b1a", text: "260\nGSM" },
  { bg: "#e9e7df", tee: "#111111" },
  { bg: "linear-gradient(160deg,#173f2a,#0d0e0e)", reel: true, tee: "#efefe9" },
  { bg: "#111111", text: "STREET\nWEAR" },
  { bg: "#c9c6bd", tee: "#2b2d2b" },
];

function IconicInstaVisual() {
  return (
    <div className="relative">
      <Phone screen="bg-[#0c0c0c]">
        <div className="absolute inset-0 pt-8 text-white">
          <div className="px-3 flex items-center justify-between">
            <span className="text-[12px] font-extrabold">dailyiconic</span>
            <span className="flex gap-2 text-white/80">
              <Heart className="w-3.5 h-3.5" />
              <Send className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="px-3 mt-3 flex items-center gap-3">
            <div className="w-[52px] h-[52px] rounded-full p-[2px] bg-gradient-to-tr from-[#20A85A] via-[#8FE63B] to-[#e8ffc9] shrink-0">
              <div className="w-full h-full rounded-full bg-[#111] border-2 border-[#0c0c0c] flex items-center justify-center text-[11px] font-black">IC</div>
            </div>
            <div className="flex-1 grid grid-cols-3 gap-1 text-center">
              {["Posts", "Followers", "Following"].map((l) => (
                <div key={l}>
                  <div className="mx-auto h-2.5 w-7 rounded bg-white/25" />
                  <div className="mt-1 text-[7px] text-white/60">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="px-3 mt-2.5">
            <div className="text-[9px] font-bold">ICONIC CLOTHS</div>
            <div className="text-[8px] text-white/60">Premium streetwear · Gandhinagar</div>
            <div className="text-[8px] text-[#8FE63B]">dailyiconic.com</div>
          </div>
          <div className="px-3 mt-2.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-md bg-white/10 text-[8px] font-bold text-center py-1.5">Following</div>
            <div className="rounded-md bg-white/10 text-[8px] font-bold text-center py-1.5">Message</div>
          </div>
          <div className="px-3 mt-3 flex gap-3">
            {["New", "Tees", "Craft", "Shop"].map((h) => (
              <div key={h} className="text-center">
                <div className="w-[34px] h-[34px] rounded-full border border-white/25 p-[2px]">
                  <div className="w-full h-full rounded-full bg-[#1c1d1c]" />
                </div>
                <div className="mt-0.5 text-[7px] text-white/70">{h}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-[2px]">
            {FEED.map((p, i) => (
              <div
                key={i}
                className="work-anim work-tile relative aspect-square overflow-hidden flex items-center justify-center"
                style={{ background: p.bg, animationDelay: `${0.2 + i * 0.09}s` }}
              >
                {p.tee && <Tee fill={p.tee} className="w-[62%]" />}
                {p.text && (
                  <span
                    className={`whitespace-pre text-center text-[9px] font-black leading-[0.95] tracking-tight ${p.dark ? "text-[#111]" : "text-white"}`}
                  >
                    {p.text}
                  </span>
                )}
                {p.label && (
                  <span className="absolute left-1 top-1 rounded-sm bg-[#8FE63B] text-[#111] text-[5.5px] font-black px-1 py-[1px]">{p.label}</span>
                )}
                {p.reel && <Play className="absolute right-1 top-1 w-2.5 h-2.5 text-white fill-white" />}
                {p.heart && (
                  <Heart className="work-anim work-heart absolute w-7 h-7 text-white fill-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </Phone>
      <Chip icon={Sparkles} className="-left-6 sm:-left-20 top-[22%]" delay="0s">New drop is live</Chip>
      <Chip icon={Play} className="-right-6 sm:-right-20 top-[58%]" delay="-2s">Reel scheduled</Chip>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 04 Aer Drone Films: aerial reel with drone HUD                      */
/* ------------------------------------------------------------------ */

function AerialLandscape() {
  return (
    <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      <rect width="300" height="600" fill="#3d5a2e" />
      {/* Patchwork fields */}
      <polygon points="0,0 120,0 100,150 0,170" fill="#4f6d34" />
      <polygon points="120,0 300,0 300,120 110,140" fill="#6b7a3a" />
      <polygon points="0,170 100,150 90,300 0,320" fill="#8a8146" />
      <polygon points="110,140 300,120 300,260 95,290" fill="#4a6a35" />
      <polygon points="0,320 90,300 80,460 0,480" fill="#5d7b3b" />
      <polygon points="95,290 300,260 300,420 85,455" fill="#7d8a49" />
      <polygon points="0,480 80,460 70,600 0,600" fill="#3f5e30" />
      <polygon points="85,455 300,420 300,600 70,600" fill="#56743a" />
      {/* Crop rows */}
      <g stroke="rgba(0,0,0,0.12)" strokeWidth="2">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={130 + i * 18} y1="150" x2={115 + i * 20} y2="280" />
        ))}
      </g>
      {/* River */}
      <path d="M-20,90 C80,140 60,260 150,300 S260,420 320,520" fill="none" stroke="#24606a" strokeWidth="26" />
      <path d="M-20,90 C80,140 60,260 150,300 S260,420 320,520" fill="none" stroke="#3d8c93" strokeWidth="12" opacity="0.8" />
      {/* Road */}
      <path d="M210,-10 L190,200 L230,380 L200,620" fill="none" stroke="#cfc8ad" strokeWidth="7" />
      <path d="M210,-10 L190,200 L230,380 L200,620" fill="none" stroke="#f4f4f0" strokeWidth="1" strokeDasharray="6 8" />
      {/* Houses & trees */}
      <g>
        {[
          [225, 210], [240, 228], [222, 240], [248, 250], [60, 400], [74, 412],
        ].map(([x, y], i) => (
          <g key={i}>
            <rect x={x} y={y} width="12" height="9" fill="#e6e0d0" />
            <rect x={x} y={y} width="12" height="4" fill="#9a4a35" />
          </g>
        ))}
        {[
          [30, 60], [44, 52], [38, 74], [160, 70], [172, 80], [150, 520], [164, 532], [262, 330], [276, 342], [40, 250],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" fill="#26411f" />
        ))}
      </g>
    </svg>
  );
}

function AerReelVisual() {
  return (
    <div className="relative">
      <Phone screen="bg-black">
        <div className="absolute inset-0">
          <div className="work-anim work-pan absolute inset-0">
            <AerialLandscape />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45),transparent_22%,transparent_60%,rgba(0,0,0,0.75))]" />

          {/* Drone HUD */}
          <div className="absolute inset-x-5 top-14 bottom-28 pointer-events-none">
            {[
              "left-0 top-0 border-l-2 border-t-2",
              "right-0 top-0 border-r-2 border-t-2",
              "left-0 bottom-0 border-l-2 border-b-2",
              "right-0 bottom-0 border-r-2 border-b-2",
            ].map((c) => (
              <span key={c} className={`absolute w-4 h-4 border-white/80 ${c}`} />
            ))}
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border border-white/70" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 w-[1px] h-3 -mt-5 bg-white/70" />
            <span className="absolute left-1/2 top-1/2 -translate-y-1/2 h-[1px] w-3 -ml-5 bg-white/70" />
          </div>
          <div className="absolute left-3 right-3 top-9 flex items-center justify-between font-mono text-[7.5px] text-white">
            <span className="flex items-center gap-1">
              <span className="work-anim work-blink w-1.5 h-1.5 rounded-full bg-[#ff3b30]" /> REC 4K
            </span>
            <span>ALT 120 m</span>
          </div>

          {/* Reel progress */}
          <div className="absolute left-3 right-3 top-[26px] h-[2px] rounded-full bg-white/25 overflow-hidden">
            <div className="work-anim work-progress h-full bg-white" />
          </div>

          {/* Reel actions */}
          <div className="absolute right-2.5 bottom-24 flex flex-col items-center gap-3.5 text-white">
            <Heart className="w-4 h-4" />
            <MessageCircle className="w-4 h-4" />
            <Send className="w-4 h-4" />
            <Bookmark className="w-4 h-4" />
          </div>
          <div className="absolute left-3 right-10 bottom-5 text-white">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#8FE63B] text-[#111] text-[8px] font-black flex items-center justify-center">AER</span>
              <span className="text-[10px] font-bold">aerdronefilms</span>
              <span className="text-[8px] font-bold border border-white/60 rounded-md px-1.5 py-[1px]">Follow</span>
            </div>
            <div className="mt-2 h-1.5 w-[85%] rounded bg-white/50" />
            <div className="mt-1 h-1.5 w-[55%] rounded bg-white/30" />
            <div className="mt-2 text-[7.5px] text-white/80">♪ Original audio</div>
          </div>
        </div>
      </Phone>
      <Chip icon={Play} className="-left-6 sm:-left-20 top-[30%]" delay="-1s">Vertical edit · 9:16</Chip>
      <Chip icon={Check} className="-right-4 sm:-right-16 top-[64%]" delay="-2.5s">Posted to Reels</Chip>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 05 AI marketing: brief -> generated campaign pieces                 */
/* ------------------------------------------------------------------ */

function AiStudioVisual() {
  return (
    <div className="relative w-full max-w-[520px]">
      <div className="rounded-[22px] bg-[#171817] border border-white/10 p-4 sm:p-6 text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold">
            <span className="w-7 h-7 rounded-lg bg-[#8FE63B] text-[#111] flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            Campaign workspace
          </span>
          <span className="text-[9px] font-mono text-white/40">AI + HUMAN</span>
        </div>

        <div className="mt-4 rounded-xl bg-black/40 border border-white/10 px-3 py-2.5">
          <div className="text-[8px] font-mono tracking-[0.18em] text-white/40">BRIEF</div>
          <div className="mt-1 flex items-center gap-1.5">
            <Search className="w-3 h-3 text-[#8FE63B] shrink-0" />
            <span className="work-anim work-type inline-block whitespace-nowrap font-mono text-[10px] sm:text-[12px] text-white/90">
              AI writing app launch: 3 reel hooks + ad copy
            </span>
          </div>
        </div>

        <div className="mt-3 relative h-1 rounded-full bg-white/10 overflow-hidden">
          <span className="work-anim work-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-[#8FE63B] to-transparent" />
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="work-anim work-result rounded-xl bg-white text-[#111] p-3" style={{ animationDelay: "0s" }}>
            <div className="text-[8px] font-mono font-bold tracking-[0.16em] text-[#20A85A]">REEL HOOK</div>
            <p className="mt-1.5 text-[11px] font-bold leading-snug">“Your first draft, done before your chai cools.”</p>
          </div>
          <div className="work-anim work-result rounded-xl bg-[#8FE63B] text-[#111] p-3" style={{ animationDelay: "0.35s" }}>
            <div className="text-[8px] font-mono font-bold tracking-[0.16em] text-[#111]/60">AD COPY</div>
            <p className="mt-1.5 text-[11px] font-bold leading-snug">Write faster. Still sound like you.</p>
          </div>
          <div className="work-anim work-result rounded-xl bg-[#232523] p-3" style={{ animationDelay: "0.7s" }}>
            <div className="text-[8px] font-mono font-bold tracking-[0.16em] text-white/50">CAROUSEL</div>
            <div className="mt-1.5 grid grid-cols-3 gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`aspect-[4/5] rounded ${i === 1 ? "bg-[#8FE63B]" : "bg-white/15"}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {["Strategy", "Copy", "Visuals", "Video", "A/B tests"].map((t) => (
            <span key={t} className="text-[9px] sm:text-[10px] font-bold rounded-full border border-white/15 px-2.5 py-1 text-white/70">
              {t}
            </span>
          ))}
        </div>
      </div>
      <Chip icon={Check} className="-right-2 sm:-right-6 -top-4" delay="-1s">Human-reviewed</Chip>
    </div>
  );
}

const VISUALS = {
  printigo: PrintigoVisual,
  iconicWeb: IconicWebVisual,
  iconicInsta: IconicInstaVisual,
  aerReel: AerReelVisual,
  aiStudio: AiStudioVisual,
};

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="pt-32 sm:pt-40 pb-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <div className="lg:col-span-7">
          <span className="contact-rise inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#111111]/70">
            <span className="w-2 h-2 rounded-full bg-[#20A85A] animate-pulse" />
            Our Work
          </span>
          <h1 className="mt-6 text-[clamp(2.4rem,6vw,4.9rem)] font-extrabold tracking-[-0.045em] leading-[1]">
            <span className="block overflow-hidden pb-1">
              <span className="contact-word" style={{ animationDelay: "0.1s" }}>
                Work that&apos;s{" "}
                <span className="relative isolate inline-block px-2">
                  <span className="about-highlight absolute inset-x-0 top-[0.14em] bottom-[0.06em] -z-10 rounded-lg bg-[#8FE63B]" />
                  live,
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="contact-word text-[#111111]/35" style={{ animationDelay: "0.22s" }}>
                not just on slides.
              </span>
            </span>
          </h1>
          <p className="contact-rise mt-6 max-w-xl text-[15px] sm:text-base text-[#555754] leading-relaxed" style={{ animationDelay: "0.4s" }}>
            Instagram brands we grow, a streetwear store we built, a billing app on Google Play, and AI products we
            take to market. Real projects, live right now.
          </p>
        </div>

        {/* Live status board: each row jumps to its case study */}
        <div className="lg:col-span-5 contact-rise" style={{ animationDelay: "0.55s" }}>
          <div className="rounded-[24px] bg-[#111111] text-white p-2 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between px-4 pt-3 pb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-white/50">Status board</span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#8FE63B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B] animate-pulse" /> ALL LIVE
              </span>
            </div>
            {workProof.map((p) => (
              <a
                key={p.id}
                href={`#case-${p.id}`}
                className="group flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 hover:bg-white/5 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-white/50">{p.label}</div>
                  <div className="text-[15px] sm:text-base font-bold truncate">{p.value}</div>
                </div>
                <span className="w-8 h-8 shrink-0 rounded-full border border-white/15 flex items-center justify-center transition-all duration-300 group-hover:bg-[#8FE63B] group-hover:border-[#8FE63B] group-hover:text-[#111]">
                  <ArrowRight className="w-3.5 h-3.5 rotate-90" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const SKILLS = [
  "Instagram Marketing",
  "Reels & Short-form Video",
  "E-commerce Website",
  "Android App",
  "Bluetooth Thermal Printing",
  "GST Billing",
  "UI / UX Design",
  "AI Campaigns",
];

function SkillsTicker() {
  const row = [...SKILLS, ...SKILLS];
  return (
    <div className="bg-[#111111] text-white py-4 sm:py-5 overflow-hidden" aria-hidden="true">
      <div className="work-marquee flex w-max gap-8 whitespace-nowrap">
        {row.map((s, i) => (
          <span key={i} className="inline-flex items-center gap-8 text-sm sm:text-base font-bold">
            {s}
            <span className="text-[#8FE63B]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function CaseStudy({ c, number, flip }) {
  const Visual = VISUALS[c.visual];
  const external = c.link.href.startsWith("http");
  const LinkTag = external ? "a" : Link;
  const linkProps = external ? { href: c.link.href, target: "_blank", rel: "noopener noreferrer" } : { href: c.link.href };

  return (
    <article id={`case-${c.id}`} className="scroll-mt-40 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-center">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <TiltStage>
          <Visual />
        </TiltStage>
      </Reveal>

      <Reveal delay={120} className="lg:col-span-5">
        <div className="flex items-center gap-3">
          <span className="text-[44px] sm:text-[56px] font-extrabold tracking-[-0.05em] leading-none text-transparent [-webkit-text-stroke:1.5px_#111111]">
            {number}
          </span>
          <span className="rounded-full bg-white border border-black/10 px-3 py-1 text-[10px] sm:text-[11px] font-bold text-[#111]/70">
            {c.kind}
          </span>
        </div>
        <div className="mt-5 text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#20A85A]">{c.brand}</div>
        <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.3rem)] font-extrabold tracking-[-0.035em] leading-[1.08]">{c.title}</h3>
        <p className="mt-4 text-[15px] text-[#555754] leading-relaxed">{c.summary}</p>

        <div className="mt-6 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#111]/45">What we did</div>
        <ul className="mt-3 space-y-2.5">
          {c.scope.map((s) => (
            <li key={s} className="flex items-start gap-2.5 text-sm text-[#111111]/85 leading-snug">
              <span className="mt-[1px] w-[18px] h-[18px] shrink-0 rounded-full bg-[#8FE63B] flex items-center justify-center">
                <Check className="w-3 h-3" strokeWidth={3} />
              </span>
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <span key={t} className="rounded-full bg-[#E9E9E2] px-3 py-1.5 text-[11px] font-bold text-[#111]/75">
              {t}
            </span>
          ))}
        </div>

        <LinkTag
          {...linkProps}
          className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#111111] text-white pl-5 pr-1.5 py-1.5 text-sm font-bold hover:bg-[#20A85A] transition-colors"
        >
          {c.link.label}
          <span className="w-8 h-8 rounded-full bg-[#8FE63B] text-[#111] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </LinkTag>
      </Reveal>
    </article>
  );
}

function Cases() {
  const [filter, setFilter] = useState("all");
  const sectionRef = useRef(null);
  const shown = filter === "all" ? workCases : workCases.filter((c) => c.filter === filter);

  const choose = (id) => {
    if (id === filter) return;
    setFilter(id);
    // If the bar is stuck while reading, bring the (shorter) list back into view.
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY - 90;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="mt-3 text-[clamp(1.9rem,4.4vw,3.2rem)] font-extrabold tracking-[-0.035em] leading-[1.04]">
              What we&apos;ve built and grown.
            </h2>
          </div>
          <p className="text-sm text-[#555754] max-w-xs">
            Hover a project to tilt it. Every link goes to the live page, store or app.
          </p>
        </div>

        <div className="sticky top-[76px] sm:top-[88px] z-30 mt-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="inline-flex max-w-full overflow-x-auto [scrollbar-width:none] gap-1 rounded-full bg-white/85 backdrop-blur-md border border-black/10 p-1 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.25)]">
            {WORK_FILTERS.map((f) => {
              const count = f.id === "all" ? workCases.length : workCases.filter((c) => c.filter === f.id).length;
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => choose(f.id)}
                  aria-pressed={active}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-bold transition-colors cursor-pointer ${
                    active ? "bg-[#111111] text-white" : "text-[#111]/65 hover:text-[#111] hover:bg-black/5"
                  }`}
                >
                  {f.label}
                  <span className={`text-[10px] font-mono ${active ? "text-[#8FE63B]" : "text-[#111]/35"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 sm:mt-16 space-y-20 sm:space-y-28">
          {shown.map((c, i) => (
            <CaseStudy
              key={`${filter}-${c.id}`}
              c={c}
              number={String(workCases.indexOf(c) + 1).padStart(2, "0")}
              flip={i % 2 === 1}
            />
          ))}
        </div>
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
              <Eyebrow dark>Next case study</Eyebrow>
              <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold tracking-[-0.04em] leading-[1.02]">
                Your brand could be the next one here.
              </h2>
              <p className="text-sm sm:text-[15px] text-white/65 leading-relaxed max-w-xl">
                Need a page that grows, a store that sells, an app that works, or a launch for your AI product? Tell us
                what you&apos;re building.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <CtaPill href="/contact">Start your project</CtaPill>
              <Link href="/process" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-[#8FE63B] transition-colors">
                See how we work <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function WorkPageClient() {
  return (
    <div className="bg-[#F4F4F0] text-[#111111] overflow-x-clip">
      <Hero />
      <SkillsTicker />
      <Cases />
      <FinalCta />
    </div>
  );
}
