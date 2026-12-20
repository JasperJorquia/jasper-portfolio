"use client";

import { useRef, useState } from "react";
import { CalendarBlankIcon, CaretLeftIcon, CaretRightIcon, MapPinIcon, NotebookIcon, XIcon } from "@phosphor-icons/react";
import type { Picture } from "@/data/profile";

/** Even photo grid, every tile the same size; clicking one opens its journal entry with prev/next. */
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
  // Three columns on wide screens only when the photos fill the rows evenly.
  const threeColumns = pictures.length % 3 === 0 || pictures.length > 6;

  return (
    <>
      <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 ${threeColumns ? "xl:grid-cols-3" : ""}`}>
        {pictures.map((pic, i) => (
          <li key={pic.caption} className="rise" style={{ "--i": i + 1 } as React.CSSProperties}>
            <button
              type="button"
              onClick={() => open(i)}
              className="card card-hover group flex h-full w-full flex-col overflow-hidden p-2 text-left"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-xl">
                <span className="absolute inset-0 transition duration-500 group-hover:scale-105">{fills[i]}</span>
                <span className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <NotebookIcon size={15} weight="fill" aria-hidden />
                </span>
              </span>
              <span className="flex flex-1 flex-col gap-1 px-2 pt-3 pb-1.5">
                <span className="text-[16px] leading-snug font-semibold">{pic.caption}</span>
                <span className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] text-muted">
                  {pic.date && (
                    <span className="inline-flex items-center gap-1">
                      <CalendarBlankIcon size={13} weight="bold" aria-hidden /> {pic.date}
                    </span>
                  )}
                  {pic.place && (
                    <span className="inline-flex items-center gap-1">
                      <MapPinIcon size={13} weight="fill" aria-hidden /> {pic.place}
                    </span>
                  )}
                </span>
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
