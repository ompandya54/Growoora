"use client";

import React, { useId } from "react";

export default function GrowooraLogo({
  className = "w-9 h-9",
  showText = true,
  textClassName = "text-xl font-extrabold tracking-tight text-[#111817]",
  strokeColor = "#111817",
  animated = false,
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const leafGradId = `growoora-leaf-${uid}`;
  const arcGradId = `growoora-arc-${uid}`;
  const maskId = `growoora-mask-${uid}`;
  const infGradId = `growoora-inf-${uid}`;

  return (
    <div className="flex items-center gap-2.5 group cursor-pointer select-none">
      {/* Official Brand Emblem: Geometric G + Bottom-Left Pointed Leaf */}
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transform transition-transform duration-500 group-hover:scale-105"
        >
          <defs>
            {/* Gradient for the bottom-left organic leaf */}
            <linearGradient
              id={leafGradId}
              x1="18"
              y1="44"
              x2="62"
              y2="92"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#8FE63B" />
              <stop offset="55%" stopColor="#46B849" />
              <stop offset="100%" stopColor="#1B6B3A" />
            </linearGradient>

            {/* Subtle green-to-ink gradient along the outer C-arc of G */}
            <linearGradient
              id={arcGradId}
              x1="22"
              y1="78"
              x2="72"
              y2="16"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7FD836" />
              <stop offset="32%" stopColor={strokeColor} />
              <stop offset="100%" stopColor={strokeColor} />
            </linearGradient>

            {/* Infinity gradient for wordmark */}
            <linearGradient
              id={infGradId}
              x1="0"
              y1="10"
              x2="44"
              y2="10"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#8FE63B" />
              <stop offset="100%" stopColor="#208A47" />
            </linearGradient>

            {/* Transparent cutout mask around the leaf so it separates cleanly from G on any background */}
            <mask id={maskId}>
              <rect x="0" y="0" width="100" height="100" fill="white" />
              <path
                d="M 20 44 C 42 48 56 64 61 92 C 35 84 22 66 20 44 Z"
                fill="black"
                stroke="black"
                strokeWidth="6"
                strokeLinejoin="round"
              />
            </mask>
          </defs>

          {/* Outer Geometric "G" C-Arc with crisp diagonal top-right cut */}
          <g mask={`url(#${maskId})`} className={animated ? "animate-draw-g" : ""}>
            <path
              d="M 81 21 A 39 39 0 1 0 38 84 L 44 68 A 21.5 21.5 0 1 1 68.5 33 Z"
              fill={`url(#${arcGradId})`}
            />
          </g>

          {/* Inner Horizontal Crossbar + Vertical Right Pillar */}
          <path
            d="M 41 56 C 41 45 48 41 60 41 L 85 41 L 85 77 C 79 81 73 84 67 86 L 67 56 Z"
            fill={strokeColor}
            className={animated ? "animate-draw-g" : ""}
          />

          {/* Pointed Bottom-Left Leaf */}
          <path
            d="M 20 44 C 42 48 56 64 61 92 C 35 84 22 66 20 44 Z"
            fill={`url(#${leafGradId})`}
            className={animated ? "animate-draw-leaf" : ""}
          />

          {/* Crisp Central Leaf Vein */}
          <path
            d="M 25 49 Q 41 64 56 86"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.9"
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
