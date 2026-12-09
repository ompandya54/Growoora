"use client";

import React, { useState } from "react";
import Image from "next/image";
import { projectsData } from "@/data/projects";
import { ArrowRight, ArrowUpRight, TrendingUp, X } from "lucide-react";

export default function HomeWorkFolderSection() {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = showAll ? projectsData : projectsData.slice(0, 2);

  return (
    <section
      id="work"
      className="py-20 sm:py-28 bg-[#F4F4F0] text-[#111111] relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Editorial Split Header (Matching Video 00:08 - 00:10) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#666666] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
              <span>SELECTED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.02] text-[#111111]">
              Real products <br />
              for real clients.
            </h2>
          </div>

          <div className="md:col-span-6 md:pl-8 flex flex-col items-start gap-3">
            <p className="text-sm sm:text-base text-[#555754] leading-relaxed max-w-md">
              Plus design explorations that show how we think. Every card opens
              a full case study.
            </p>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#111111] hover:text-[#073B3C] transition-colors cursor-pointer"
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

        {/* 2-Column Frosted Folder Cards (Matching Video 00:10 - 00:14) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {visibleProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative h-[320px] sm:h-[370px] lg:h-[405px] rounded-[28px] bg-[#E8E8E2] border border-black/8 overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Soft Ambient Gradient Glow Behind Fanned Cards */}
              <div
                className={`absolute inset-0 bg-gradient-to-b ${
                  idx % 2 === 0
                    ? "from-[#DDE8F0]/60 via-transparent to-transparent"
                    : "from-[#E2DEF5]/60 via-transparent to-transparent"
                }`}
              />

              {/* Fanned Stacked Preview Cards Peeking Out the Folder */}
              <div className="absolute inset-x-0 top-8 sm:top-10 h-[230px] flex items-center justify-center pointer-events-none">
                {/* Left Tilted Card */}
                <div className="absolute w-[170px] sm:w-[200px] h-[135px] sm:h-[155px] rounded-2xl bg-[#121313] border border-white/15 shadow-lg overflow-hidden transform -rotate-12 -translate-x-14 sm:-translate-x-20 translate-y-3 transition-all duration-500 group-hover:-rotate-[16deg] group-hover:-translate-x-24 group-hover:translate-y-1">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview left`}
                    fill
                    unoptimized
                    sizes="200px"
                    className="object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  <span className="absolute bottom-2.5 left-3 text-[9px] font-mono font-bold text-[#F5D029]">
                    {project.tech[0]}
                  </span>
                </div>

                {/* Right Tilted Card */}
                <div className="absolute w-[170px] sm:w-[200px] h-[135px] sm:h-[155px] rounded-2xl bg-[#073B3C] border border-white/15 shadow-lg overflow-hidden transform rotate-12 translate-x-14 sm:translate-x-20 translate-y-3 transition-all duration-500 group-hover:rotate-[16deg] group-hover:translate-x-24 group-hover:translate-y-1">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview right`}
                    fill
                    unoptimized
                    sizes="200px"
                    className="object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-black/35" />
                  <span className="absolute bottom-2.5 right-3 text-[9px] font-mono font-bold text-white">
                    {project.metrics}
                  </span>
                </div>

                {/* Center Primary Card */}
                <div className="relative z-10 w-[205px] sm:w-[240px] h-[155px] sm:h-[175px] rounded-2xl bg-white border border-black/10 shadow-2xl overflow-hidden transform transition-all duration-500 group-hover:-translate-y-4 group-hover:scale-[1.03]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    sizes="240px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F5D029]">
                      {project.client}
                    </span>
                    <span className="text-[10px] font-mono text-white/80">
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Frosted Translucent Folder Pocket Cover (Bottom Half) */}
              <div className="absolute inset-x-0 bottom-0 h-[150px] sm:h-[165px] z-20">
                {/* Folder Top Tab Notch */}
                <div className="w-28 h-4 rounded-t-xl bg-white/85 backdrop-blur-xl border-t border-x border-white/80 ml-6" />
                <div className="h-full bg-white/88 backdrop-blur-2xl border-t border-white/90 px-6 sm:px-8 pt-5 pb-8 flex items-end justify-between gap-4 shadow-[0_-10px_30px_rgba(0,0,0,0.06)]">
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111] truncate">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#666666] mt-1 truncate">
                      {project.category} • {project.metrics}
                    </p>
                  </div>

                  <span className="w-10 h-10 rounded-full bg-[#111111] group-hover:bg-[#F5D029] text-white group-hover:text-[#111111] flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm group-hover:scale-110">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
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
            className="w-full max-w-2xl rounded-[28px] bg-[#F4F4F0] text-[#111111] border border-black/10 overflow-hidden shadow-2xl"
          >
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
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-[#F5D029] hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5D029]">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5D029] text-[#111111] text-xs font-mono font-bold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{selectedProject.metrics}</span>
              </div>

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

              <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#666666]">
                  CLIENT: {selectedProject.client} ({selectedProject.year})
                </span>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#F5D029] text-white hover:text-[#111111] text-xs font-bold transition-colors"
                >
                  <span>Build something similar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
