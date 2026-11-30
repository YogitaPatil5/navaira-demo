"use client";

import { useState, type FormEvent } from "react";
import { GSHEET_ENDPOINT } from "@/lib/gsheet";
import { clientLog } from "@/lib/client-logger";
import {
  validateName,
  validateEmail,
  validatePhone,
  validateSubject,
  validateMessage,
  isClean,
} from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

const INTERESTS = [
  "Course guidance",
  "AI Consulting",
  "Corporate Upskilling",
  "Train-the-Trainer",
  "Custom AI Solution",
];

const baseInput =
  "w-full rounded-md border bg-bg px-3.5 py-3 text-sm text-ink focus:outline-none";

function inputClass(hasError: boolean) {
  return `${baseInput} ${
    hasError ? "border-red-500 focus:border-red-500" : "border-line focus:border-brand-blue"
  }`;
}

type Errors = Record<string, string | null>;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;

    const get = (k: string) => String(data.get(k) || "");

    const nextErrors: Errors = {
      name: validateName(get("name")),
      email: validateEmail(get("email")),
      phone: validatePhone(get("phone")),
      subject: validateSubject(get("subject")),
      message: validateMessage(get("message"), { required: true, min: 10 }),
    };

    setErrors(nextErrors);

    if (!isClean(nextErrors)) {
      clientLog.info("form_validation_failed", {
        form: "contact",
        fields: Object.entries(nextErrors)
          .filter(([, v]) => v)
          .map(([k]) => k)
          .join(","),
      });
      setStatus("error");
      setMessage("Please fix the highlighted fields and try again.");
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      // mode: "no-cors" — the Apps Script response can't be read back (opaque),
      // so we can't detect a real failure here, only a network-level one.
      await fetch(GSHEET_ENDPOINT, { method: "POST", body: data, mode: "no-cors" });
      clientLog.info("form_submitted", { form: "contact" });
      setStatus("success");
      setMessage("Thanks — we've got your message and will reply within one business day.");
      form.reset();
      setErrors({});
    } catch (err) {
      clientLog.error("form_submit_failed", {
        form: "contact",
        message: err instanceof Error ? err.message : "unknown",
      });
      setStatus("error");
      setMessage("Something went wrong sending your message. Please email us directly.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-4 rounded-lg border border-line bg-surface p-7 shadow-md"
    >
      <input type="hidden" name="form_type" value="contact" />
      <input type="hidden" name="from_name" value="NavAiEra Technologies Website" />
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name}>
          <input
            id="name"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={inputClass(!!errors.name)}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@email.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={inputClass(!!errors.email)}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone number" htmlFor="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 ..."
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            className={inputClass(!!errors.phone)}
          />
        </Field>
        <Field label="I am interested in" htmlFor="interest">
          <select id="interest" name="interest" className={inputClass(false)}>
            {INTERESTS.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Subject" htmlFor="subject" error={errors.subject}>
        <input
          id="subject"
          name="subject"
          placeholder="How can we help?"
          aria-invalid={!!errors.subject}
          className={inputClass(!!errors.subject)}
        />
      </Field>

      <Field label="Message" htmlFor="message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          placeholder="Tell us more..."
          aria-invalid={!!errors.message}
          className={`${inputClass(!!errors.message)} min-h-[130px]`}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-md bg-brand-purple py-3.5 font-bold text-white disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
      <p
        role="status"
        aria-live="polite"
        className={`min-h-[20px] text-sm font-semibold ${
          status === "error" ? "text-red-500" : "text-brand-green"
        }`}
      >
        {message}
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={htmlFor} className="text-[13px] font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs font-semibold text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
