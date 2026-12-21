"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GrowooraLogo from "./GrowooraLogo";
import useMagnetic from "./useMagnetic";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";

// Desktop "Book a free call" pill that is pulled toward the cursor.
// The pill, its label and its arrow move by different amounts for a layered feel.
function MagneticCta() {
  const btnRef = useRef(null);
  const labelRef = useRef(null);
  const arrowRef = useRef(null);
  const magnetic = useMagnetic([
    { ref: btnRef, x: 0.35, y: 0.45 },
    { ref: labelRef, x: 0.12, y: 0.15 },
    { ref: arrowRef, x: 0.22, y: 0.25 },
  ]);

  return (
    <Link
      ref={btnRef}
      href="/contact"
      {...magnetic}
      className="group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs font-bold tracking-tight transition-[background-color,box-shadow,scale] duration-200 shadow-xs hover:shadow-[0_8px_20px_rgba(143,230,59,0.45)] active:scale-95 will-change-transform"
    >
      <span ref={labelRef} className="inline-block">
        Book a free call
      </span>
      <span ref={arrowRef} className="inline-block">
        <span className="w-6 h-6 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isOverHero, setIsOverHero] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isServicesActive = pathname?.startsWith("/services");
  const isAboutActive = pathname?.startsWith("/about");
  const isHomeActive = pathname === "/";
  const isContactActive = pathname?.startsWith("/contact");
  const isProcessActive = pathname?.startsWith("/process");
  const isWorkActive = pathname?.startsWith("/work");

  useEffect(() => {
    const checkHeroOverlap = () => {
      setScrolled(window.scrollY > 24);
      const heroEl = document.getElementById("hero-stage");
      if (!heroEl) {
        setIsOverHero(false);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      // Keep blurred transparent styling while the navbar overlaps the hero stage
      setIsOverHero(rect.bottom > 86 && rect.top < 120);
    };

    const rafId = requestAnimationFrame(checkHeroOverlap);
    window.addEventListener("scroll", checkHeroOverlap, { passive: true });
    window.addEventListener("resize", checkHeroOverlap, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", checkHeroOverlap);
      window.removeEventListener("resize", checkHeroOverlap);
    };
  }, [pathname]);

  const heroGlass = isHomeActive && isOverHero;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "Process", href: "/process" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-5 px-3 sm:px-4 transition-all duration-500 pointer-events-none">
      {/* Centered Floating Capsule Navbar */}
      <div className="w-full max-w-md md:max-w-fit mx-auto pointer-events-auto">
        <div
          className={`flex items-center justify-between md:justify-start gap-2 sm:gap-3 rounded-full border px-2 py-1.5 transition-all duration-500 ease-out ${
            heroGlass
              ? "bg-[#06101B]/45 backdrop-blur-xl border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.32)]"
              : scrolled
              ? "bg-white/92 backdrop-blur-xl border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
              : "bg-white/92 backdrop-blur-xl border-black/10 shadow-[0_6px_20px_rgba(0,0,0,0.06)]"
          }`}
        >
          {/* Left Circular Brand Badge + Mobile Brand Wordmark */}
          <Link
            href="/"
            aria-label="Growoora Home"
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center group-hover:scale-105 transition-all duration-500 ${
                heroGlass
                  ? "bg-white shadow-[0_4px_14px_rgba(0,0,0,0.22)]"
                  : "bg-[#F4F4F0] border border-black/10 shadow-2xs"
              }`}
            >
              <GrowooraLogo
                className="w-6 h-6"
                showText={false}
                strokeColor="#131D1A"
              />
            </span>
            <span
              className={`md:hidden text-xs font-extrabold tracking-[0.16em] uppercase transition-colors duration-500 ${
                heroGlass ? "text-white" : "text-[#111111]"
              }`}
            >
              GROWOORA
            </span>
          </Link>

          {/* Desktop Center Nav Links */}
          <nav className="hidden md:flex items-center gap-1 px-1">
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && isHomeActive) ||
                (link.href === "/services" && isServicesActive) ||
                (link.href === "/about" && isAboutActive) ||
                (link.href === "/contact" && isContactActive) ||
                (link.href === "/process" && isProcessActive) ||
                (link.href === "/work" && isWorkActive);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs sm:text-[13px] font-semibold px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                    heroGlass
                      ? active
                        ? "bg-white text-[#111111] font-bold shadow-[0_4px_14px_rgba(0,0,0,0.22)]"
                        : "text-white/85 hover:text-white hover:bg-white/12"
                      : active
                      ? "bg-[#111111] text-white shadow-xs"
                      : "text-[#111111]/75 hover:text-[#111111] hover:bg-black/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Utility Icon + Green Pill CTA */}
          <div className="hidden md:flex items-center gap-1.5 pl-1">
            <Link
              href="/services"
              aria-label="Explore Services"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                heroGlass
                  ? "bg-white/16 text-white border border-white/25 hover:bg-white/25"
                  : "bg-[#111111] text-white hover:bg-black/80"
              }`}
              title="All Services"
            >
              <Globe className="w-3.5 h-3.5" />
            </Link>

            <MagneticCta />
          </div>

          {/* Mobile Right: Compact Call Pill + Hamburger */}
          <div className="flex md:hidden items-center gap-1.5">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8FE63B] text-[#111111] text-[11px] font-bold"
            >
              <span>Call</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className={`w-9 h-9 rounded-full transition-all duration-500 flex items-center justify-center ${
                heroGlass
                  ? "bg-white/16 text-white border border-white/25 hover:bg-white/25"
                  : "bg-[#F4F4F0] text-[#111111] hover:bg-black/10"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`pointer-events-auto md:hidden mt-2.5 max-w-md mx-auto rounded-[28px] backdrop-blur-xl border p-5 shadow-2xl transition-colors duration-300 ${
            heroGlass
              ? "bg-[#07101B]/85 border-white/20 text-white"
              : "bg-white/95 border-black/10 text-[#111111]"
          }`}
        >
          <div className="flex flex-col gap-1.5 text-center">
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && isHomeActive) ||
                (link.href === "/services" && isServicesActive) ||
                (link.href === "/about" && isAboutActive) ||
                (link.href === "/contact" && isContactActive) ||
                (link.href === "/process" && isProcessActive) ||
                (link.href === "/work" && isWorkActive);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-bold py-2.5 rounded-full transition-colors ${
                    heroGlass
                      ? active
                        ? "bg-white text-[#111111] shadow-sm"
                        : "text-white/85 hover:bg-white/10"
                      : active
                      ? "bg-[#111111] text-white"
                      : "text-[#111111] hover:bg-[#F4F4F0]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#8FE63B] text-[#111111] text-sm font-bold"
            >
              <span>Book a free call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
