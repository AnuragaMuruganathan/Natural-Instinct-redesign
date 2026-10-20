"use client";

import { useId, useRef, useState } from "react";
import { site } from "@/lib/site";

type Field = "name" | "email" | "phone" | "subject" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address, e.g. name@example.com.";
  if (v.phone.trim() && !/^[+\d][\d\s().-]{5,}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number, or leave it blank.";
  if (!v.message.trim()) e.message = "Please write a short message.";
  else if (v.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}

/**
 * No backend: validates, then opens the visitor's mail app with a pre-filled email to `to`.
 */
export default function ContactForm({ to }: { to: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [sent, setSent] = useState(false);

  const id = (f: Field) => `${uid}-${f}`;

  const onChange = (f: Field) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [f]: ev.target.value };
    setValues(next);
    if (touched[f]) setErrors((prev) => ({ ...prev, [f]: validate(next)[f] }));
  };
  const onBlur = (f: Field) => () => {
    setTouched((t) => ({ ...t, [f]: true }));
    setErrors((prev) => ({ ...prev, [f]: validate(values)[f] }));
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    setTouched({ name: true, email: true, phone: true, subject: true, message: true });
    const first = (Object.keys(e) as Field[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
      return;
    }
    const subject = values.subject.trim() || `Website enquiry from ${values.name.trim()}`;
    const body = [
      values.message.trim(),
      "",
      "—",
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : "",
    ]
      .filter((l, i, a) => !(l === "" && i === a.length - 1))
      .join("\n");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const input =
    "mt-2 block min-h-12 w-full rounded-sm border bg-white px-4 py-3 text-[16px] text-earth outline-none transition-colors placeholder:text-earth/55 focus:border-earth focus:ring-2 focus:ring-earth/30";
  const border = (f: Field) => (errors[f] ? "border-red-700" : "border-earth/20");

  const row = (f: Field, label: string, opts: { type?: string; optional?: boolean; autoComplete?: string; textarea?: boolean }) => (
    <div className={f === "message" ? "sm:col-span-2" : ""}>
      <label htmlFor={id(f)} className="text-[0.8125rem] uppercase tracking-[0.16em] text-earth/80">
        {label} {opts.optional ? <span className="normal-case tracking-normal text-earth/75">(optional)</span> : <span aria-hidden className="text-leaf-deep">*</span>}
      </label>
      {opts.textarea ? (
        <textarea
          id={id(f)}
          name={f}
          rows={6}
          value={values[f]}
          onChange={onChange(f)}
          onBlur={onBlur(f)}
          aria-invalid={!!errors[f]}
          aria-describedby={errors[f] ? `${id(f)}-err` : undefined}
          aria-required={!opts.optional}
          className={`${input} ${border(f)} resize-y`}
        />
      ) : (
        <input
          id={id(f)}
          name={f}
          type={opts.type ?? "text"}
          autoComplete={opts.autoComplete}
          inputMode={f === "phone" ? "tel" : f === "email" ? "email" : undefined}
          value={values[f]}
          onChange={onChange(f)}
          onBlur={onBlur(f)}
          aria-invalid={!!errors[f]}
          aria-describedby={errors[f] ? `${id(f)}-err` : undefined}
          aria-required={!opts.optional}
          className={`${input} ${border(f)}`}
        />
      )}
      {errors[f] && (
        <p id={`${id(f)}-err`} className="mt-2 flex items-start gap-2 text-[0.9rem] text-red-800">
          <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mt-0.5 shrink-0"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></svg>
          {errors[f]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {row("name", "Name", { autoComplete: "name" })}
      {row("email", "Email address", { type: "email", autoComplete: "email" })}
      {row("phone", "Phone number", { type: "tel", optional: true, autoComplete: "tel" })}
      {row("subject", "Subject", { optional: true })}
      {row("message", "Message", { textarea: true })}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${uid}-help`} className="max-w-sm text-[0.9rem] text-earth/75">
          This opens your email app with your message ready to go. Nothing is sent until you press send there.
        </p>
        <button
          type="submit"
          aria-describedby={`${uid}-help`}
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-leaf px-7 text-[0.8125rem] uppercase tracking-[0.18em] text-earth transition-colors duration-300 hover:bg-earth hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-earth"
        >
          Open email to send
          <svg aria-hidden width="18" height="10" viewBox="0 0 18 10" fill="none" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" /></svg>
        </button>
      </div>
      <div aria-live="polite" className="sm:col-span-2">
        {sent && (
          <p className="rounded-sm border border-leaf/40 bg-leaf/10 px-4 py-3 text-earth">
            Your email app should open with your message ready to send — it isn&rsquo;t sent until you press send there.
            If nothing opened, email us at{" "}
            <a href={`mailto:${to}`} className="underline underline-offset-2">{to}</a> or{" "}
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              message us on WhatsApp<span className="sr-only"> (opens in new tab)</span>
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
