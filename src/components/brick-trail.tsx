"use client";

import { useEffect, useRef } from "react";

/** Milliseconds between bricks while the mouse moves. */
const EVERY = 45;
/** Most bricks on screen at once. */
const MAX = 24;

function motionAllowed() {
  const setting = document.documentElement.getAttribute("data-motion");
  if (setting === "reduced") return false;
  if (setting === "full") return true;
  return !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Tiny outline bricks that pop out of the mouse pointer and fade, matching the
 * drifting bricks in the background. Mouse only: touch screens never see it.
 * Styles: `.trail-brick` in globals.css.
 */
export function BrickTrail() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    let last = 0;

    const onMove = (e: PointerEvent) => {
      const el = layer.current;
      if (!el || e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - last < EVERY || el.childElementCount >= MAX || !motionAllowed()) return;
      last = now;

      const angle = Math.random() * Math.PI * 2;
      const distance = 22 + Math.random() * 18;
      const brick = document.createElement("span");
      brick.className = "trail-brick";
      brick.style.left = `${e.clientX}px`;
      brick.style.top = `${e.clientY}px`;
      brick.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
      brick.style.setProperty("--ty", `${Math.sin(angle) * distance + 10}px`);
      brick.style.setProperty("--tr", `${Math.round(Math.random() * 140 - 70)}deg`);
      brick.addEventListener("animationend", () => brick.remove(), { once: true });
      el.appendChild(brick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={layer} aria-hidden className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" />;
}
