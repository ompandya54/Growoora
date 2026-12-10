"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GrowooraLogo from "./GrowooraLogo";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/#work" },
    { name: "Process", href: "/#process" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/#contact" },
  ];

  const isServicesActive = pathname?.startsWith("/services");
  const isAboutActive = pathname?.startsWith("/about");
  const isHomeActive = pathname === "/";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-5 px-3 sm:px-4 transition-all duration-300 pointer-events-none">
      {/* Centered Floating Capsule Navbar */}
      <div className="w-full max-w-md md:max-w-fit mx-auto pointer-events-auto">
        <div
          className={`flex items-center justify-between md:justify-start gap-2 sm:gap-3 rounded-full bg-white/92 backdrop-blur-xl border border-black/10 px-2 py-1.5 transition-shadow duration-300 ${
            scrolled
              ? "shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
              : "shadow-[0_6px_20px_rgba(0,0,0,0.06)]"
          }`}
        >
          {/* Left Circular Brand Badge + Mobile Brand Wordmark */}
          <Link
            href="/"
            aria-label="Growoora Home"
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <span className="w-9 h-9 rounded-full bg-[#111111] flex items-center justify-center group-hover:scale-105 transition-transform">
              <GrowooraLogo
                className="w-5 h-5"
                showText={false}
                strokeColor="#FFFFFF"
              />
            </span>
            <span className="md:hidden text-xs font-extrabold tracking-[0.16em] text-[#111111] uppercase">
              GROWOORA
            </span>
          </Link>

          {/* Desktop Center Nav Links */}
          <nav className="hidden md:flex items-center gap-1 px-1">
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && isHomeActive) ||
                (link.href === "/services" && isServicesActive) ||
                (link.href === "/about" && isAboutActive);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs sm:text-[13px] font-semibold px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                    active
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
              className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-black/80 transition-colors"
              title="All Services"
            >
              <Globe className="w-3.5 h-3.5" />
            </Link>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#8FE63B] hover:bg-[#7CD829] text-[#111111] text-xs font-bold tracking-tight transition-all shadow-xs active:scale-95"
            >
              <span>Book a free call</span>
              <span className="w-6 h-6 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          {/* Mobile Right: Compact Call Pill + Hamburger */}
          <div className="flex md:hidden items-center gap-1.5">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8FE63B] text-[#111111] text-[11px] font-bold"
            >
              <span>Call</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="w-9 h-9 rounded-full bg-[#F4F4F0] text-[#111111] hover:bg-black/10 transition-colors flex items-center justify-center"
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
        <div className="pointer-events-auto md:hidden mt-2.5 max-w-md mx-auto rounded-[28px] bg-white/95 backdrop-blur-xl border border-black/10 p-5 shadow-2xl">
          <div className="flex flex-col gap-1.5 text-center">
            {navLinks.map((link) => {
              const active =
                (link.href === "/" && isHomeActive) ||
                (link.href === "/services" && isServicesActive) ||
                (link.href === "/about" && isAboutActive);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-bold py-2.5 rounded-full transition-colors ${
                    active
                      ? "bg-[#111111] text-white"
                      : "text-[#111111] hover:bg-[#F4F4F0]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#8FE63B] text-[#111111] text-sm font-bold"
            >
              <span>Book a free call</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
