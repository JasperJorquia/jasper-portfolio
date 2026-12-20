"use client";

import { useRef, useState } from "react";
import { CalendarBlankIcon, CaretLeftIcon, CaretRightIcon, MapPinIcon, NotebookIcon, XIcon } from "@phosphor-icons/react";
import type { Picture } from "@/data/profile";

/** Masonry photo grid; clicking a photo opens it with its journal entry and prev/next. */
export function Gallery({
  pictures,
  fills,
  views = fills,
}: {
  pictures: Picture[];
  /** Grid tiles, cropped to fit. */
  fills: React.ReactNode[];
  /** Enlarged versions for the journal view, showing the whole photo. */
  views?: React.ReactNode[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const step = (d: number) => setIndex((i) => (i + d + pictures.length) % pictures.length);
  const current = pictures[index];

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4">
        {pictures.map((pic, i) => (
          <li
            key={pic.caption}
            className="rise mb-3 break-inside-avoid sm:mb-4"
            style={{ "--i": i + 1 } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block w-full overflow-hidden rounded-2xl text-left shadow-card ring-1 ring-line"
            >
              <div className={`relative ${pic.tall ? "aspect-[3/4]" : "aspect-[4/3]"} transition duration-500 group-hover:scale-105`}>
                {fills[i]}
              </div>
              <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-t from-black/70 to-transparent p-3 pt-10 text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span className="block text-[14px] font-semibold">{pic.caption}</span>
                {pic.place && (
                  <span className="flex items-center gap-1 text-[12px] text-white/80">
                    <MapPinIcon size={12} weight="fill" aria-hidden /> {pic.place}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current.caption}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(64rem,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <figure className="relative grid max-h-[90vh] overflow-hidden rounded-3xl bg-surface shadow-2xl md:grid-cols-[1.35fr_1fr]">
          <div key={`img-${index}`} className="relative aspect-[4/3] w-full animate-[rise_.4s_ease-out] md:aspect-auto md:h-[min(36rem,85vh)] bg-black">
            {views[index]}
          </div>
          <figcaption key={`txt-${index}`} className="flex min-h-0 flex-col overflow-y-auto p-5 sm:p-6">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.15em] text-muted uppercase">
              <span className="inline-flex items-center gap-1.5 text-accent-ink">
                <NotebookIcon size={14} weight="fill" aria-hidden /> Journal · {String(index + 1).padStart(2, "0")}
              </span>
              {current.date && (
                <span className="inline-flex items-center gap-1">
                  <CalendarBlankIcon size={13} weight="bold" aria-hidden /> {current.date}
                </span>
              )}
              {current.place && (
                <span className="inline-flex items-center gap-1">
                  <MapPinIcon size={13} weight="fill" aria-hidden /> {current.place}
                </span>
              )}
            </p>
            <h2 className="mt-3 text-[22px] leading-tight font-semibold tracking-tight text-ink">{current.caption}</h2>
            <div className="mt-3 flex flex-col gap-3 text-[15px] leading-relaxed text-muted">
              {(current.story ?? "No journal entry yet.").split(/\n\s*\n/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-auto flex items-center gap-2 pt-6">
              <span className="mr-auto font-mono text-[12px] text-muted">
                {index + 1} / {pictures.length}
              </span>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid size-10 place-items-center rounded-full border border-line text-ink hover:border-accent">
                <CaretLeftIcon size={18} weight="bold" aria-hidden />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid size-10 place-items-center rounded-full border border-line text-ink hover:border-accent">
                <CaretRightIcon size={18} weight="bold" aria-hidden />
              </button>
            </div>
          </figcaption>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70"
          >
            <XIcon size={18} weight="bold" aria-hidden />
          </button>
        </figure>
      </dialog>
    </>
  );
}
