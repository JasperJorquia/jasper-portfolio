"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

export type ShowcaseItem = {
  key: string;
  visual: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle?: string;
  body: string;
  footer?: React.ReactNode;
  /** Buttons under the text, such as "Live demo" and "Code". */
  actions?: React.ReactNode;
};

// Fixed tilts so server and browser render the same thing.
const tilts = [-6, 4, -3, 7, -8, 2, 5, -4];

/**
 * Stacked cards that shuffle to the front, with the text revealing word by
 * word. Inspired by the "animated testimonials" pattern on 21st.dev.
 */
export function StackShowcase({ items, autoplay = 6000 }: { items: ShowcaseItem[]; autoplay?: number }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = items.length;

  const go = useCallback((step: number) => setActive((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    if (paused || !autoplay || count < 2) return;
    if (document.documentElement.getAttribute("data-motion") === "reduced") return;
    const id = setInterval(() => go(1), autoplay);
    return () => clearInterval(id);
  }, [paused, autoplay, count, go]);

  const item = items[active];

  return (
    <div
      className="grid items-center gap-10 md:grid-cols-2 md:gap-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative mx-auto aspect-[16/12] w-full max-w-md" aria-hidden>
        {items.map((it, i) => {
          const isActive = i === active;
          const depth = (i - active + count) % count;
          return (
            <div
              key={it.key}
              className="absolute inset-0 flex items-center transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{
                zIndex: isActive ? count + 1 : count - depth,
                opacity: isActive ? 1 : depth < 3 ? 0.75 : 0,
                transform: isActive
                  ? "translateY(0) scale(1) rotate(0deg)"
                  : `translate(${depth * 20}px, ${depth * -18}px) scale(${1 - depth * 0.06}) rotate(${tilts[i % tilts.length]}deg)`,
                filter: isActive ? "none" : "saturate(.7)",
              }}
            >
              <div className="w-full">{it.visual}</div>
            </div>
          );
        })}
      </div>

      <div className="flex min-h-[18rem] flex-col justify-between gap-6" aria-live="polite">
        <div key={item.key}>
          <p className="word block text-[12px] font-semibold tracking-[0.16em] text-accent-ink uppercase">
            {item.eyebrow}
          </p>
          <h3 className="word mt-2 block text-[28px] leading-tight font-bold tracking-tight sm:text-[32px]" style={{ "--w": 2 } as React.CSSProperties}>
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="word mt-1 block text-[15px] text-muted" style={{ "--w": 4 } as React.CSSProperties}>
              {item.subtitle}
            </p>
          )}
          <p className="mt-5 text-[16px] leading-relaxed sm:text-[17px]">
            {item.body.split(" ").map((word, i) => (
              <span key={i} className="word" style={{ "--w": i + 6 } as React.CSSProperties}>
                {word}&nbsp;
              </span>
            ))}
          </p>
          {item.footer && (
            <div className="word mt-5 block" style={{ "--w": 10 } as React.CSSProperties}>
              {item.footer}
            </div>
          )}
          {item.actions && <div className="mt-5">{item.actions}</div>}
        </div>

        {count > 1 && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous"
            className="group grid size-11 place-items-center rounded-full border border-line bg-surface shadow-card transition hover:border-accent"
          >
            <ArrowLeftIcon size={18} weight="bold" className="transition group-hover:-translate-x-0.5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next"
            className="group grid size-11 place-items-center rounded-full bg-accent text-on-accent shadow-card transition hover:brightness-110"
          >
            <ArrowRightIcon size={18} weight="bold" className="transition group-hover:translate-x-0.5" aria-hidden />
          </button>
          <span className="ml-2 font-mono text-[13px] text-muted">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>
        )}
      </div>
    </div>
  );
}
