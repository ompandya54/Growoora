"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projectsData } from "@/data/projects";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  X,
} from "lucide-react";

// Fan positions for the phone screenshots on a gallery card. X offsets are
// multiplied by --k so the fan tightens on small cards.
const PHONE_FAN = [
  { // left
    rest: { x: -44, y: 18, r: -7 },
    open: { x: -82, y: 10, r: -13 },
  },
  { // right
    rest: { x: 44, y: 18, r: 7 },
    open: { x: 82, y: 10, r: 13 },
  },
];

function phoneTransform({ x, y, r }) {
  return `translateX(calc(var(--k) * ${x}px)) translateY(${y}px) rotate(${r}deg)`;
}

function PhoneShot({ src, alt, className = "", style, priority = false }) {
  return (
    <div
      style={style}
      className={`absolute top-0 aspect-[9/16] rounded-[18px] sm:rounded-[22px] bg-[#121313] p-[3px] shadow-xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      <div className="relative w-full h-full rounded-[15px] sm:rounded-[19px] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="140px"
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

function PhoneFan({ project, isFanned }) {
  const [center, left, right] = project.gallery;
  return (
    <div className="absolute inset-x-0 top-12 sm:top-14 bottom-0 flex justify-center pointer-events-none [--k:0.78] sm:[--k:1]">
      {[left, right].map((shot, i) => (
        <PhoneShot
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          className="w-[96px] sm:w-[116px] lg:w-[124px] opacity-95"
          style={{
            transform: phoneTransform(
              isFanned ? PHONE_FAN[i].open : PHONE_FAN[i].rest
            ),
          }}
        />
      ))}
      <PhoneShot
        src={center.src}
        alt={center.alt}
        className="z-10 w-[112px] sm:w-[134px] lg:w-[142px] shadow-2xl"
        style={{
          transform: isFanned
            ? "translateY(-6px) scale(1.04)"
            : "translateY(4px) scale(1)",
        }}
      />
    </div>
  );
}

function ExternalLinkButton({ link, className = "" }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8FE63B] hover:bg-[#111111] text-[#111111] hover:text-white text-xs font-bold transition-colors ${className}`}
    >
      <span>{link.label}</span>
      <ArrowUpRight className="w-3.5 h-3.5" />
    </a>
  );
}

function Gallery({ images, onClose }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    const item = track?.children[i];
    if (!item) return;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({ left: item.offsetLeft - pad, behavior: "smooth" });
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0];
    const step = first.offsetWidth + 12;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    setActive(atEnd ? images.length - 1 : Math.round(track.scrollLeft / step));
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") goTo(Math.min(active + 1, images.length - 1));
      if (e.key === "ArrowLeft") goTo(Math.max(active - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, goTo, images.length]);

  const arrow =
    "absolute top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 text-[#111111] shadow-lg flex items-center justify-center transition-all hover:bg-[#8FE63B] cursor-pointer disabled:opacity-0 disabled:pointer-events-none";

  return (
    <div className="relative bg-[#121313] pt-[52px] pb-3.5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(225,29,116,0.35),transparent_65%)] pointer-events-none" />

      <button
        type="button"
        onClick={onClose}
        aria-label="Close case study"
        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 text-white hover:bg-[#8FE63B] hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
      <span className="absolute top-5 left-5 sm:left-6 z-20 text-[10px] font-mono font-bold uppercase tracking-widest text-white/60">
        App screens {active + 1} / {images.length}
      </span>

      <div className="relative">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="relative flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-px-5 px-5 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              className="relative shrink-0 snap-start h-[clamp(220px,38vh,370px)] aspect-[9/16] rounded-2xl overflow-hidden bg-black/40 ring-1 ring-white/10"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 60vw, 220px"
                priority={i < 3}
                className="object-cover"
              />
            </div>
          ))}
          <div className="shrink-0 w-2" aria-hidden />
        </div>

        <button
          type="button"
          onClick={() => goTo(Math.max(active - 1, 0))}
          disabled={active === 0}
          aria-label="Previous screen"
          className={`${arrow} left-2 sm:left-3`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => goTo(Math.min(active + 1, images.length - 1))}
          disabled={active === images.length - 1}
          aria-label="Next screen"
          className={`${arrow} right-2 sm:right-3`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="relative flex justify-center gap-1.5 pt-4">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show screen ${i + 1}`}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              i === active ? "w-6 bg-[#8FE63B]" : "w-1.5 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomeWorkFolderSection() {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [inViewIds, setInViewIds] = useState({});

  const cardRefs = useRef({});
  const visibleProjects = showAll ? projectsData : projectsData.slice(0, 2);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const isSmallOrTouch =
          window.matchMedia("(pointer: coarse)").matches ||
          window.innerWidth < 768;
        if (!isSmallOrTouch) return;

        setInViewIds((prev) => {
          const next = { ...prev };
          entries.forEach((entry) => {
            const id = entry.target.getAttribute("data-project-id");
            if (id) next[id] = entry.isIntersecting;
          });
          return next;
        });
      },
      {
        threshold: 0.45,
        rootMargin: "-8% 0px -8% 0px",
      }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [showAll]);

  // Escape closes the case study.
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="py-16 sm:py-28 bg-[#F4F4F0] text-[#111111] relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Editorial Split Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-10 sm:mb-16">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#666666] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#20A85A]" />
              <span>SELECTED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.02] text-[#111111]">
              Real products <br />
              for real clients.
            </h2>
          </div>

          <div className="md:col-span-6 md:pl-8 flex flex-col items-start gap-3.5">
            <p className="text-sm sm:text-base text-[#555754] leading-relaxed max-w-md">
              A billing app live on Google Play, a streetwear store we built,
              and Instagram brands we grow. Open a card for the details.
            </p>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#8FE63B] text-[#111111] border border-black/10 text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer active:scale-95"
            >
              <span>
                {showAll
                  ? "Show featured 2 projects"
                  : `View all ${projectsData.length} projects`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 2-Column Interactive Frosted Folder Cards (Auto-Fans on Scroll on Mobile + Hover on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {visibleProjects.map((project, idx) => {
            const isFanned =
              hoveredId === project.id || Boolean(inViewIds[project.id]);

            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[project.id] = el;
                }}
                data-project-id={project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedProject(project)}
                className={`relative h-[345px] sm:h-[385px] lg:h-[415px] rounded-[26px] sm:rounded-[30px] bg-[#E8E8E2] border overflow-hidden cursor-pointer transition-all duration-500 ${
                  isFanned
                    ? "border-black/15 shadow-2xl -translate-y-1"
                    : "border-black/8 shadow-sm"
                }`}
              >
                {/* Soft Ambient Gradient Glow Behind Fanned Cards */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b transition-opacity duration-500 ${
                    project.gallery
                      ? "from-[#F9D3E3]/80 via-transparent to-transparent"
                      : idx % 2 === 0
                        ? "from-[#D5E8DC]/75 via-transparent to-transparent"
                        : "from-[#E1E5EB]/75 via-transparent to-transparent"
                  }`}
                />

                {/* Top Metadata Strip inside Folder */}
                <div className="relative z-30 flex items-center justify-between px-5 pt-4 sm:px-6 sm:pt-5 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-md border border-black/8 text-[10px] font-mono font-bold text-[#111111]">
                    {project.id} {"//"} {project.year}
                  </span>
                  {project.link ? (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={project.link.label}
                      className="pointer-events-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#121313]/85 hover:bg-[#8FE63B] backdrop-blur-md text-[10px] font-mono font-bold text-[#8FE63B] hover:text-[#111111] transition-colors"
                    >
                      <TrendingUp className="w-3 h-3" />
                      <span>{project.metrics}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#121313]/85 backdrop-blur-md text-[10px] font-mono font-bold text-[#8FE63B]">
                      <TrendingUp className="w-3 h-3" />
                      <span>{project.metrics}</span>
                    </span>
                  )}
                </div>

                {project.gallery ? (
                  <PhoneFan project={project} isFanned={isFanned} />
                ) : (
                  /* Fanned Stacked UI Preview Cards Peeking Out the Folder */
                  <div className="absolute inset-x-0 top-12 sm:top-14 h-[205px] sm:h-[225px] flex items-center justify-center pointer-events-none">
                    {/* Left Tilted UI Card */}
                    <div
                      className={`absolute w-[142px] sm:w-[195px] h-[118px] sm:h-[150px] rounded-2xl bg-[#121313] border border-white/15 shadow-lg overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isFanned
                          ? "-rotate-[15deg] -translate-x-14 sm:-translate-x-24 translate-y-1 opacity-100"
                          : "-rotate-[8deg] -translate-x-7 sm:-translate-x-14 translate-y-4 opacity-90"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} preview left`}
                        fill
                        unoptimized
                        sizes="195px"
                        className="object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <span className="absolute bottom-2.5 left-3 text-[9px] font-mono font-bold text-[#8FE63B]">
                        {project.tech[0]}
                      </span>
                    </div>

                    {/* Right Tilted UI Card */}
                    <div
                      className={`absolute w-[142px] sm:w-[195px] h-[118px] sm:h-[150px] rounded-2xl bg-[#073B3C] border border-white/15 shadow-lg overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isFanned
                          ? "rotate-[15deg] translate-x-14 sm:translate-x-24 translate-y-1 opacity-100"
                          : "rotate-[8deg] translate-x-7 sm:translate-x-14 translate-y-4 opacity-90"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} preview right`}
                        fill
                        unoptimized
                        sizes="195px"
                        className="object-cover opacity-75"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <span className="absolute bottom-2.5 right-3 text-[9px] font-mono font-bold text-white">
                        {project.tech[1] || project.year}
                      </span>
                    </div>

                    {/* Center Primary Card */}
                    <div
                      className={`relative z-10 w-[184px] sm:w-[235px] h-[142px] sm:h-[172px] rounded-2xl bg-white border border-black/10 shadow-2xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isFanned
                          ? "-translate-y-4 scale-[1.05]"
                          : "translate-y-1 scale-100"
                      }`}
                    >
                      {/* Mini Window Top Bar */}
                      <div className="relative z-10 flex items-center gap-1 px-2.5 py-1.5 bg-[#121313]/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B]" />
                        <span className="ml-auto text-[8px] font-mono text-white/70 truncate">
                          {project.client}
                        </span>
                      </div>
                      <div className="relative w-full h-[calc(100%-22px)]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          unoptimized
                          sizes="235px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Frosted Translucent Folder Pocket Cover (Bottom Half) */}
                <div className="absolute inset-x-0 bottom-0 h-[155px] sm:h-[168px] z-20">
                  {/* Folder Top Tab Notch */}
                  <div className="w-28 h-4 rounded-t-xl bg-white/90 backdrop-blur-xl border-t border-x border-white ml-5 sm:ml-6" />
                  <div className="h-full bg-white/92 backdrop-blur-2xl border-t border-white px-5 sm:px-7 pt-4 pb-8 flex items-center justify-between gap-4 shadow-[0_-12px_30px_rgba(0,0,0,0.08)]">
                    <div className="min-w-0 space-y-1.5">
                      <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#111111] truncate">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#555754] truncate">
                        {project.category}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F4F4F0] text-[#111111] border border-black/8"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm ${
                        isFanned
                          ? "bg-[#8FE63B] text-[#111111] scale-110 rotate-12"
                          : "bg-[#111111] text-white"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="w-full max-w-2xl max-h-[92vh] overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-[24px] sm:rounded-[28px] bg-[#F4F4F0] text-[#111111] border border-black/10 shadow-2xl"
          >
            {selectedProject.gallery ? (
              <Gallery
                key={selectedProject.id}
                images={selectedProject.gallery}
                onClose={() => setSelectedProject(null)}
              />
            ) : (
              <div className="relative h-56 sm:h-64 w-full bg-[#121313]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  unoptimized
                  sizes="672px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-[#8FE63B] hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8FE63B]">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>
            )}

            <div
              className={
                selectedProject.gallery
                  ? "px-6 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-7 space-y-4"
                  : "p-6 sm:p-8 space-y-5"
              }
            >
              {selectedProject.gallery ? (
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#20A85A]">
                      {selectedProject.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8FE63B] text-[#111111] text-[10px] font-mono font-bold">
                      <TrendingUp className="w-3 h-3" />
                      <span>{selectedProject.metrics}</span>
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1.5">
                    {selectedProject.title}
                  </h3>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8FE63B] text-[#111111] text-xs font-mono font-bold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{selectedProject.metrics}</span>
                </div>
              )}

              <p className="text-sm sm:text-base text-[#555754] leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white border border-black/10 text-xs font-mono font-semibold text-[#111111]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#666666]">
                  CLIENT: {selectedProject.client} ({selectedProject.year})
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.link && (
                    <ExternalLinkButton link={selectedProject.link} />
                  )}
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#8FE63B] text-white hover:text-[#111111] text-xs font-bold transition-colors"
                  >
                    <span>Build something similar</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
