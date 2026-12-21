"use client";

import React, { useId } from "react";

export default function GrowooraLogo({
  className = "w-9 h-9",
  showText = true,
  textClassName = "text-xl font-extrabold tracking-tight text-[#111817]",
  strokeColor = "#131D1A",
  animated = false,
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const leafGradId = `growoora-leaf-${uid}`;
  const arcGradId = `growoora-arc-${uid}`;
  const gMaskId = `growoora-gmask-${uid}`;
  const leafMaskId = `growoora-lmask-${uid}`;
  const infGradId = `growoora-inf-${uid}`;

  return (
    <div className="flex items-center gap-2.5 group cursor-pointer select-none">
      {/* Official Brand Emblem: Geometric G + Bottom-Left Organic Leaf */}
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transform transition-transform duration-500 group-hover:scale-105"
        >
          <defs>
            {/* Authentic vibrant lime-to-forest green gradient for the leaf */}
            <linearGradient
              id={leafGradId}
              x1="19"
              y1="52"
              x2="65"
              y2="92"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#8FE63B" />
              <stop offset="48%" stopColor="#3DA448" />
              <stop offset="100%" stopColor="#145A32" />
            </linearGradient>

            {/* Left crescent fades smoothly from lime green into strokeColor */}
            <linearGradient
              id={arcGradId}
              x1="16"
              y1="82"
              x2="58"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#8FE63B" />
              <stop offset="28%" stopColor="#3BA047" />
              <stop offset="56%" stopColor={strokeColor} />
              <stop offset="100%" stopColor={strokeColor} />
            </linearGradient>

            {/* Green infinity loop gradient for wordmark */}
            <linearGradient
              id={infGradId}
              x1="0"
              y1="10"
              x2="44"
              y2="10"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7FD836" />
              <stop offset="100%" stopColor="#1E7B42" />
            </linearGradient>

            {/* Cutout mask carves a crisp gap between the leaf and the outer G arc */}
            <mask id={gMaskId}>
              <rect x="0" y="0" width="100" height="100" fill="white" />
              <path
                d="M 16.0 47.2 C 35 55.8 64 53.5 67.5 91.5 L 66 96.5 C 37 88.5 19.5 72.5 16.0 47.2 Z"
                fill="black"
              />
            </mask>

            {/* Tapering curved central vein carved cleanly through the leaf */}
            <mask id={leafMaskId}>
              <rect x="0" y="0" width="100" height="100" fill="white" />
              <path
                d="M 31 62.5 C 43 69.8 55 75.8 66.2 88.5 L 66.2 91.8 C 54.2 79 42.5 72.5 31 62.5 Z"
                fill="black"
              />
            </mask>
          </defs>

          {/* Outer Geometric "G" C-Arc with diagonal 45-deg top-right cut and tapered bottom horn */}
          <g mask={`url(#${gMaskId})`} className={animated ? "animate-draw-g" : ""}>
            <path
              d="M 81.2 18.9 A 42 42 0 1 0 29.8 83.9 A 25 25 0 0 1 25.4 51.5 A 25 25 0 0 1 68.6 30.3 Z"
              fill={`url(#${arcGradId})`}
            />
          </g>

          {/* Inner Crossbar Nose + Circular Outer Right Pillar */}
          <path
            d="M 44.5 56.5 C 48.5 46.5 55.5 42.5 66.5 42.5 L 91.8 42.5 L 92 47 A 42 42 0 0 1 73.5 81.9 L 73.5 56.5 Z"
            fill={strokeColor}
            className={animated ? "animate-draw-g" : ""}
          />

          {/* Pointed Bottom-Left Leaf with Tapering Split Vein */}
          <path
            d="M 19 49.5 C 36 58.2 62.2 55.2 65.4 88.2 C 65.6 90.5 65.8 93.2 65.9 95.2 C 39 87.2 22 71.8 19 49.5 Z"
            fill={`url(#${leafGradId})`}
            mask={`url(#${leafMaskId})`}
            className={animated ? "animate-draw-leaf" : ""}
          />
        </svg>
      </div>

      {/* Signature Brand Wordmark ("grow∞ra") */}
      {showText && (
        <span className={`${textClassName} inline-flex items-center tracking-[-0.03em]`}>
          <span>grow</span>
          <svg
            viewBox="0 0 44 22"
            className="h-[0.72em] w-auto -mx-[0.02em] translate-y-[0.03em]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="oo"
          >
            <path
              d="M 11 4.5 C 6.5 4.5 3.5 7.2 3.5 11 C 3.5 14.8 6.5 17.5 11 17.5 C 16 17.5 19.5 12.5 22 11 C 24.5 9.5 28 4.5 33 4.5 C 37.5 4.5 40.5 7.2 40.5 11 C 40.5 14.8 37.5 17.5 33 17.5 C 28 17.5 24.5 12.5 22 11 C 19.5 9.5 16 4.5 11 4.5 Z"
              stroke={`url(#${infGradId})`}
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>ra</span>
        </span>
      )}
    </div>
  );
}
