import { workflow } from "@/data/profile";
import { ToolLogo } from "./tool-logo";

/** "My workflow tools": one card per kind of work, logos stacked on top. */
export function WorkflowTools() {
  return (
    <section aria-labelledby="workflow" className="flex flex-col gap-4">
      <div className="rise" style={{ "--i": 6 } as React.CSSProperties}>
        <p className="text-[12px] font-semibold tracking-[0.16em] text-accent-ink uppercase">Daily drivers</p>
        <h2 id="workflow" className="mt-1 text-[24px] font-semibold tracking-tight sm:text-[28px]">
          My workflow tools
        </h2>
      </div>

      <ul className="grid gap-3 sm:gap-4 md:grid-cols-3">
        {workflow.map((group, i) => (
          <li
            key={group.title}
            className="card card-hover rise group flex flex-col p-5 sm:p-6"
            style={{ "--i": 7 + i } as React.CSSProperties}
          >
            <div className="flex pl-2.5" aria-hidden>
              {group.tools.map((tool, t) => (
                <span
                  key={tool}
                  className="-ml-2.5 grid size-11 place-items-center rounded-xl bg-surface shadow-card ring-1 ring-line transition-all duration-300 group-hover:ml-1 group-hover:-translate-y-0.5"
                  style={{ zIndex: group.tools.length - t, transitionDelay: `${t * 40}ms` }}
                >
                  <ToolLogo name={tool} size={24} />
                </span>
              ))}
            </div>

            <h3 className="mt-5 text-[17px] leading-tight font-bold tracking-[0.02em] uppercase">{group.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{group.description}</p>

            <ul className="mt-5 flex flex-wrap gap-2 pt-1">
              {group.tools.map((tool) => (
                <li
                  key={tool}
                  className="flex items-center gap-2 rounded-full border border-line bg-surface-2 py-1.5 pr-3 pl-2 text-[13px] font-semibold transition hover:-translate-y-0.5 hover:border-accent"
                >
                  <ToolLogo name={tool} size={16} />
                  {tool}
                  <span aria-hidden className="ping relative size-1.5 rounded-full bg-emerald-500" />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
