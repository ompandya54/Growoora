"use client";

import React, { useEffect, useState } from "react";
import GrowooraLogo from "./GrowooraLogo";

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState("spin"); // 'spin' | 'curtain' | 'done'

  useEffect(() => {
    const t1 = setTimeout(() => {
      setPhase("curtain");
    }, 650);

    const t2 = setTimeout(() => {
      setPhase("done");
      if (onComplete) onComplete();
    }, 1550);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  const columns = [0, 1, 2, 3, 4, 5];

  return (
    <div className="fixed inset-0 z-[10000] pointer-events-none overflow-hidden">
      {/* 6 Stepped Vertical Black Curtains */}
      <div className="absolute inset-0 grid grid-cols-6">
        {columns.map((col) => (
          <div
            key={col}
            className="h-full bg-[#0D0E0E] rounded-b-[28px] sm:rounded-b-[40px] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
            style={{
              transform:
                phase === "curtain" ? "translateY(-110%)" : "translateY(0%)",
              transitionDelay: `${col * 65}ms`,
            }}
          />
        ))}
      </div>

      {/* Centered Rotating Geometric Emblem */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-300 ${
          phase === "curtain" ? "opacity-0 scale-90" : "opacity-100 scale-100"
        }`}
      >
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-3 animate-spin-slow">
          <GrowooraLogo className="w-full h-full" showText={false} strokeColor="#FFFFFF" />
        </div>
        <span className="mt-4 text-[11px] font-mono tracking-[0.3em] uppercase text-white/60">
          GROWOORA
        </span>
      </div>
    </div>
  );
}
