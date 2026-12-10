"use client";

import React, { useEffect, useState } from "react";
import GrowooraLogo from "./GrowooraLogo";

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState("enter"); // 'enter' | 'load' | 'curtain' | 'done'

  useEffect(() => {
    // Trigger white progress bar fill immediately after initial paint
    const t0 = setTimeout(() => {
      setPhase("load");
    }, 60);

    // Once the white progress line completes (~1050ms), lift the stepped curtains
    const t1 = setTimeout(() => {
      setPhase("curtain");
    }, 1150);

    // Unmount overlay once curtains finish wiping off-screen
    const t2 = setTimeout(() => {
      setPhase("done");
      if (onComplete) onComplete();
    }, 2050);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  const columns = [0, 1, 2, 3, 4, 5];

  return (
    <div className="fixed inset-0 z-[10000] pointer-events-none overflow-hidden">
      {/* 6 Seamless Stepped Vertical Black Curtains */}
      <div className="absolute inset-0 grid grid-cols-6">
        {columns.map((col) => (
          <div
            key={col}
            className="w-[calc(100%+4px)] -ml-[2px] h-[calc(100%+48px)] bg-[#0D0E0E] rounded-b-[28px] sm:rounded-b-[40px] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
            style={{
              transform:
                phase === "curtain" ? "translateY(-115%)" : "translateY(0%)",
              transitionDelay: `${col * 60}ms`,
            }}
          />
        ))}
      </div>

      {/* Centered Bold Growoora Brand Lockup + Crisp White Progress Line */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 transition-all duration-400 ease-out ${
          phase === "curtain"
            ? "opacity-0 -translate-y-4 scale-95"
            : "opacity-100 translate-y-0 scale-100"
        }`}
      >
        {/* Large Heroic Logo Emblem + Wordmark */}
        <div
          className={`flex flex-col items-center gap-4 transition-all duration-500 ease-out ${
            phase === "enter"
              ? "opacity-0 translate-y-3 scale-95"
              : "opacity-100 translate-y-0 scale-100"
          }`}
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
            <GrowooraLogo
              className="w-full h-full"
              showText={false}
              strokeColor="#FFFFFF"
              animated={true}
            />
          </div>

          <div className="text-center">
            <span className="text-2xl sm:text-4xl font-extrabold tracking-[0.22em] text-white uppercase inline-flex items-center">
              GROWOORA
              <span className="inline-block w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#8FE63B] ml-2 shadow-[0_0_12px_#8FE63B]" />
            </span>
            <p className="mt-1.5 text-[10px] sm:text-[11px] font-mono tracking-[0.32em] uppercase text-white/50">
              START • DEVELOP • EVOLVE
            </p>
          </div>
        </div>

        {/* Crisp White Progress Line Underneath */}
        <div className="w-48 sm:w-64 h-[2px] bg-white/15 rounded-full overflow-hidden mt-7">
          <div
            className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.7)] transition-[width] duration-[980ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: phase === "enter" ? "0%" : "100%",
            }}
          />
        </div>
      </div>
    </div>
  );
}
