"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  XIcon,
} from "@phosphor-icons/react";
import type { Certificate } from "@/data/profile";
import { CertificateArt } from "./certificate-art";

const MIN = 1;
const MAX = 4;

/**
 * Wraps certificate cards. Any element inside with `data-cert={index}` opens
 * that certificate in a dialog where it can be zoomed and dragged around.
 */
export function CertificateViewer({
  certificates,
  children,
}: {
  certificates: Certificate[];
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  // The certificate image is only created while the dialog is open: a lazy
  // image made inside a closed dialog never starts loading once it opens.
  const [isOpen, setIsOpen] = useState(false);
  const cert = certificates[index];

  const open = (i: number) => {
    setIndex(i);
    setZoom(1);
    setIsOpen(true);
    dialogRef.current?.showModal();
  };
  const step = (d: number) => {
    setIndex((i) => (i + d + certificates.length) % certificates.length);
    setZoom(1);
  };

  /** Change zoom and keep the point under (cx, cy) in place. */
  const zoomTo = (next: number, cx?: number, cy?: number) => {
    const el = scrollRef.current;
    const z = Math.min(MAX, Math.max(MIN, next));
    if (!el) return setZoom(z);
    const rect = el.getBoundingClientRect();
    const px = cx === undefined ? rect.width / 2 : cx - rect.left;
    const py = cy === undefined ? rect.height / 2 : cy - rect.top;
    const ratio = z / zoom;
    const left = (el.scrollLeft + px) * ratio - px;
    const top = (el.scrollTop + py) * ratio - py;
    setZoom(z);
    requestAnimationFrame(() => el.scrollTo({ left, top }));
  };

  return (
    <>
      <div
        onClick={(e) => {
          const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cert]");
          if (target) open(Number(target.dataset.cert));
        }}
      >
        {children}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={cert.title}
        onClose={() => setIsOpen(false)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "+" || e.key === "=") zoomTo(zoom + 0.5);
          if (e.key === "-") zoomTo(zoom - 0.5);
          if (e.key === "0") zoomTo(1);
        }}
        className="m-auto w-[min(64rem,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="relative overflow-hidden rounded-3xl bg-surface shadow-2xl">
          <div
            ref={scrollRef}
            className={`relative max-h-[72vh] overflow-auto bg-surface-2 select-none ${
              zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
            }`}
            onWheel={(e) => {
              if (!e.ctrlKey && !e.metaKey) return;
              e.preventDefault();
              zoomTo(zoom - e.deltaY * 0.01, e.clientX, e.clientY);
            }}
            onPointerDown={(e) => {
              const el = scrollRef.current!;
              drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, moved: false };
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d || zoom === 1) return;
              const dx = e.clientX - d.x;
              const dy = e.clientY - d.y;
              if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
              scrollRef.current!.scrollTo({ left: d.left - dx, top: d.top - dy });
            }}
            onPointerUp={(e) => {
              const moved = drag.current?.moved;
              drag.current = null;
              if (!moved) zoomTo(zoom > 1 ? 1 : 2.5, e.clientX, e.clientY);
            }}
            onPointerLeave={() => (drag.current = null)}
          >
            <div
              key={index}
              className="relative mx-auto aspect-[1.414] animate-[rise_.4s_ease-out] transition-[width] duration-300"
              style={{ width: `${zoom * 100}%` }}
            >
              {isOpen && <CertificateArt cert={cert} sizes={`${Math.round(zoom * 64)}rem`} fit="contain" />}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-ink">{cert.title}</p>
              <p className="text-[13px] text-muted">
                {cert.issuer} · {cert.date}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-full border border-line p-1">
              <button
                type="button"
                onClick={() => zoomTo(zoom - 0.5)}
                disabled={zoom <= MIN}
                aria-label="Zoom out"
                className="grid size-8 place-items-center rounded-full text-ink hover:bg-surface-2 disabled:opacity-40"
              >
                <MagnifyingGlassMinusIcon size={17} weight="bold" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => zoomTo(1)}
                className="w-12 text-center font-mono text-[12px] text-muted hover:text-ink"
                aria-label="Reset zoom"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => zoomTo(zoom + 0.5)}
                disabled={zoom >= MAX}
                aria-label="Zoom in"
                className="grid size-8 place-items-center rounded-full text-ink hover:bg-surface-2 disabled:opacity-40"
              >
                <MagnifyingGlassPlusIcon size={17} weight="bold" aria-hidden />
              </button>
            </div>
            {cert.link && (
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${cert.title} credential`}
                className="grid size-10 place-items-center rounded-full border border-line text-ink hover:border-accent"
              >
                <ArrowUpRightIcon size={18} weight="bold" aria-hidden />
              </a>
            )}
            <button type="button" onClick={() => step(-1)} aria-label="Previous certificate" className="grid size-10 place-items-center rounded-full border border-line text-ink hover:border-accent">
              <CaretLeftIcon size={18} weight="bold" aria-hidden />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next certificate" className="grid size-10 place-items-center rounded-full border border-line text-ink hover:border-accent">
              <CaretRightIcon size={18} weight="bold" aria-hidden />
            </button>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70"
          >
            <XIcon size={18} weight="bold" aria-hidden />
          </button>
        </div>
      </dialog>
    </>
  );
}
