"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const CYCLING_WORDS = ["Launch.", "Website.", "App.", "Software.", "Growth."];

const SHOWCASE_CARDS = [
  {
    id: "card-1",
    title: "Web Platform UI",
    bg: "bg-[#EAEAE4]",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-2",
    title: "Mobile App Suite",
    bg: "bg-[#1A1334]",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-3",
    title: "SaaS Analytics Dashboard",
    bg: "bg-[#121313]",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-4",
    title: "iOS & Android Experience",
    bg: "bg-[#F3ECE1]",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-5",
    title: "Custom Enterprise Software",
    bg: "bg-[#DDE5EA]",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-6",
    title: "AI Workflow Engine",
    bg: "bg-[#0D2729]",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-7",
    title: "E-Commerce Storefront",
    bg: "bg-[#E6E4DC]",
    image:
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-8",
    title: "Product Design System",
    bg: "bg-[#181B1A]",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-9",
    title: "Cloud Infrastructure UI",
    bg: "bg-[#121313]",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "card-10",
    title: "Mobile Commerce App",
    bg: "bg-[#EAEAE4]",
    image:
      "https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=900&auto=format&fit=crop",
  },
];

// Real brands we've worked with. Listed twice so the strip is long enough to loop.
const REAL_CLIENTS = [
  { name: "PRINTIGO", shape: "ring" },
  { name: "ICONIC CLOTHS", shape: "square" },
  { name: "DAILY ICONIC", shape: "diamond" },
  { name: "AER DRONE FILMS", shape: "triangle" },
];
const PARTNER_LOGOS = [...REAL_CLIENTS, ...REAL_CLIENTS];

function PartnerGlyph({ shape }) {
  switch (shape) {
    case "circle":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <circle cx="10" cy="10" r="8" />
        </svg>
      );
    case "diamond":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <path d="M10 1L19 10L10 19L1 10Z" />
        </svg>
      );
    case "square":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <rect x="2" y="2" width="7" height="7" rx="1.5" />
          <rect x="11" y="2" width="7" height="7" rx="1.5" />
          <rect x="2" y="11" width="7" height="7" rx="1.5" />
          <rect x="11" y="11" width="7" height="7" rx="1.5" opacity="0.45" />
        </svg>
      );
    case "triangle":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <path d="M10 2L18 17H2L10 2Z" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 stroke-current fill-none shrink-0" strokeWidth="2.8">
          <circle cx="10" cy="10" r="6.5" />
        </svg>
      );
    case "bars":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <rect x="2" y="10" width="3.5" height="8" rx="1" />
          <rect x="8.25" y="6" width="3.5" height="12" rx="1" />
          <rect x="14.5" y="2" width="3.5" height="16" rx="1" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <path d="M10 1L12.4 7.6L19 10L12.4 12.4L10 19L7.6 12.4L1 10L7.6 7.6Z" />
        </svg>
      );
    case "hex":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <path d="M10 1.5L17.5 5.8V14.2L10 18.5L2.5 14.2V5.8L10 1.5Z" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <path d="M17 3C9 3 4 8 4 16C12 16 17 11 17 3Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0">
          <path d="M2 4H10V16H2V4Z" />
          <path d="M12 4H18V16H12V4Z" opacity="0.45" />
        </svg>
      );
  }
}

export default function HomeHeroSection({ ready = true }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(CYCLING_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  const cardRefs = useRef([]);
  const offsetRef = useRef(0);
  const spreadRef = useRef(0);
  const readyRef = useRef(ready);
  const scrollBoostRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const pausedRef = useRef(false);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    readyRef.current = ready;
  }, [ready]);

  // Smooth typewriter cycling with zero vertical shift
  useEffect(() => {
    const currentWord = CYCLING_WORDS[wordIndex];
    let timeout;

    if (!isDeleting && charCount < currentWord.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 85);
    } else if (!isDeleting && charCount === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1400);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 45);
    } else if (isDeleting && charCount === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % CYCLING_WORDS.length);
      }, 150);
    }

    return () => clearTimeout(timeout);
  }, [wordIndex, charCount, isDeleting]);

  // 3D Depth Carousel:
  // Phase 1 (Intro): All cards start stacked behind the center card and fan out left & right
  // Phase 2 (Glide): Smooth continuous auto-slide + scroll velocity acceleration
  useEffect(() => {
    lastScrollYRef.current = window.scrollY || 0;

    const handleScroll = () => {
      const currentY = window.scrollY || 0;
      const delta = Math.abs(currentY - lastScrollYRef.current);
      lastScrollYRef.current = currentY;
      scrollBoostRef.current = Math.min(4.8, scrollBoostRef.current + delta * 0.018);
    };

    const handleWheel = (e) => {
      const delta = Math.abs(e.deltaY || 0);
      scrollBoostRef.current = Math.min(4.8, scrollBoostRef.current + delta * 0.01);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });

    let rafId;
    let lastTime = performance.now();
    const total = SHOWCASE_CARDS.length;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Advance intro fan-out once loader curtain completes
      if (readyRef.current && spreadRef.current < 1) {
        spreadRef.current = Math.min(1, spreadRef.current + dt / 0.95);
      }

      // EaseOutCubic for crisp organic spread from behind center card
      const s = spreadRef.current;
      const easedSpread = 1 - Math.pow(1 - s, 3);

      // Only start continuous sliding once the cards have fanned out from center
      if (s >= 1) {
        const baseSpeed = pausedRef.current ? 0 : 0.24;
        const speed = baseSpeed + scrollBoostRef.current;
        offsetRef.current = (offsetRef.current + speed * dt) % total;
      }

      scrollBoostRef.current *= 0.92;
      if (scrollBoostRef.current < 0.002) scrollBoostRef.current = 0;

      const cardW = cardRefs.current[0]?.offsetWidth || 240;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let rel = (((i - offsetRef.current) % total) + total) % total;
        if (rel > total / 2) rel -= total;

        const abs = Math.abs(rel);
        const sign = rel < 0 ? -1 : 1;

        const targetX = sign * cardW * (abs * 0.86 - 0.062 * abs * abs);
        const targetScale = Math.max(0.62, 1 - abs * 0.115);

        // Interpolate from stacked center (x=0, scale=0.88 behind center) to spread coverflow
        const x = targetX * easedSpread;
        const startScale = i === 0 ? 1 : 0.86;
        const scale = startScale + (targetScale - startScale) * easedSpread;
        const zIndex = Math.round(50 - abs * 10);
        const targetOpacity =
          abs > 3.8
            ? Math.max(0, 1 - (abs - 3.8) * 1.4)
            : Math.max(0.5, 1 - abs * 0.11);
        const opacity = i === 0 ? 1 : targetOpacity * Math.min(1, easedSpread * 1.25);

        el.style.transform = `translate3d(${x}px, 0, 0) scale(${scale})`;
        el.style.zIndex = `${zIndex}`;
        el.style.opacity = `${opacity}`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const typedWord = CYCLING_WORDS[wordIndex].slice(0, charCount);

  return (
    <section className="relative bg-[#F4F4F0] text-[#111111] overflow-hidden">
      {/* Above-the-fold Hero Stage */}
      <div className="min-h-[100svh] flex flex-col justify-between pt-[76px] sm:pt-[86px] lg:pt-[clamp(4.8rem,8.5vh,6.75rem)] pb-5 sm:pb-8">
        <div className="flex-1 flex flex-col items-center justify-center gap-5 sm:gap-6 lg:gap-[clamp(1rem,2.5vh,2.1rem)]">
          {/* 1. Responsive Editorial Headline */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-[clamp(2.15rem,min(7.5vw,7.5vh),5.6rem)] font-bold tracking-[-0.04em] leading-[0.98] text-[#111111]">
              <span className="block leading-[1.04]">From Idea</span>
              <span className="mt-1 sm:mt-1.5 flex items-center justify-center gap-2 sm:gap-3.5 h-[1.16em]">
                <span className="leading-none">to</span>
                <span className="inline-flex items-center h-[1.08em] px-2.5 sm:px-4 rounded-xl bg-[#8FE63B] text-[#111111] shadow-xs leading-none whitespace-nowrap">
                  <span>{typedWord}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block w-0 overflow-hidden select-none"
                  >
                    {"\u200B"}
                  </span>
                  <span className="inline-block w-[2.5px] sm:w-[3px] h-[0.76em] bg-[#111111] ml-0.5 animate-pulse shrink-0" />
                </span>
              </span>
            </h1>
          </div>

          {/* 2. 3D Depth Coverflow Showcase Carousel (Supports Touch Swipe on Mobile) */}
          <div
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
              pausedRef.current = true;
            }}
            onTouchMove={(e) => {
              if (touchStartXRef.current === null) return;
              const currentX = e.touches[0]?.clientX ?? touchStartXRef.current;
              const dx = touchStartXRef.current - currentX;
              touchStartXRef.current = currentX;
              const total = SHOWCASE_CARDS.length;
              offsetRef.current =
                (((offsetRef.current + dx * 0.0055) % total) + total) % total;
            }}
            onTouchEnd={() => {
              touchStartXRef.current = null;
              pausedRef.current = false;
            }}
            className="relative w-full h-[clamp(175px,28vh,330px)] flex items-center justify-center overflow-hidden select-none touch-pan-y"
          >
            {SHOWCASE_CARDS.map((card, i) => (
              <div
                key={card.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                style={{
                  zIndex: i === 0 ? 50 : 10,
                  opacity: i === 0 ? 1 : 0,
                }}
                className={`absolute w-[clamp(165px,min(45vw,30vh),320px)] h-[clamp(168px,26.5vh,315px)] overflow-hidden border border-black/10 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.32)] will-change-transform ${card.bg}`}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 200px, 320px"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* 3. Centered Subtitle + Dual Pill CTAs */}
          <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-[clamp(0.82rem,1vw,1rem)] text-[#555754] leading-relaxed font-medium">
              Growoora designs websites, apps and AI tools, then fills them with
              customers through SEO, paid ads and social media. One team, one
              plan, one report, and growth you can measure every month.
            </p>

            <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 pl-4 sm:pl-5 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-95"
              >
                <span>Get your free growth plan</span>
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
              </a>

              <a
                href="/work"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-black/5 text-[#111111] border border-black/10 text-xs sm:text-sm font-semibold shadow-2xs transition-all"
              >
                <span>See our work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Continuous Scrolling Brand & Partner Logo Marquee */}
      <div className="w-full py-7 sm:py-9 border-t border-black/8 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-12 sm:gap-16 px-6">
          {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex items-center gap-2.5 text-[#111111]/40 hover:text-[#111111]/85 transition-colors select-none shrink-0"
            >
              <PartnerGlyph shape={partner.shape} />
              <span className="text-xs sm:text-sm font-extrabold tracking-[0.18em] whitespace-nowrap">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
