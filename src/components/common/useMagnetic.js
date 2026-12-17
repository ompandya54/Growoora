"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Pulls elements toward the cursor while it is over the first layer.
 * Each layer is { ref, x, y }: x / y are how far that element follows the
 * cursor (0.35 = 35% of the cursor's distance from the centre).
 * Off on touch screens and when the user prefers reduced motion.
 */
export default function useMagnetic(layers) {
  const enabled = useRef(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    enabled.current = canHover && !reduceMotion;

    const els = layers.map((l) => l.ref.current).filter(Boolean);
    return () => gsap.killTweensOf(els);
    // Refs are stable; the layer list is fixed for a component's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onMouseMove = (e) => {
    const target = layers[0]?.ref.current;
    if (!enabled.current || !target) return;
    const { left, top, width, height } = target.getBoundingClientRect();
    const dx = e.clientX - (left + width / 2);
    const dy = e.clientY - (top + height / 2);
    layers.forEach(({ ref, x, y }) => {
      if (!ref.current) return;
      gsap.to(ref.current, {
        x: dx * x,
        y: dy * y,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  const onMouseLeave = () => {
    if (!enabled.current) return;
    const els = layers.map((l) => l.ref.current).filter(Boolean);
    gsap.to(els, {
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "elastic.out(1, 0.4)",
      overwrite: "auto",
    });
  };

  return { onMouseMove, onMouseLeave };
}
