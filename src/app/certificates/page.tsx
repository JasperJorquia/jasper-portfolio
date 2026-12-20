import type { Metadata } from "next";
import { MagnifyingGlassPlusIcon } from "@phosphor-icons/react/ssr";
import { CertificateArt } from "@/components/certificate-art";
import { CertificateViewer } from "@/components/certificate-viewer";
import { PageHeader } from "@/components/page-header";
import { certificates, type Certificate } from "@/data/profile";

export const metadata: Metadata = { title: "Certificates" };

/** From this many certificates on, the page switches to scrolling columns. */
const SCROLL_FROM = 6;

/**
 * A certificate preview with its title. Rendered as a button in the static
 * grid; inside the decorative scrolling columns it is a plain clickable tile.
 */
function CertCard({ cert, index, asButton = false }: { cert: Certificate; index: number; asButton?: boolean }) {
  const Tag = asButton ? "button" : "div";
  return (
    <Tag
      {...(asButton ? { type: "button" as const, "aria-label": `View ${cert.title} certificate` } : {})}
      data-cert={index}
      className="card card-hover group block w-full cursor-zoom-in overflow-hidden p-2 text-left"
    >
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-surface-2 ring-1 ring-line">
        <span className="absolute inset-0 transition duration-500 group-hover:scale-105">
          <CertificateArt cert={cert} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" />
        </span>
        <span className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
          <MagnifyingGlassPlusIcon size={15} weight="bold" aria-hidden />
        </span>
      </span>
      <span className="flex items-start justify-between gap-3 px-2 pt-3 pb-1.5">
        <span className="min-w-0">
          <span className="block text-[15px] leading-snug font-semibold">{cert.title}</span>
          <span className="block text-[13px] text-muted">{cert.issuer}</span>
        </span>
        <span className="shrink-0 font-mono text-[12px] text-muted">{cert.date}</span>
      </span>
    </Tag>
  );
}

/** Three columns of cards scrolling at different speeds, used once the list is long. */
function ScrollingColumns() {
  const indexed = certificates.map((cert, index) => ({ cert, index }));
  const columns = [0, 1, 2].map((c) => indexed.filter((_, i) => i % 3 === c));
  const speeds = ["26s", "34s", "29s"];

  return (
    <div className="vmarquee grid h-[34rem] grid-cols-1 gap-4 overflow-hidden sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
      {columns.map((col, c) => (
        <div key={c} className={c === 1 ? "hidden sm:block" : c === 2 ? "hidden lg:block" : ""}>
          <ul className="vmarquee-track gap-4 pb-4" style={{ "--duration": speeds[c] } as React.CSSProperties}>
            {[...col, ...col, ...col, ...col].map(({ cert, index }, i) => (
              <li key={i}>
                <CertCard cert={cert} index={index} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Plain list with every certificate; the accessible way in when the columns scroll. */
function CertificateList() {
  return (
    <section aria-labelledby="all-certs" className="flex flex-col gap-4">
      <h2 id="all-certs" className="text-[24px] font-semibold tracking-tight">
        All certificates
      </h2>
      <ul className="card divide-y divide-line overflow-hidden">
        {certificates.map((cert, i) => (
          <li key={cert.title}>
            <button
              type="button"
              data-cert={i}
              aria-label={`View ${cert.title} certificate`}
              className="group flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-surface-2"
            >
              <span className="relative h-11 w-14 shrink-0 overflow-hidden rounded-md ring-1 ring-line">
                <CertificateArt cert={cert} sizes="56px" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold">{cert.title}</span>
                <span className="block text-[13px] text-muted">{cert.issuer}</span>
              </span>
              <span className="font-mono text-[13px] text-muted">{cert.date}</span>
              <span className="grid size-9 place-items-center rounded-full border border-line text-muted transition group-hover:border-accent group-hover:text-accent-ink">
                <MagnifyingGlassPlusIcon size={16} weight="bold" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CertificatesPage() {
  const scrolling = certificates.length >= SCROLL_FROM;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Certificates"
        title="Proof of learning."
        subtitle="Certificates I've earned along the way. Tap one to zoom in."
      />

      <CertificateViewer certificates={certificates}>
        {scrolling ? (
          <div className="flex flex-col gap-8">
            <section className="frame rise" style={{ "--i": 1 } as React.CSSProperties}>
              <ScrollingColumns />
            </section>
            <CertificateList />
          </div>
        ) : (
          <section className="frame">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((cert, i) => (
                <li key={cert.title} className="rise" style={{ "--i": i + 1 } as React.CSSProperties}>
                  <CertCard cert={cert} index={i} asButton />
                </li>
              ))}
            </ul>
          </section>
        )}
      </CertificateViewer>
    </div>
  );
}
