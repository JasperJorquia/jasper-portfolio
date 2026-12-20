"use client";

import { useEffect, useState } from "react";

/**
 * Cross-fading slideshow that advances on its own. Slides stack in one grid
 * cell, so the box keeps the height of the tallest slide.
 */
export function AutoCarousel({
  slides,
  interval = 3800,
  className = "",
}: {
  slides: React.ReactNode[];
  interval?: number;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (document.documentElement.getAttribute("data-motion") === "reduced") return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), interval);
    return () => clearInterval(id);
  }, [paused, slides.length, interval]);

  return (
    <div
      className={className}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid">
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-hidden={i !== active}
            className={`col-start-1 row-start-1 transition-all duration-700 ease-out ${
              i === active ? "scale-100 opacity-100 blur-0" : "pointer-events-none scale-[0.97] opacity-0 blur-sm"
            }`}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
        {slides.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === active ? "w-5 bg-accent" : "w-1.5 bg-line-strong"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
