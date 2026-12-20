import type { Metadata } from "next";
import {
  CalendarBlankIcon,
  GraduationCapIcon,
  HeartIcon,
  LightbulbIcon,
  MapPinIcon,
  RocketLaunchIcon,
} from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/page-header";
import { ResumeButtons } from "@/components/resume-buttons";
import { about, education, profile } from "@/data/profile";

export const metadata: Metadata = { title: "About" };

const valueIcons = [RocketLaunchIcon, LightbulbIcon, HeartIcon];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader eyebrow="About me" title={`Hi, I'm ${profile.firstName}.`} subtitle={about.summary} />

      <section className="frame">
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
          <article className="card rise p-6 sm:p-8" style={{ "--i": 1 } as React.CSSProperties}>
            <h2 className="text-[22px] font-semibold tracking-tight">My story</h2>
            <div className="mt-4 flex flex-col gap-4 text-[16px] leading-relaxed text-muted">
              {about.story.map((paragraph) => (
                <p key={paragraph.slice(0, 20)}>{paragraph}</p>
              ))}
            </div>
          </article>

          <article className="card rise flex flex-col p-6 sm:p-8" style={{ "--i": 2 } as React.CSSProperties}>
            <h2 className="flex items-center gap-2 text-[22px] font-semibold tracking-tight">
              <GraduationCapIcon size={24} weight="fill" className="text-accent-ink" aria-hidden />
              Education
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {education.map((item) => (
                <li key={item.school} className="rounded-2xl border border-line bg-surface-2 p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[16px] leading-snug font-semibold">{item.degree}</p>
                      <p className="text-[15px] font-medium text-accent-ink">{item.school}</p>
                      {item.address && (
                        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
                          <MapPinIcon size={14} weight="fill" aria-hidden />
                          {item.address}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[13px] font-medium text-muted ring-1 ring-line">
                        <CalendarBlankIcon size={14} weight="bold" aria-hidden />
                        {item.period}
                      </span>
                      {item.status && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 text-[13px] font-semibold text-emerald-600 ring-1 ring-emerald-500/25 dark:text-emerald-400">
                          <span className="ping relative size-1.5 rounded-full bg-emerald-500" aria-hidden />
                          {item.status}
                        </span>
                      )}
                    </div>
                  </div>
                  {item.detail && <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.detail}</p>}
                </li>
              ))}
            </ul>
            <ResumeButtons className="mt-auto pt-6" />
          </article>
        </div>
      </section>

      <section aria-labelledby="values" className="flex flex-col gap-4">
        <h2 id="values" className="rise text-[24px] font-semibold tracking-tight" style={{ "--i": 3 } as React.CSSProperties}>
          What I care about
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {about.values.map((value, i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <li
                key={value.title}
                className="card card-hover rise group p-6"
                style={{ "--i": 4 + i } as React.CSSProperties}
              >
                <span className="icon-tile transition group-hover:-rotate-6">
                  <Icon size={22} weight="fill" aria-hidden />
                </span>
                <h3 className="mt-4 text-[18px] font-semibold">{value.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{value.body}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
