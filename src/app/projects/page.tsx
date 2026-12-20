import type { Metadata } from "next";
import { ArrowUpRightIcon, ClockIcon, GithubLogoIcon } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/page-header";
import { ProjectPreview } from "@/components/placeholders";
import { StackShowcase } from "@/components/stack-showcase";
import { projects, type Project } from "@/data/profile";

export const metadata: Metadata = { title: "Projects" };

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[12px] font-medium text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-bg transition hover:bg-accent hover:text-on-accent"
        >
          Live demo <ArrowUpRightIcon size={14} weight="bold" aria-hidden />
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line-strong px-4 py-2 text-[13px] font-semibold text-muted">
          <ClockIcon size={15} weight="bold" aria-hidden /> Demo coming soon
        </span>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-[13px] font-semibold transition hover:border-accent hover:text-accent-ink"
        >
          <GithubLogoIcon size={15} weight="fill" aria-hidden /> Code
        </a>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Projects"
        title="Things I've built."
        subtitle="Projects I've built, with screenshots, live demos and the code."
      />

      <section aria-label="Featured projects" className="frame">
        <div className="card rise p-6 sm:p-10" style={{ "--i": 1 } as React.CSSProperties}>
          <StackShowcase
            items={projects.map((p) => ({
              key: p.title,
              visual: <ProjectPreview project={p} className="shadow-2xl" />,
              eyebrow: `Featured · ${p.year}`,
              title: p.title,
              subtitle: p.tagline,
              body: p.description,
              footer: <Tags tags={p.tags} />,
              actions: <Links project={p} />,
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="all-projects" className="flex flex-col gap-4">
        <h2 id="all-projects" className="text-[24px] font-semibold tracking-tight">
          All projects
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <li
              key={p.title}
              className="card card-hover rise group flex flex-col overflow-hidden p-3"
              style={{ "--i": i + 2 } as React.CSSProperties}
            >
              <div className="overflow-hidden rounded-2xl">
                <ProjectPreview project={p} className="transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-3 pt-4">
                <div>
                  <h3 className="text-[18px] font-semibold">{p.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">{p.description}</p>
                </div>
                <Tags tags={p.tags} />
                <div className="mt-auto pt-2">
                  <Links project={p} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
