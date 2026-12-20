"use client";

import { useId, useState } from "react";
import {
  ArrowCounterClockwiseIcon,
  CheckCircleIcon,
  CopyIcon,
  PaperPlaneTiltIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";

const topics = ["Project", "Collaboration", "Just saying hi"] as const;
const MAX = 1000;

type Fields = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", topic: topics[0], message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!f.email.trim()) e.email = "Enter your email so I can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "That email doesn't look right.";
  if (f.message.trim().length < 10) e.message = "Write at least a sentence (10 characters).";
  return e;
}

/**
 * Contact form with inline checks. Sending opens the visitor's email app with
 * everything filled in, addressed to `to`, so no server or service is needed.
 */
export function ContactForm({ to }: { to: string }) {
  const id = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const subject = `[${fields.topic}] Message from ${fields.name.trim()}`;
  const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${to}\nSubject: ${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const reset = () => {
    setFields(empty);
    setErrors({});
    setSent(false);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 px-4 py-10 text-center" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-emerald-500/12 text-emerald-600 ring-1 ring-emerald-500/25 dark:text-emerald-400">
          <CheckCircleIcon size={30} weight="fill" aria-hidden />
        </span>
        <p className="text-[20px] font-semibold">Almost there, {fields.name.trim().split(" ")[0]}!</p>
        <p className="max-w-sm text-[15px] text-muted">
          Your email app should have opened with the message ready. Press send there and it&apos;s on its way.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[14px] font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink"
          >
            <CopyIcon size={17} weight="bold" aria-hidden />
            {copied ? "Copied" : "Didn't open? Copy message"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-semibold text-muted transition hover:text-ink"
          >
            <ArrowCounterClockwiseIcon size={17} weight="bold" aria-hidden />
            Write another
          </button>
        </div>
      </div>
    );
  }

  const input =
    "w-full rounded-xl border bg-surface-2 px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/15";
  const border = (k: keyof Fields) => (errors[k] ? "border-red-500/70" : "border-line hover:border-line-strong");

  const error = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-600 dark:text-red-400">
        <WarningCircleIcon size={15} weight="fill" aria-hidden />
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <fieldset>
        <legend className="mb-2 text-[14px] font-semibold">What&apos;s it about?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => {
            const on = fields.topic === t;
            return (
              <label
                key={t}
                className={`cursor-pointer rounded-full px-4 py-2 text-[14px] font-semibold ring-1 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent ${
                  on
                    ? "bg-accent text-on-accent ring-accent"
                    : "bg-surface-2 text-muted ring-line hover:-translate-y-0.5 hover:text-ink hover:ring-line-strong"
                }`}
              >
                <input
                  type="radio"
                  name="topic"
                  value={t}
                  checked={on}
                  onChange={() => set("topic", t)}
                  className="sr-only"
                />
                {t}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="mb-2 block text-[14px] font-semibold">
            Your name
          </label>
          <input
            id={`${id}-name`}
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Juan dela Cruz"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            className={`${input} ${border("name")}`}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-2 block text-[14px] font-semibold">
            Your email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="juan@email.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
            className={`${input} ${border("email")}`}
          />
          {error("email")}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label htmlFor={`${id}-message`} className="text-[14px] font-semibold">
            Message
          </label>
          <span className={`font-mono text-[12px] ${fields.message.length > MAX * 0.9 ? "text-red-500" : "text-muted"}`}>
            {fields.message.length}/{MAX}
          </span>
        </div>
        <textarea
          id={`${id}-message`}
          rows={6}
          maxLength={MAX}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Hi Jasper, I'd like to talk about…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${id}-message-err` : undefined}
          className={`${input} ${border("message")} resize-y`}
        />
        {error("message")}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-muted">Sending opens your email app with this message filled in.</p>
        <button
          type="submit"
          className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-on-accent shadow-[0_10px_24px_-10px_var(--glow)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_var(--glow)] active:translate-y-0"
        >
          Send message
          <PaperPlaneTiltIcon
            size={18}
            weight="fill"
            aria-hidden
            className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </form>
  );
}
