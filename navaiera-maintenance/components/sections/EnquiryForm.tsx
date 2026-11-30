"use client";

import { useState, type FormEvent } from "react";
import { Send, User, Mail, Phone, MessageSquare } from "lucide-react";
import { GSHEET_ENDPOINT } from "@/lib/gsheet";
import { clientLog } from "@/lib/client-logger";
import {
  validateName,
  validateEmail,
  validatePhone,
  validateMessage,
  isClean,
} from "@/lib/validation";

const iconClass = "pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted";

function inputClass(hasError: boolean) {
  return `w-full rounded-md border bg-bg py-2.5 pl-9 pr-3.5 text-sm text-ink focus:outline-none ${
    hasError ? "border-red-500 focus:border-red-500" : "border-line focus:border-brand-blue"
  }`;
}

type Status = "idle" | "loading" | "success" | "error";
type Errors = Record<string, string | null>;

export function EnquiryForm({ courseTitle }: { courseTitle: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) || "");

    const nextErrors: Errors = {
      name: validateName(get("name")),
      email: validateEmail(get("email")),
      // Phone optional on this form, but validated if provided.
      phone: validatePhone(get("phone"), false),
      message: validateMessage(get("message")),
    };

    setErrors(nextErrors);

    if (!isClean(nextErrors)) {
      clientLog.info("form_validation_failed", {
        form: "enquiry",
        course: courseTitle,
        fields: Object.entries(nextErrors)
          .filter(([, v]) => v)
          .map(([k]) => k)
          .join(","),
      });
      setStatus("error");
      setNote("Please fix the highlighted fields and try again.");
      return;
    }

    // Map into the same "Contact" sheet schema used by the general contact
    // form (Timestamp | Name | Email | Phone | Interest | Subject | Message).
    const payload = new FormData();
    payload.set("form_type", "contact");
    payload.set("name", get("name").trim());
    payload.set("email", get("email").trim());
    payload.set("phone", get("phone").trim());
    payload.set("interest", "Course Enquiry");
    payload.set("subject", courseTitle);
    payload.set("message", get("message").trim());

    setStatus("loading");
    setNote("");
    try {
      // mode: "no-cors" — response is opaque, only network-level failures
      // are catchable. Matches the other forms.
      await fetch(GSHEET_ENDPOINT, { method: "POST", body: payload, mode: "no-cors" });
      clientLog.info("form_submitted", { form: "enquiry", course: courseTitle });
      setStatus("success");
      setNote("Thanks — we'll be in touch shortly.");
      form.reset();
      setErrors({});
    } catch (err) {
      clientLog.error("form_submit_failed", {
        form: "enquiry",
        course: courseTitle,
        message: err instanceof Error ? err.message : "unknown",
      });
      setStatus("error");
      setNote("Something went wrong sending your enquiry. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3" noValidate>
      <div>
        <div className="relative">
          <User className={iconClass} />
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            aria-invalid={!!errors.name}
            className={inputClass(!!errors.name)}
          />
        </div>
        {errors.name && <FieldError>{errors.name}</FieldError>}
      </div>

      <div>
        <div className="relative">
          <Mail className={iconClass} />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            aria-invalid={!!errors.email}
            className={inputClass(!!errors.email)}
          />
        </div>
        {errors.email && <FieldError>{errors.email}</FieldError>}
      </div>

      <div>
        <div className="relative">
          <Phone className={iconClass} />
          <input
            name="phone"
            type="tel"
            placeholder="Phone Number (optional)"
            aria-invalid={!!errors.phone}
            className={inputClass(!!errors.phone)}
          />
        </div>
        {errors.phone && <FieldError>{errors.phone}</FieldError>}
      </div>

      <div>
        <div className="relative">
          <MessageSquare className={iconClass} />
          <textarea
            name="message"
            placeholder="Your Message"
            aria-invalid={!!errors.message}
            className={`${inputClass(!!errors.message)} min-h-[90px]`}
          />
        </div>
        {errors.message && <FieldError>{errors.message}</FieldError>}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex items-center justify-center gap-2 rounded-md bg-brand-purple py-3 text-sm font-bold text-white disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Send Message"} <Send className="h-4 w-4" />
      </button>
      <p
        role="status"
        aria-live="polite"
        className={`min-h-[18px] text-xs ${status === "error" ? "text-red-500" : "text-muted"}`}
      >
        {note || "Your information is secure with us"}
      </p>
    </form>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="mt-1 text-xs font-semibold text-red-500">
      {children}
    </p>
  );
}
