import type { Metadata } from "next";
import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  FacebookLogoIcon,
  GithubLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  PhoneIcon,
} from "@phosphor-icons/react/ssr";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { hasResume, ResumeButtons } from "@/components/resume-buttons";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "Contact" };

const socials = [
  { href: profile.socials.github, label: "GitHub", icon: GithubLogoIcon },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: LinkedinLogoIcon },
  { href: profile.socials.facebook, label: "Facebook", icon: FacebookLogoIcon },
  { href: profile.socials.instagram, label: "Instagram", icon: InstagramLogoIcon },
].filter((s) => s.href);

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Contact"
        title="Let's work together."
        subtitle="Have a project or just a question? Send me a message and I'll get back to you."
      />

      <section className="frame">
        <div className="grid gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <article className="card rise p-6 sm:p-8" style={{ "--i": 1 } as React.CSSProperties}>
            <h2 className="text-[22px] font-semibold tracking-tight">Send a message</h2>
            <p className="mt-1 mb-6 text-[15px] text-muted">All fields are required.</p>
            <ContactForm to={profile.email} />
          </article>

          <aside className="flex flex-col gap-3 sm:gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="card card-hover rise group flex items-center gap-4 p-5 sm:p-6"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              <span className="icon-tile shrink-0 transition group-hover:-rotate-6">
                <EnvelopeSimpleIcon size={22} weight="fill" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium text-muted">Email me directly</span>
                <span className="block truncate text-[16px] font-semibold">{profile.email}</span>
              </span>
              <ArrowUpRightIcon
                size={18}
                weight="bold"
                className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                aria-hidden
              />
            </a>

            <a
              href={`tel:${profile.phoneLink}`}
              className="card card-hover rise group flex items-center gap-4 p-5 sm:p-6"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              <span className="icon-tile shrink-0 transition group-hover:-rotate-6">
                <PhoneIcon size={22} weight="fill" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium text-muted">Call or text me</span>
                <span className="block truncate text-[16px] font-semibold">{profile.phone}</span>
              </span>
              <ArrowUpRightIcon
                size={18}
                weight="bold"
                className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                aria-hidden
              />
            </a>

            <article className="card rise p-5 sm:p-6" style={{ "--i": 4 } as React.CSSProperties}>
              <h2 className="text-[16px] font-semibold">Find me online</h2>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {socials.map(({ href, label, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-[14px] font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink"
                    >
                      <Icon size={20} weight="fill" aria-hidden className="shrink-0 transition group-hover:scale-110" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </article>

            {hasResume() && (
            <article className="card rise flex flex-col gap-3 p-5 sm:p-6" style={{ "--i": 5 } as React.CSSProperties}>
              <h2 className="text-[16px] font-semibold">Want the details first?</h2>
              <p className="text-[14px] text-muted">My resume has my education, projects and certificates in one place.</p>
              <ResumeButtons />
            </article>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
