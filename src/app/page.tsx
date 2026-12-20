import {
  CertificateIcon,
  FolderOpenIcon,
  ImagesIcon,
  RocketLaunchIcon,
  SealCheckIcon,
  UserIcon,
} from "@phosphor-icons/react/ssr";
import { AutoCarousel } from "@/components/auto-carousel";
import { BentoCard } from "@/components/bento-card";
import { CertificateArt } from "@/components/certificate-art";
import { PageHeader } from "@/components/page-header";
import { WorkflowTools } from "@/components/workflow-tools";
import { PictureFill, ProjectPreview } from "@/components/placeholders";
import {
  about,
  certificates,
  pictures,
  profile,
  projects,
} from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <PageHeader title={profile.headline} subtitle={profile.intro} />

      <section aria-label="Overview" className="frame">
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">
          <BentoCard
            href="/projects"
            title="Projects"
            description="Apps and experiments I've built to solve real problems."
            icon={<FolderOpenIcon size={22} weight="fill" />}
            index={1}
            className="xl:col-span-2"
          >
            <div className="mt-4 grid flex-1 items-center gap-4 xl:grid-cols-[1fr_1.35fr]">
              <ul className="hidden flex-col gap-2 xl:flex">
                {projects.slice(0, 3).map((p) => (
                  <li key={p.title} className="flex items-center gap-2 text-[14px]">
                    <span
                      className="size-2 rounded-full"
                      style={{ background: `hsl(${p.hue} 75% 55%)` }}
                      aria-hidden
                    />
                    <span className="font-medium">{p.title}</span>
                    <span className="truncate text-muted">· {p.tagline}</span>
                  </li>
                ))}
              </ul>
              <AutoCarousel
                slides={projects.map((p) => (
                  <ProjectPreview key={p.title} project={p} className="shadow-card" />
                ))}
              />
            </div>
          </BentoCard>

          <BentoCard
            href="/about"
            title="About"
            description={about.summary.split(".")[0] + "."}
            icon={<UserIcon size={22} weight="fill" />}
            index={2}
          >
            <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-4">
              <div className="relative grid size-28 place-items-center">
                <span className="spin-slow absolute inset-0 rounded-full border-2 border-dashed border-line-strong" />
                <span className="grid size-20 place-items-center rounded-full bg-surface shadow-card ring-1 ring-line">
                  <RocketLaunchIcon size={34} weight="duotone" className="float text-accent-ink" />
                </span>
              </div>
            </div>
          </BentoCard>

          <BentoCard
            href="/certificates"
            title="Certificates"
            description="Certificates I've earned along the way."
            icon={<CertificateIcon size={22} weight="fill" />}
            index={3}
          >
            {certificates.length >= 4 ? (
              <div className="vmarquee relative mt-3 h-44 overflow-hidden" aria-hidden>
                <ul className="vmarquee-track gap-2" style={{ "--duration": "22s" } as React.CSSProperties}>
                  {[...certificates, ...certificates].map((c, i) => (
                    <li key={i} className="rounded-xl border border-line bg-surface-2 px-3 py-2.5">
                      <p className="flex items-center gap-1.5 text-[13px] font-semibold">
                        <SealCheckIcon size={15} weight="fill" className="shrink-0 text-accent-ink" />
                        <span className="truncate">{c.title}</span>
                      </p>
                      <p className="text-[12px] text-muted">
                        {c.issuer} · {c.date}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ul className="mt-4 flex flex-1 flex-col gap-3" aria-hidden>
                {certificates.slice(0, 2).map((c) => (
                  <li key={c.title} className="rounded-xl bg-surface-2 p-2 ring-1 ring-line">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                      <div className="absolute inset-0 transition duration-500 group-hover:scale-105">
                        <CertificateArt cert={c} sizes="(min-width: 1280px) 25vw, (min-width: 768px) 45vw, 90vw" />
                      </div>
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 px-1 text-[13px] font-semibold">
                      <SealCheckIcon size={15} weight="fill" className="shrink-0 text-accent-ink" />
                      <span className="truncate">{c.title}</span>
                    </p>
                    <p className="px-1 text-[12px] text-muted">
                      {c.issuer} · {c.date}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <p className="sr-only">{certificates.length} certificates. Open the page to see them all.</p>
          </BentoCard>

          <BentoCard
            href="/pictures"
            title="Pictures"
            description="Moments from workshops, company visits and outreach."
            icon={<ImagesIcon size={22} weight="fill" />}
            index={4}
            className="xl:col-span-2"
          >
            <div className="marquee -mx-5 mt-4 overflow-hidden py-3 sm:-mx-6" aria-hidden>
              <ul
                className="marquee-track gap-4 pl-4"
                style={{ "--duration": "45s", "--direction": "reverse" } as React.CSSProperties}
              >
                {[...pictures, ...pictures, ...pictures, ...pictures].map((pic, i) => (
                  <li
                    key={i}
                    className="w-40 shrink-0 rounded-xl bg-surface p-2 pb-3 shadow-card ring-1 ring-line transition duration-300 hover:z-10 hover:scale-105 hover:rotate-0 sm:w-48"
                    style={{ rotate: `${(i % 4) - 1.5}deg` }}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                      <PictureFill picture={pic} sizes="200px" />
                    </div>
                    <p className="mt-2 truncate px-1 text-[12px] font-medium">{pic.caption}</p>
                  </li>
                ))}
              </ul>
            </div>
          </BentoCard>
        </div>
      </section>

      <WorkflowTools />
    </div>
  );
}
