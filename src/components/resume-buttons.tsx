import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { DownloadSimpleIcon, EyeIcon } from "@phosphor-icons/react/ssr";
import { profile } from "@/data/profile";

/** True once the PDF named in `profile.resume` exists in /public. */
export function hasResume() {
  return existsSync(join(process.cwd(), "public", profile.resume));
}

/** File name visitors get when they download, e.g. "Jasper-Lim-Resume.pdf". */
export const resumeFileName = `${profile.name.replace(/\s+/g, "-")}-Resume.pdf`;

/** "View resume" + "Download" pair. Shows nothing until the PDF is added. */
export function ResumeButtons({ className = "" }: { className?: string }) {
  if (!hasResume()) return null;
  return (
    <div className={`flex w-full flex-wrap gap-2 ${className}`}>
      <Link
        href="/resume"
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] font-semibold text-bg transition hover:-translate-y-0.5"
      >
        <EyeIcon size={18} weight="bold" aria-hidden />
        View resume
      </Link>
      <a
        href={profile.resume}
        download={resumeFileName}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[14px] font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink"
      >
        <DownloadSimpleIcon size={18} weight="bold" aria-hidden />
        Download PDF
      </a>
    </div>
  );
}
