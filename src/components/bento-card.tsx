import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

/**
 * A home-page tile. The title is a real link stretched over the whole card,
 * so the card is clickable without nesting interactive elements.
 */
export function BentoCard({
  href,
  title,
  description,
  icon,
  index = 0,
  className = "",
  children,
}: {
  href: string;
  title: string;
  description?: string;
  icon: React.ReactNode;
  index?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <article
      className={`card card-hover rise group flex flex-col p-5 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent sm:p-6 ${className}`}
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="flex items-center gap-3">
        <span className="icon-tile transition duration-300 group-hover:-rotate-6 group-hover:scale-105">
          {icon}
        </span>
        <h2 className="text-[21px] leading-tight font-semibold tracking-tight">
          <Link href={href} className="stretched focus-visible:outline-none">
            {title}
          </Link>
        </h2>
        <ArrowUpRightIcon
          size={18}
          weight="bold"
          aria-hidden
          className="ml-auto -translate-x-1 text-muted opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:text-accent-ink group-hover:opacity-100"
        />
      </div>
      {description && <p className="mt-3 text-[14px] leading-relaxed text-muted">{description}</p>}
      {children}
    </article>
  );
}
