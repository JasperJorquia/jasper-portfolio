"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  CertificateIcon,
  ChatCircleDotsIcon,
  FacebookLogoIcon,
  FileTextIcon,
  FolderOpenIcon,
  GithubLogoIcon,
  HouseIcon,
  ImagesIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  ListIcon,
  MoonIcon,
  PersonSimpleIcon,
  SunIcon,
  UserIcon,
  XIcon,
  type Icon,
} from "@phosphor-icons/react";
import { profile } from "@/data/profile";
import { Avatar } from "./avatar";

type NavItem = { href: string; label: string; icon: Icon };

const navGroups: NavItem[][] = [
  [{ href: "/", label: "Home", icon: HouseIcon }],
  [
    { href: "/about", label: "About", icon: UserIcon },
    { href: "/projects", label: "Projects", icon: FolderOpenIcon },
  ],
  [
    { href: "/certificates", label: "Certificates", icon: CertificateIcon },
  ],
  [
    { href: "/pictures", label: "Pictures", icon: ImagesIcon },
    { href: "/resume", label: "Resume", icon: FileTextIcon },
  ],
  [{ href: "/contact", label: "Contact", icon: ChatCircleDotsIcon }],
];

const socials = [
  { href: profile.socials.github, label: "GitHub", icon: GithubLogoIcon },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: LinkedinLogoIcon },
  { href: profile.socials.facebook, label: "Facebook", icon: FacebookLogoIcon },
  { href: profile.socials.instagram, label: "Instagram", icon: InstagramLogoIcon },
].filter((s) => s.href);

/* Reads an attribute on <html> and re-renders when it changes. */
function useHtmlAttr(name: string, fallback: string) {
  return useSyncExternalStore(
    (onChange) => {
      const observer = new MutationObserver(onChange);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: [name] });
      return () => observer.disconnect();
    },
    () => document.documentElement.getAttribute(name) ?? fallback,
    () => fallback,
  );
}

function setHtmlAttr(name: string, value: string) {
  document.documentElement.setAttribute(name, value);
  try {
    localStorage.setItem(name.replace("data-", ""), value);
  } catch {}
}

const roundBtn =
  "grid size-11 place-items-center rounded-full border border-line bg-surface text-ink shadow-card transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink";

function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useHtmlAttr("data-theme", "light");
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setHtmlAttr("data-theme", next)}
      className={`${roundBtn} ${className}`}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <MoonIcon size={20} weight="bold" className="dark:hidden" aria-hidden />
      <SunIcon size={20} weight="bold" className="hidden dark:block" aria-hidden />
    </button>
  );
}

function MotionToggle() {
  const motion = useHtmlAttr("data-motion", "full");
  const reduced = motion === "reduced";
  return (
    <button
      type="button"
      onClick={() => setHtmlAttr("data-motion", reduced ? "full" : "reduced")}
      aria-pressed={reduced}
      aria-label="Reduce motion"
      title={reduced ? "Animations are paused" : "Pause animations"}
      className={`grid size-12 shrink-0 place-items-center rounded-full transition ${
        reduced ? "bg-accent text-on-accent" : "bg-ink text-bg hover:bg-accent hover:text-on-accent"
      }`}
    >
      <PersonSimpleIcon size={24} weight="bold" aria-hidden />
    </button>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col px-6 py-8">
      <div className="flex flex-col items-center text-center">
        <Avatar size={112} rounded="rounded-[1.75rem]" className="shadow-card" priority />
        <p className="mt-4 text-[22px] leading-tight font-semibold">{profile.name}</p>
        <p className="mt-1 text-[15px] text-muted">{profile.handle}</p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2.5">
        {socials.map(({ href, label, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={roundBtn}
          >
            <Icon size={20} weight="fill" aria-hidden />
          </a>
        ))}
        <ThemeToggle />
      </div>

      <nav aria-label="Main" className="mt-6">
        {navGroups.map((group, i) => (
          <ul key={i} className="flex flex-col gap-1 border-t border-line py-3">
            {group.map(({ href, label, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex items-center gap-3.5 rounded-xl px-4 py-2.5 text-[16px] ring-line transition-all duration-300 ${
                      active
                        ? "bg-surface font-semibold text-ink shadow-card ring-1"
                        : "text-muted hover:translate-x-1 hover:bg-surface hover:text-ink hover:shadow-card hover:ring-1"
                    }`}
                  >
                    {/* Blue bar that slides in on hover and stays on the current page. */}
                    <span
                      aria-hidden
                      className={`absolute top-1/2 left-0 h-5 w-1 -translate-y-1/2 rounded-full bg-accent transition-all duration-300 ${
                        active ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 group-hover:scale-y-100 group-hover:opacity-100"
                      }`}
                    />
                    <span className="relative grid size-[21px] place-items-center transition duration-300 group-hover:scale-110">
                      {active ? (
                        <Icon size={21} weight="fill" className="text-accent-ink" aria-hidden />
                      ) : (
                        <>
                          <Icon size={21} className="transition-opacity duration-300 group-hover:opacity-0" aria-hidden />
                          <Icon
                            size={21}
                            weight="fill"
                            className="absolute inset-0 text-accent-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            aria-hidden
                          />
                        </>
                      )}
                    </span>
                    <span className="transition-[font-weight] duration-300 group-hover:font-semibold">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
      </nav>

      <div className="mt-auto flex items-center gap-3 border-t border-line pt-5">
        <MotionToggle />
        <p className="text-[13px] leading-snug text-muted">
          © 2026
          <br />
          {profile.name}. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  // Close the drawer with Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Desktop: fixed column */}
      <aside className="sticky top-0 hidden h-dvh w-[17.5rem] shrink-0 overflow-y-auto border-r border-line bg-surface-2/60 lg:block xl:w-[19rem]">
        <SidebarContent />
      </aside>

      {/* Mobile: top bar + drawer */}
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-line bg-bg/80 px-4 py-3 backdrop-blur-lg lg:hidden">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <Avatar size={38} rounded="rounded-xl" />
          <span className="truncate text-[16px] font-semibold">{profile.name}</span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle className="size-10" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            className="grid size-10 place-items-center rounded-full bg-ink text-bg"
          >
            <ListIcon size={20} weight="bold" aria-hidden />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 left-0 w-[min(20rem,86vw)] overflow-y-auto bg-bg shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full border border-line bg-surface"
          >
            <XIcon size={18} weight="bold" aria-hidden />
          </button>
          <SidebarContent onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </>
  );
}
