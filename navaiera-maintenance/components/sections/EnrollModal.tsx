"use client";

import { useMemo, useState, type FormEvent } from "react";
import { X, Lock } from "lucide-react";
import { useEnrollModal } from "@/lib/enroll-modal";
import { priceBreakdown, formatINR, SHOW_GST } from "@/constants/course-pricing";
import { GSHEET_ENDPOINT } from "@/lib/gsheet";
import { clientLog } from "@/lib/client-logger";
import {
  validateName,
  validateEmail,
  validatePhone,
  validateMessage,
  isClean,
} from "@/lib/validation";

const COURSES = [
  "Generative AI",
  "Machine Learning",
  "Python Programming",
  "Project-Based Learning",
  "Data Science & Generative AI",
  "Not sure yet — help me choose",
];

type Status = "idle" | "loading" | "success" | "error";
type Errors = Record<string, string | null>;

export function EnrollModal() {
  const { isOpen, closeModal, presetCourse } = useEnrollModal();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [course, setCourse] = useState<string>(presetCourse ?? COURSES[0] ?? "Generative AI");
  const [coupon, setCoupon] = useState("");
  const [couponNote, setCouponNote] = useState("");

  const pricing = useMemo(() => priceBreakdown(course), [course]);

  if (!isOpen) return null;

  function handleApplyCoupon() {
    setCouponNote(
      coupon.trim()
        ? `We've noted code "${coupon.trim()}" — our team will verify and apply it before confirming your seat.`
        : "Please enter a coupon code."
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) return; // honeypot

    const get = (k: string) => String(data.get(k) || "");

    const nextErrors: Errors = {
      name: validateName(get("name")),
      email: validateEmail(get("email")),
      whatsapp: validatePhone(get("whatsapp")),
      message: validateMessage(get("message")), // optional field
    };

    setErrors(nextErrors);

    if (!isClean(nextErrors)) {
      clientLog.info("form_validation_failed", {
        form: "enroll",
        course,
        fields: Object.entries(nextErrors)
          .filter(([, v]) => v)
          .map(([k]) => k)
          .join(","),
      });
      setStatus("error");
      setError("Please fix the highlighted fields and try again.");
      return;
    }

    setStatus("loading");
    setError("");

    // Fold pricing + coupon into the message so it's captured in the email
    // and the leads table without needing a schema change.
    const priceLines = pricing
      ? `\n\n[Regular price: ${formatINR(pricing.regular)} | Early Bird price: ${formatINR(
          pricing.earlyBird
        )}${SHOW_GST ? ` | GST (18%): ${formatINR(pricing.gst)} | Total: ${formatINR(pricing.total)}` : ""}]`
      : "";
    const couponLine = coupon.trim() ? `\n[Coupon entered: ${coupon.trim()}]` : "";
    const fullMessage = `${data.get("message") || ""}${priceLines}${couponLine}`;

    try {
      // Posts to the same Google Apps Script the Contact and Enquiry forms
      // use. form_type "enroll" makes the script write to the "Enroll" sheet
      // tab (Timestamp | Name | Email | WhatsApp | Course | Message) and send
      // both the admin notification and the applicant's confirmation email.
      const payload = new FormData();
      payload.set("form_type", "enroll");
      payload.set("name", String(data.get("name") || ""));
      payload.set("email", String(data.get("email") || ""));
      payload.set("whatsapp", String(data.get("whatsapp") || ""));
      payload.set("course", String(data.get("course") || ""));
      payload.set("message", fullMessage);

      // mode: "no-cors" — the response is opaque, so only network-level
      // failures are catchable here. Matches the Contact/Enquiry forms.
      await fetch(GSHEET_ENDPOINT, { method: "POST", body: payload, mode: "no-cors" });
      clientLog.info("form_submitted", {
        form: "enroll",
        course,
        couponEntered: !!coupon.trim(),
      });
      setStatus("success");
    } catch (err) {
      clientLog.error("form_submit_failed", {
        form: "enroll",
        course,
        message: err instanceof Error ? err.message : "unknown",
      });
      setStatus("error");
      setError(
        "Something went wrong sending your request. Please try again or email us directly."
      );
    }
  }

  function handleClose() {
    closeModal();
    setStatus("idle");
    setError("");
    setErrors({});
    setCoupon("");
    setCouponNote("");
  }

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="enroll-title">
      <button
        type="button"
        aria-label="Close"
        onClick={handleClose}
        className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-md overflow-y-auto rounded-lg bg-surface shadow-lg" style={{ maxHeight: "90vh" }}>
        <div className="h-[7px] bg-spectrum" />
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-bg-soft hover:text-ink"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-7">
          {status === "success" ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand-green/15 text-2xl text-brand-green">
                ✓
              </div>
              <h3 className="font-display text-xl font-bold">You&rsquo;re almost in!</h3>
              <p className="mt-2 text-sm text-muted">
                We&rsquo;ll email &amp; WhatsApp your payment link and next steps shortly.
              </p>
            </div>
          ) : (
            <>
              <span className="text-xs font-bold uppercase tracking-wider text-ink2">Enroll</span>
              <h3 id="enroll-title" className="mt-1 font-display text-xl font-bold">
                Request your payment link
              </h3>
              <p className="mt-2 text-sm text-muted">
                Share your details and we&rsquo;ll personally send your payment link and next
                steps over <b>email &amp; WhatsApp</b>.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 grid gap-4" noValidate>
                <input type="hidden" name="form_type" value="enroll" />
                <input type="hidden" name="from_name" value="NavAiEra Enrollment Request" />
                <input type="hidden" name="subject" value="New enrollment request" />
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />

                <Field label="Full name" htmlFor="en-name" error={errors.name}>
                  <input id="en-name" name="name" placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} className={inputClass(!!errors.name)} />
                </Field>
                <Field label="Email" htmlFor="en-email" error={errors.email}>
                  <input id="en-email" name="email" type="email" placeholder="you@email.com" autoComplete="email" aria-invalid={!!errors.email} className={inputClass(!!errors.email)} />
                </Field>
                <Field label="WhatsApp number" htmlFor="en-phone" error={errors.whatsapp}>
                  <input id="en-phone" name="whatsapp" type="tel" placeholder="+91 ..." autoComplete="tel" aria-invalid={!!errors.whatsapp} className={inputClass(!!errors.whatsapp)} />
                </Field>
                <Field label="Course" htmlFor="en-course">
                  <select
                    id="en-course"
                    name="course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className={inputClass(false)}
                  >
                    {COURSES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>

                {/* FEE SUMMARY — only shown for courses with a set fee */}
                {pricing && (
                  <div className="rounded-md border border-line bg-bg-soft p-4 text-sm">
                    <div className="flex justify-between text-muted">
                      <span>Regular price{pricing.billing === "monthly" ? " (per month)" : ""}</span>
                      <span className="line-through">{formatINR(pricing.regular)}</span>
                    </div>
                    <div className="mt-1.5 flex justify-between text-brand-green">
                      <span className="font-semibold">Early Bird price</span>
                      <span className="font-semibold">{formatINR(pricing.earlyBird)}</span>
                    </div>
                    {SHOW_GST && (
                      <div className="mt-1.5 flex justify-between text-muted">
                        <span>GST (18%)</span>
                        <span>{formatINR(pricing.gst)}</span>
                      </div>
                    )}
                    <div className="mt-2 flex justify-between border-t border-line pt-2 font-bold text-ink">
                      <span>Amount to be paid{pricing.billing === "monthly" ? "/month" : ""}</span>
                      <span>{formatINR(pricing.total)}</span>
                    </div>
                  </div>
                )}

                {/* COUPON */}
                <div className="grid gap-1.5">
                  <label htmlFor="en-coupon" className="text-[13px] font-bold">
                    Have a coupon? (optional)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="en-coupon"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Enter coupon code"
                      className={inputClass(false)}
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="flex-none rounded-md border border-line bg-surface px-4 text-sm font-semibold hover:bg-bg-soft"
                    >
                      Apply
                    </button>
                  </div>
                  {couponNote && <p className="text-xs text-muted">{couponNote}</p>}
                </div>

                <Field label="Anything else? (optional)" htmlFor="en-msg" error={errors.message}>
                  <textarea
                    id="en-msg"
                    name="message"
                    placeholder="Preferred batch timing, questions..."
                    className={`${inputClass(!!errors.message)} min-h-[90px]`}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="rounded-md bg-brand-purple py-3.5 font-bold text-white disabled:opacity-60"
                >
                  {status === "loading"
                    ? "Sending…"
                    : pricing
                      ? `Request payment link — ${formatINR(pricing.total)}${pricing.billing === "monthly" ? "/mo" : ""}`
                      : "Request payment link"}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-xs text-muted">
                  <Lock className="h-3.5 w-3.5" />
                  Payments are handled securely. Your details are never shared.
                </p>

                <p role="status" aria-live="polite" className="min-h-[20px] text-sm font-semibold text-red-500">
                  {error}
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-md border bg-bg px-3.5 py-3 text-sm text-ink focus:outline-none ${
    hasError ? "border-red-500 focus:border-red-500" : "border-line focus:border-brand-blue"
  }`;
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
