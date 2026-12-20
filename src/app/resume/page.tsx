import type { Metadata } from "next";
import { ArrowSquareOutIcon, DownloadSimpleIcon, FilePdfIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { hasResume, resumeFileName } from "@/components/resume-buttons";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  const ready = hasResume();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Resume"
        title="My resume."
        subtitle="Read it here or download the PDF to keep."
      />

      <section className="frame rise" style={{ "--i": 1 } as React.CSSProperties}>
        {ready ? (
          <div className="card overflow-hidden">
            <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                <FilePdfIcon size={20} weight="fill" aria-hidden />
              </span>
              <p className="min-w-0 flex-1 truncate text-[15px] font-semibold">{resumeFileName}</p>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[14px] font-semibold transition hover:border-accent hover:text-accent-ink"
              >
                <ArrowSquareOutIcon size={17} weight="bold" aria-hidden />
                Open
              </a>
              <a
                href={profile.resume}
                download={resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-[14px] font-semibold text-on-accent transition hover:-translate-y-0.5"
              >
                <DownloadSimpleIcon size={17} weight="bold" aria-hidden />
                Download PDF
              </a>
            </div>
            {/* Phones often can't show a PDF inline; the buttons above still work there. */}
            <iframe
              src={`${profile.resume}#view=FitH`}
              title={`${profile.name} resume`}
              className="block h-[80vh] min-h-[32rem] w-full bg-surface-2"
            />
          </div>
        ) : (
          <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
              <FilePdfIcon size={30} weight="duotone" aria-hidden />
            </span>
            <p className="text-[18px] font-semibold">Resume coming soon</p>
            <p className="max-w-md text-[15px] text-muted">
              It isn&apos;t uploaded yet. In the meantime, reach me through the{" "}
              <Link href="/contact" className="font-semibold text-accent-ink underline-offset-4 hover:underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
